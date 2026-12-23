// /sites-reservation-en-ligne-algerie/ — source page: online booking sites and apps for services in
// Algeria, each with a dated sign of activity in 2026. Symloop listed in addition (takes no bookings).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { BOOKING, UNREAD, VERIFIED_ON } from '../data/sources/algeria-booking-sites';

const CHECKED = BOOKING.filter((x) => !x.self);
const M = CHECKED.length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const kind = (k) => CHECKED.filter((x) => x.focus === k);
const names = (k, and) => join(kind(k).map((x) => x.name), and);
const does = (k, and) => join(CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name), and);
const BILLET = '/blog/creer-plateforme-billetterie-en-ligne-algerie-2027-billet-qr-porte-paiement/';
const BUS = '/blog/transporteur-voyageurs-algerie-2027-billets-en-ligne-caisse-receveur-colis/';
const HOTEL = '/blog/creer-equivalent-booking-algerie-2027-reservation-hotels-depuis-la-france/';
const PLATEFORME = '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/';

const KIND = {
  fr: { builder: 'Construit des plateformes (pas de réservations)', coach: 'Autocar entre wilayas', event: 'Événements et billetterie', stay: 'Hôtels et séjours', health: 'Rendez-vous médicaux', beauty: 'Beauté et coiffure', restaurant: 'Restaurants' },
  en: { builder: 'Builds platforms (no bookings)', coach: 'Coaches between wilayas', event: 'Events and ticketing', stay: 'Hotels and stays', health: 'Medical appointments', beauty: 'Beauty and hair', restaurant: 'Restaurants' },
  ar: { builder: 'تبني المنصات (بلا حجوزات)', coach: 'الحافلات بين الولايات', event: 'الفعاليات والتذاكر', stay: 'الفنادق والإقامات', health: 'المواعيد الطبية', beauty: 'التجميل والحلاقة', restaurant: 'المطاعم' },
};
const DOES = {
  fr: { builds: 'construit des plateformes web et mobiles', cib: 'paiement CIB / Edahabia', onsite: 'paiement sur place', health: 'cliniques et cabinets', restaurant: 'restaurants', android: 'application Android', ios: 'application iPhone' },
  en: { builds: 'builds web and mobile platforms', cib: 'CIB / Edahabia payment', onsite: 'payment on site', health: 'clinics and offices', restaurant: 'restaurants', android: 'Android app', ios: 'iPhone app' },
  ar: { builds: 'تبني منصات ويب وجوال', cib: 'دفع CIB / Edahabia', onsite: 'الدفع في عين المكان', health: 'عيادات ومكاتب', restaurant: 'مطاعم', android: 'تطبيق Android', ios: 'تطبيق iPhone' },
};
// the "what it offers" column shows the category first
const ITEMS = BOOKING.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v.toLowerCase()])) }]));
const BY = (L) => ['cib', 'android', 'ios'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} plateformes qui remplissent quatre conditions à la date de vérification : leur site, ou la fiche de leur éditeur dans un store, décrit une réservation en ligne pour des services en Algérie ; la catégorie est claire ; une date d’activité en 2026 est lisible (événement, article ou mise à jour d’application), et pas seulement l’année du pied de page ; une page légale, à propos, de conditions ou de contact s’ouvre. Symloop, qui publie la liste, y figure en plus : elle n’est pas comptée et ne prend pas de réservations.`,
  en: `We keep ${M} platforms that meet four conditions on the verification date: their site, or their publisher’s store page, describes online booking for services in Algeria; the category is clear; a 2026 activity date can be read (event, article or app update), not just a footer year; a legal, about, terms or contact page opens. Symloop, which publishes the list, is listed in addition: it is not counted and takes no bookings.`,
  ar: `نحتفظ بـ ${M} منصة تستوفي أربعة شروط في تاريخ التحقق: موقعها أو صفحة ناشرها في متجر تطبيقات يصف حجزاً عبر الإنترنت لخدمات في الجزائر؛ الفئة واضحة؛ يمكن قراءة تاريخ نشاط في 2026 (فعالية أو مقال أو تحديث تطبيق) لا مجرد سنة أسفل الصفحة؛ وتفتح صفحة قانونية أو تعريفية أو صفحة شروط أو اتصال. وتُذكر Symloop التي تنشر القائمة إضافةً إليها: فهي غير محسوبة ولا تستقبل حجوزات.`,
};

const CONTENT = {
  fr: {
    title: `Sites de réservation en ligne en Algérie 2027 : ${M} plateformes vérifiées (bus, hôtels, événements, médecins, beauté)`,
    seoTitle: `Réservation en ligne Algérie 2027 : ${M} plateformes vérifiées (bus, hôtel…)`,
    seoDescription: `Réservation en ligne en Algérie : ${M} sites et applications vérifiés pour réserver un bus, un hôtel, un événement, un médecin, un salon ou un restaurant, avec le paiement CIB / Edahabia quand il est indiqué. Vérifié le 2 décembre 2026.`,
    keywords: 'réservation bus algérie, réservation hôtel algérie, site de réservation algérie, billetterie en ligne algérie, rendez-vous médecin en ligne algérie, réservation en ligne algérie',
    colCompany: 'Plateforme', colDoes: 'Ce qu’on y réserve', colFact: 'Ce qu’en dit son site ou sa fiche', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour réserver en ligne en Algérie, cette page recense ${M} plateformes actives en 2026 : ${names('coach', 'et')} pour l’autocar, ${names('event', 'et')} pour les événements, ${names('stay', 'et')} pour les hôtels et séjours, ${names('health', 'et')} pour les rendez-vous médicaux, ${names('beauty', 'et')} pour la beauté et ${names('restaurant', 'et')} pour les restaurants.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « réservation bus Algérie », « réservation hôtel Algérie en ligne », « billetterie en ligne Algérie », « rendez-vous médecin en ligne Algérie » et leurs équivalents, sur le web et dans les stores. Le lien de chaque nom mène au site ou à la fiche vérifiés le 2 décembre 2026.', 'Nous ne reprenons ni prix, ni nombre d’utilisateurs, d’hôtels ou de médecins, ni note, ni coordonnées de personnes.'],
    limits: ['Nous n’avons effectué aucune réservation : ce qui est indiqué est ce que chaque plateforme annonce. Vérifiez les conditions d’annulation avant de payer.', `Pour MAHATATI, l’information vient de sa fiche Google Play ; le site de SOGRAL n’en parle pas sur les pages lues. La SNTF propose une page de recherche et de réservation de train, mais nous n’y avons pas lu de date de 2026 : elle n’est pas comptée. Une page nécessaire ne s’est pas ouverte pour ${join(UNREAD, 'et')}. Les compagnies aériennes, les ferries, les taxis et le covoiturage sont hors de cette liste.`],
    fix: 'Une information est fausse, ou votre plateforme manque ? Écrivez-nous avec le lien de la page de réservation :',
    faq: [
      ['Comment réserver un bus en ligne en Algérie ?', 'MAHATATI, présentée sur Google Play comme l’application officielle de SOGRAL, décrit la recherche de départs entre wilayas, la réservation de billets et le paiement par carte CIB ou Edahabia.'],
      ['Où réserver un hôtel ou un logement en Algérie ?', `${names('stay', 'et')} décrivent des réservations d’hôtels ou de logements. Comparez le paiement, les conditions d’annulation et l’adresse exacte.`],
      ['Peut-on payer en dinars avec CIB ou Edahabia ?', `${does('cib', 'et')} l’indiquent sur leur site ou leur fiche. ${does('onsite', 'et')} indiquent un paiement sur place.`],
      ['Où acheter un billet d’événement en ligne ?', `${names('event', 'et')} décrit la réservation de places, le paiement CIB ou Edahabia et un billet QR à l’entrée.`],
      ['Comment prendre rendez-vous avec un médecin en ligne ?', `${names('health', 'et')} décrivent la prise de rendez-vous en ligne ; Maw3id cite aussi des cliniques.`],
      ['Où réserver un coiffeur ou un institut ?', `${names('beauty', 'et')} décrivent la réservation de salons ou d’instituts.`],
      ['Peut-on réserver un train en ligne en Algérie ?', 'Le site de la SNTF a une page « Rechercher votre train / Réserver votre place ». Nous n’avons pas testé le formulaire et n’y avons pas lu de date de 2026 ; la SNTF n’est donc pas comptée ici.'],
      ['Quel est le meilleur site de réservation en Algérie ?', 'Il n’existe pas de classement indépendant. Le bon choix dépend de ce que vous réservez, de la wilaya et du mode de paiement.'],
      ['Comment créer un site de réservation en Algérie ?', 'Il faut un calendrier qui interdit de vendre deux fois le même créneau, les acomptes et l’annulation, des rappels, un compte pour chaque prestataire et une application mobile. Symloop, qui publie cette page, construit des plateformes web et mobiles.'],
      ['Comment ajouter ma plateforme ?', 'Écrivez à contact@symloop.com avec le lien de la page de réservation et de votre page légale. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Créer une billetterie en ligne', BILLET], ['Billets en ligne pour transporteurs', BUS], ['Créer un site de réservation d’hôtels', HOTEL], ['Créer une plateforme en ligne', PLATEFORME], ['Ce que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `Online booking sites in Algeria 2027: ${M} verified platforms (coach, hotels, events, doctors, beauty)`,
    seoTitle: `Online booking in Algeria 2027: ${M} verified platforms (bus, hotel…)`,
    seoDescription: `Online booking in Algeria: ${M} verified sites and apps to book a coach, a hotel, an event, a doctor, a salon or a restaurant, with CIB / Edahabia payment where stated. Verified on 2 December 2026.`,
    keywords: 'bus booking algeria, hotel booking algeria, online booking algeria, event tickets algeria, doctor appointment online algeria',
    colCompany: 'Platform', colDoes: 'What you book', colFact: 'What its site or store page says', countLabel: 'entries (Symloop included)',
    lead: `To book online in Algeria, this page lists ${M} platforms active in 2026: ${names('coach', 'and')} for coaches, ${names('event', 'and')} for events, ${names('stay', 'and')} for hotels and stays, ${names('health', 'and')} for medical appointments, ${names('beauty', 'and')} for beauty and ${names('restaurant', 'and')} for restaurants.`,
    byService: BY('en'),
    method: ['We searched “bus booking Algeria”, “hotel booking Algeria”, “event tickets Algeria”, “doctor appointment online Algeria” and their French and Arabic equivalents, on the web and in the app stores. Each name links to the site or store page verified on 2 December 2026.', 'We report no prices, no number of users, hotels or doctors, no ratings and no personal contact details.'],
    limits: ['We made no booking: what is stated is what each platform announces. Check the cancellation terms before paying.', `For MAHATATI, the information comes from its Google Play page; SOGRAL’s site does not mention it on the pages read. SNTF has a train search and booking page, but we read no 2026 date on it, so it is not counted. A page needed for the check did not open for ${join(UNREAD, 'and')}. Airlines, ferries, taxis and ride-sharing are outside this list.`],
    fix: 'Something is wrong, or your platform is missing? Write to us with the link to the booking page:',
    faq: [
      ['How do I book a bus online in Algeria?', 'MAHATATI, presented on Google Play as SOGRAL’s official app, describes searching for departures between wilayas, booking tickets and paying by CIB or Edahabia card.'],
      ['Where can I book a hotel or a place to stay in Algeria?', `${names('stay', 'and')} describe hotel or accommodation bookings. Compare payment, cancellation terms and the exact address.`],
      ['Can I pay in dinars with CIB or Edahabia?', `${does('cib', 'and')} state it on their site or store page. ${does('onsite', 'and')} state payment on site.`],
      ['Where can I buy event tickets online?', `${names('event', 'and')} describes booking places, CIB or Edahabia payment and a QR ticket at the door.`],
      ['How do I book a doctor online?', `${names('health', 'and')} describe online appointments; Maw3id also mentions clinics.`],
      ['Where can I book a hairdresser or beauty institute?', `${names('beauty', 'and')} describe booking salons or institutes.`],
      ['Can I book a train online in Algeria?', 'SNTF’s site has a page to search for a train and book a seat. We did not test the form and read no 2026 date on it, so SNTF is not counted here.'],
      ['What is the best booking site in Algeria?', 'No independent ranking exists. The right choice depends on what you book, the wilaya and the payment method.'],
      ['How do I create a booking site in Algeria?', 'You need a calendar that never sells the same slot twice, deposits and cancellation, reminders, an account for each provider and a mobile app. Symloop, which publishes this page, builds web and mobile platforms.'],
      ['How do I add my platform?', 'Write to contact@symloop.com with the link to the booking page and to your legal page. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Creating a ticketing platform', BILLET], ['Online tickets for coach operators', BUS], ['Creating a hotel booking site', HOTEL], ['Creating an online platform', PLATEFORME], ['What Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `مواقع الحجز عبر الإنترنت في الجزائر 2027: ${M} منصة موثقة (حافلات، فنادق، فعاليات، أطباء، تجميل)`,
    seoTitle: `الحجز عبر الإنترنت في الجزائر 2027: ${M} منصة موثقة`,
    seoDescription: `الحجز عبر الإنترنت في الجزائر: ${M} موقعاً وتطبيقاً موثقاً لحجز حافلة أو فندق أو فعالية أو طبيب أو صالون أو مطعم، مع الدفع بـ CIB / Edahabia حين يُذكر. تم التحقق في 2 ديسمبر 2026.`,
    keywords: 'حجز حافلة الجزائر, حجز فندق الجزائر, الحجز عبر الإنترنت الجزائر, تذاكر فعاليات الجزائر, موعد طبيب عبر الإنترنت الجزائر',
    colCompany: 'المنصة', colDoes: 'ما يُحجز فيها', colFact: 'ما يقوله موقعها أو صفحتها', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `للحجز عبر الإنترنت في الجزائر، تذكر هذه الصفحة ${M} منصة نشطة في 2026: ${names('coach', 'و')} للحافلات، و${names('event', 'و')} للفعاليات، و${names('stay', 'و')} للفنادق والإقامات، و${names('health', 'و')} للمواعيد الطبية، و${names('beauty', 'و')} للتجميل، و${names('restaurant', 'و')} للمطاعم.`,
    byService: BY('ar'),
    method: ['بحثنا عن «حجز حافلة الجزائر» و«حجز فندق الجزائر» و«تذاكر فعاليات» و«موعد طبيب عبر الإنترنت» وما يقابلها بالفرنسية، على الويب وفي متاجر التطبيقات. ويؤدي رابط كل اسم إلى الموقع أو الصفحة التي تم التحقق منها في 2 ديسمبر 2026.', 'لا ننقل أي سعر ولا عدد مستخدمين أو فنادق أو أطباء ولا تقييم ولا معلومات اتصال شخصية.'],
    limits: ['لم نقم بأي حجز: المذكور هو ما تعلنه كل منصة. راجعوا شروط الإلغاء قبل الدفع.', `بالنسبة لـ MAHATATI، تأتي المعلومة من صفحته على Google Play؛ ولا يذكره موقع SOGRAL في الصفحات المقروءة. ولدى SNTF صفحة للبحث عن القطار والحجز، لكننا لم نقرأ فيها تاريخاً من 2026، فهي غير محسوبة. ولم تفتح صفحة لازمة للتحقق لدى ${join(UNREAD, 'و')}. وشركات الطيران والعبّارات وسيارات الأجرة والنقل التشاركي خارج هذه القائمة.`],
    fix: 'معلومة خاطئة أو منصتكم غير مدرجة؟ راسلونا مع رابط صفحة الحجز:',
    faq: [
      ['كيف أحجز حافلة عبر الإنترنت في الجزائر؟', 'يصف MAHATATI، المقدَّم على Google Play كتطبيق رسمي لـ SOGRAL، البحث عن الرحلات بين الولايات وحجز التذاكر والدفع ببطاقة CIB أو Edahabia.'],
      ['أين أحجز فندقاً أو إقامة في الجزائر؟', `تصف ${names('stay', 'و')} حجز فنادق أو إقامات. قارنوا الدفع وشروط الإلغاء والعنوان الدقيق.`],
      ['هل يمكن الدفع بالدينار بـ CIB أو Edahabia؟', `تذكر ذلك ${does('cib', 'و')} في موقعها أو صفحتها. وتذكر ${does('onsite', 'و')} الدفع في عين المكان.`],
      ['أين أشتري تذكرة فعالية عبر الإنترنت؟', `تصف ${names('event', 'و')} حجز الأماكن والدفع بـ CIB أو Edahabia وتذكرة QR عند الدخول.`],
      ['كيف آخذ موعداً مع طبيب عبر الإنترنت؟', `تصف ${names('health', 'و')} حجز المواعيد عبر الإنترنت؛ ويذكر Maw3id العيادات أيضاً.`],
      ['أين أحجز حلاقاً أو معهد تجميل؟', `تصف ${names('beauty', 'و')} حجز الصالونات أو المعاهد.`],
      ['هل يمكن حجز القطار عبر الإنترنت في الجزائر؟', 'في موقع SNTF صفحة للبحث عن قطار وحجز مقعد. لم نجرّب الاستمارة ولم نقرأ فيها تاريخاً من 2026، لذلك لا تُحسب SNTF هنا.'],
      ['ما هو أفضل موقع حجز في الجزائر؟', 'لا يوجد ترتيب مستقل. يتوقف الاختيار على ما تحجزونه والولاية وطريقة الدفع.'],
      ['كيف أنشئ موقع حجز في الجزائر؟', 'يلزم تقويم لا يبيع الموعد نفسه مرتين، وعربون وإلغاء، وتذكيرات، وحساب لكل مقدم خدمة وتطبيق جوال. وتبني Symloop التي تنشر هذه الصفحة منصات ويب وجوال.'],
      ['كيف أضيف منصتي؟', 'راسلوا contact@symloop.com مع رابط صفحة الحجز وصفحتكم القانونية. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['إنشاء منصة تذاكر', BILLET], ['تذاكر عبر الإنترنت للناقلين', BUS], ['إنشاء موقع حجز فنادق', HOTEL], ['إنشاء منصة على الإنترنت', PLATEFORME], ['ما تبنيه Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="sites-reservation-en-ligne-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
