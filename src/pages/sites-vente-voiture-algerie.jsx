// /sites-vente-voiture-algerie/ — source page: sites and apps where vehicles or parts are listed for sale in
// Algeria. Symloop listed in addition (software company).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { CAR_SITES, VERIFIED_ON } from '../data/sources/algeria-car-sites';

const CHECKED = CAR_SITES.filter((x) => !x.self);
const M = CHECKED.length;
const by = (k) => CHECKED.filter((x) => x.focus === k).map((x) => x.name);
const has = (k) => CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const MARKET = '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/';
const LEBONCOIN = '/blog/creer-equivalent-leboncoin-vinted-algerie-2026/';
const COMME = '/blog/creer-une-application-comme-uber-yango-vinted-whatsapp-algerie-2027-les-briques-a-construire/';

const KIND = {
  fr: { builder: 'Société de logiciel', classifieds: 'Petites annonces avec rubrique véhicules', vehicles: 'Site dédié aux véhicules', parts: 'Pièces détachées' },
  en: { builder: 'Software company', classifieds: 'Classifieds with a vehicle section', vehicles: 'Vehicle site', parts: 'Parts' },
  ar: { builder: 'شركة برمجيات', classifieds: 'إعلانات مبوبة فيها قسم للمركبات', vehicles: 'موقع مخصص للمركبات', parts: 'قطع الغيار' },
};
const DOES = {
  fr: { builds: 'construit des logiciels, plateformes et applications', post: 'publier une annonce ou une offre', pro: 'espace ou comptes professionnels', wilaya: 'recherche par wilaya ou ville', filters: 'filtres marque, modèle ou année', estimate: 'estimation de prix proposée', vin: 'décodage du numéro de châssis', delivery: 'livraison', cod: 'paiement à la livraison', card: 'paiement en ligne CIB ou Edahabia indiqué', contact: 'message, appel ou chat', ar: 'arabe', fr: 'français', android: 'Android', ios: 'iOS' },
  en: { builds: 'builds software, platforms and apps', post: 'post an ad or an offer', pro: 'business space or accounts', wilaya: 'search by wilaya or city', filters: 'make, model or year filters', estimate: 'price estimate offered', vin: 'chassis-number decoding', delivery: 'delivery', cod: 'cash on delivery', card: 'online payment by CIB or Edahabia stated', contact: 'message, call or chat', ar: 'Arabic', fr: 'French', android: 'Android', ios: 'iOS' },
  ar: { builds: 'تبني برمجيات ومنصات وتطبيقات', post: 'نشر إعلان أو عرض', pro: 'فضاء أو حسابات مهنية', wilaya: 'بحث حسب الولاية أو المدينة', filters: 'تصفية بالعلامة أو الطراز أو السنة', estimate: 'تقدير للسعر', vin: 'قراءة رقم الهيكل', delivery: 'التوصيل', cod: 'الدفع عند الاستلام', card: 'دفع إلكتروني CIB أو الذهبية مذكور', contact: 'رسالة أو اتصال أو دردشة', ar: 'العربية', fr: 'الفرنسية', android: 'أندرويد', ios: 'iOS' },
};
// the "what it does" column shows the category first
const ITEMS = CAR_SITES.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v])) }]));
const BY = (L) => ['post', 'pro', 'wilaya', 'filters', 'estimate', 'vin', 'delivery', 'cod', 'card', 'contact', 'ar', 'android', 'ios'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} sites et applications qui remplissent quatre conditions à la date de vérification : le site s’ouvre sans compte ; il dit servir l’Algérie ; des véhicules ou des pièces y sont affichés sur une page lisible sans compte ; une date de 2026, autre qu’une année de copyright, est lue (annonce, article, mise à jour d’application, ou à défaut plan du site ou code de la page, et nous le disons). Les sites de marques et de concessionnaires, et les vendeurs de véhicules commandés à l’étranger, ne sont pas couverts. Symloop, qui publie cette page, y figure en plus : elle construit ce type de plateforme, ne vend pas de voitures et n’est pas comptée.`,
  en: `We keep ${M} sites and apps that meet four conditions on the verification date: the site opens without an account; it says it serves Algeria; vehicles or parts are shown on a page readable without an account; a 2026 date, other than a copyright year, is read (ad, article, app update, or failing that the sitemap or page code, and we say so). Brand and dealer sites, and sellers of vehicles ordered abroad, are not covered. Symloop, which publishes this page, is listed in addition: it builds this kind of platform, sells no cars and is not counted.`,
  ar: `نحتفظ بـ ${M} موقعاً وتطبيقاً تستوفي أربعة شروط في تاريخ التحقق: الموقع يُفتح دون حساب؛ ويذكر أنه يخدم الجزائر؛ وتُعرض فيه مركبات أو قطع غيار في صفحة تُقرأ دون حساب؛ وتاريخ من 2026، غير سنة حقوق النشر، مقروء (إعلان أو مقال أو تحديث تطبيق، وإلا ففي خريطة الموقع أو شيفرة الصفحة، ونذكر ذلك). لا تشمل الصفحة مواقع العلامات والوكلاء ولا بائعي المركبات المطلوبة من الخارج. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني هذا النوع من المنصات ولا تبيع السيارات، وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Site de vente de voiture en Algérie (2027) : ${M} sites et applications vérifiés`,
    seoTitle: `Site vente voiture Algérie 2027 : ${M} sites et apps vérifiés`,
    seoDescription: `Site vente voiture Algérie, voiture d’occasion, pièces auto : ${M} sites et applications vérifiés, avec ce que chacun indique (annonce, wilaya, estimation, livraison). Aucun classement. Vérifié le 3 décembre 2026.`,
    keywords: 'site vente voiture algérie, site voiture occasion algérie, application vente voiture algérie, site annonce voiture algérie, site d’annonces algérie, pièces auto en ligne algérie',
    colCompany: 'Site', colDoes: 'Type et ce que le site indique', colFact: 'Ce qu’on y trouve', countLabel: 'entrées (Symloop comprise)',
    lead: `Site de vente de voiture en Algérie : les sites dédiés aux véhicules que nous avons pu vérifier sont ${join(by('vehicles'), 'et')}. Côté petites annonces, ${join(by('classifieds'), 'et')} ont une rubrique véhicules ; pour les pièces, ${join(by('parts'), 'et')}.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « site vente voiture Algérie », « voiture occasion Algérie site », « application vente voiture Algérie », « pièces auto en ligne Algérie » et « مواقع بيع السيارات في الجزائر », puis ouvert chaque site le 3 décembre 2026 pour lire les rubriques, les véhicules affichés et une date.', 'Une mention n’apparaît que si nous l’avons lue sur le site ou sur sa fiche de magasin d’applications ; son absence ne prouve rien.', 'Les estimations et le décodage de châssis sont cités comme le site les présente : nous ne les avons pas utilisés.', 'Nous ne reprenons ni prix, ni nombre d’annonces ou d’utilisateurs, ni notes.'],
    limits: ['Ouedkniss et Sogauto ne figurent pas dans la liste : leurs pages s’ouvrent, mais nous n’avons pas pu y lire les véhicules sans exécuter leur code. Cela ne dit rien de leur activité.', 'Nous n’avons acheté, vendu ni payé nulle part, et nous n’avons vérifié aucune annonce ni aucun vendeur. Voyez le véhicule et ses papiers avant tout paiement.', 'Mzady, OpenSooq et Auto Beeb sont des services régionaux dont nous avons lu la section algérienne. OpenSooq et Dzairzone montraient peu d’annonces de véhicules.', 'Pour Aminos Auto Parts et Mr Moto, la date de 2026 n’est pas dans le texte visible. Pour Swiga, Mzady, OpenSooq, Auto Beeb et AmineAuto, c’est la mise à jour de l’application.'],
    fix: 'Une information est fausse, ou votre site manque ? Écrivez-nous avec le lien d’une page datée :',
    faq: [
      ['Quels sont les sites de vente de voitures en Algérie ?', `Parmi les sites dédiés aux véhicules que nous avons pu vérifier : ${join(by('vehicles'), 'et')}. Cette page ne classe personne.`],
      ['Où publier une annonce de voiture en Algérie ?', `${join(has('post').filter((n) => !by('parts').includes(n)), 'et')} indiquent qu’on peut y publier une annonce.`],
      ['Quels sites permettent de chercher par wilaya ?', `${join(has('wilaya'), 'et')} indiquent un filtre par wilaya ou par ville.`],
      ['Où estimer le prix d’une voiture d’occasion ?', `${join(has('estimate'), 'et')} proposent une estimation. Nous ne l’avons pas testée.`],
      ['Où acheter des pièces auto en ligne en Algérie ?', `${join(by('parts'), 'et')}. Mr Moto concerne la moto.`],
      ['Quels sites de pièces indiquent le paiement à la livraison ?', `${join(has('cod'), 'et')}. Mr Moto indique le paiement en ligne par CIB ou Edahabia.`],
      ['Existe-t-il une application de vente de voitures en Algérie ?', `Sur Android : ${join(has('android').filter((n) => !by('parts').includes(n)), 'et')}. Sur iOS : ${join(has('ios').filter((n) => !by('parts').includes(n)), 'et')}.`],
      ['Pourquoi Ouedkniss n’est-il pas dans la liste ?', 'Sa page s’ouvre, mais les véhicules n’apparaissent qu’après l’exécution du code de la page, que notre lecture ne fait pas. Notre condition de lecture n’est donc pas remplie.'],
      ['Comment créer un site de vente de voitures en Algérie ?', 'Commencez par une wilaya et un type de véhicule, des annonces vérifiées par une personne, un modèle choisi dans une liste plutôt qu’écrit à la main, la photo prise depuis l’application, et le signalement des annonces. Nos guides sur les places de marché détaillent ces choix.'],
      ['Comment ajouter un site à cette page ?', 'Écrivez à contact@symloop.com avec le lien d’une page datée. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Créer une plateforme en ligne', MARKET], ['Créer un équivalent du Bon Coin', LEBONCOIN], ['Créer une application « comme »', COMME], ['Sites de vente en ligne', '/sites-vente-en-ligne-algerie/'], ['Sites immobiliers', '/sites-immobiliers-algerie/'], ['Logiciels de location de voiture', '/logiciels-location-voiture-algerie/'], ['Suivi GPS', '/suivi-gps-vehicules-algerie/'], ['Ce que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `Car-sale sites in Algeria (2027): ${M} verified sites and apps`,
    seoTitle: `Car-sale sites in Algeria 2027: ${M} verified sites and apps`,
    seoDescription: `Car-sale sites in Algeria, used cars, car parts: ${M} verified sites and apps, with what each one states (ads, wilaya, estimate, delivery). No ranking. Verified on 3 December 2026.`,
    keywords: 'car sale site algeria, used cars algeria, buy a car online algeria, car classifieds algeria, car parts online algeria',
    colCompany: 'Site', colDoes: 'Type and what the site states', colFact: 'What you find there', countLabel: 'entries (Symloop included)',
    lead: `Car-sale sites in Algeria: the vehicle sites we could verify are ${join(by('vehicles'), 'and')}. Among classifieds, ${join(by('classifieds'), 'and')} have a vehicle section; for parts, ${join(by('parts'), 'and')}.`,
    byService: BY('en'),
    method: ['We searched “car sale site Algeria”, “used car Algeria”, “car parts online Algeria” and their French and Arabic equivalents, then opened each site on 3 December 2026 to read the sections, the vehicles shown and a date.', 'A label appears only if we read it on the site or on its app store page; its absence proves nothing.', 'Estimates and chassis decoding are quoted as the site presents them: we did not use them.', 'We report no prices, ad or user counts, or ratings.'],
    limits: ['Ouedkniss and Sogauto are not in the list: their pages open, but we could not read the vehicles without running their code. This says nothing about their activity.', 'We bought, sold and paid nothing, and verified no ad and no seller. See the vehicle and its papers before any payment.', 'Mzady, OpenSooq and Auto Beeb are regional services whose Algerian section we read. OpenSooq and Dzairzone showed few vehicle ads.', 'For Aminos Auto Parts and Mr Moto, the 2026 date is not in the visible text. For Swiga, Mzady, OpenSooq, Auto Beeb and AmineAuto, it is the app update.'],
    fix: 'Something is wrong, or your site is missing? Write to us with the link to a dated page:',
    faq: [
      ['Which are the car-sale sites in Algeria?', `Among the vehicle sites we could verify: ${join(by('vehicles'), 'and')}. This page ranks nobody.`],
      ['Where can I post a car ad in Algeria?', `${join(has('post').filter((n) => !by('parts').includes(n)), 'and')} state that an ad can be posted.`],
      ['Which sites let me search by wilaya?', `${join(has('wilaya'), 'and')} state a wilaya or city filter.`],
      ['Where can I estimate a used car’s price?', `${join(has('estimate'), 'and')} offer an estimate. We did not test it.`],
      ['Where can I buy car parts online in Algeria?', `${join(by('parts'), 'and')}. Mr Moto is for motorcycles.`],
      ['Which parts sites state cash on delivery?', `${join(has('cod'), 'and')}. Mr Moto states online payment by CIB or Edahabia.`],
      ['Is there a car-sale app in Algeria?', `On Android: ${join(has('android').filter((n) => !by('parts').includes(n)), 'and')}. On iOS: ${join(has('ios').filter((n) => !by('parts').includes(n)), 'and')}.`],
      ['Why is Ouedkniss not in the list?', 'Its page opens, but vehicles appear only after the page’s code runs, which our reading does not do. Our reading condition is therefore not met.'],
      ['How do I create a car-sale site in Algeria?', 'Start with one wilaya and one kind of vehicle, ads checked by a person, a model picked from a list rather than typed, photos taken from the app, and a way to report ads. Our marketplace guides detail these choices.'],
      ['How do I add a site to this page?', 'Write to contact@symloop.com with the link to a dated page. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Creating an online platform', MARKET], ['Creating a Leboncoin equivalent', LEBONCOIN], ['Creating an app “like”', COMME], ['Online shops', '/sites-vente-en-ligne-algerie/'], ['Real estate sites', '/sites-immobiliers-algerie/'], ['Car rental software', '/logiciels-location-voiture-algerie/'], ['GPS tracking', '/suivi-gps-vehicules-algerie/'], ['What Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `مواقع بيع السيارات في الجزائر (2027): ${M} موقعاً وتطبيقاً موثقاً`,
    seoTitle: `مواقع بيع السيارات في الجزائر 2027: ${M} موقعاً وتطبيقاً موثقاً`,
    seoDescription: `مواقع بيع السيارات في الجزائر والسيارات المستعملة وقطع الغيار: ${M} موقعاً وتطبيقاً موثقاً مع ما يذكره كل موقع (إعلان، ولاية، تقدير، توصيل). دون ترتيب. تم التحقق في 3 ديسمبر 2026.`,
    keywords: 'مواقع بيع السيارات في الجزائر, مواقع بيع السيارات المستعملة في الجزائر, مواقع بيع وشراء السيارات في الجزائر, مواقع بيع قطع غيار السيارات في الجزائر, تطبيق بيع السيارات الجزائر',
    colCompany: 'الموقع', colDoes: 'النوع وما يذكره الموقع', colFact: 'ما تجدونه فيه', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `مواقع بيع السيارات في الجزائر: المواقع المخصصة للمركبات التي استطعنا التحقق منها هي ${joinAr(by('vehicles'))}. وفي الإعلانات المبوبة، في ${joinAr(by('classifieds'))} قسم للمركبات؛ ولقطع الغيار: ${joinAr(by('parts'))}.`,
    byService: BY('ar'),
    method: ['بحثنا عن «مواقع بيع السيارات في الجزائر» و«السيارات المستعملة» و«قطع غيار السيارات» وما يقابلها بالفرنسية، ثم فتحنا كل موقع في 3 ديسمبر 2026 لقراءة الأقسام والمركبات المعروضة وتاريخ.', 'لا تظهر أي إشارة إلا إذا قرأناها في الموقع أو في صفحته على متجر التطبيقات؛ وغيابها لا يثبت شيئاً.', 'التقديرات وقراءة رقم الهيكل مذكورة كما يعرضها الموقع: لم نستعملها.', 'لا نذكر الأسعار ولا عدد الإعلانات أو المستعملين ولا التقييمات.'],
    limits: ['لا يوجد Ouedkniss و Sogauto في القائمة: صفحاتهما تُفتح لكننا لم نستطع قراءة المركبات دون تشغيل شيفرتهما. وهذا لا يقول شيئاً عن نشاطهما.', 'لم نشترِ ولم نبع ولم ندفع شيئاً، ولم نتحقق من أي إعلان أو بائع. عاينوا المركبة ووثائقها قبل أي دفع.', 'Mzady و OpenSooq و Auto Beeb خدمات إقليمية قرأنا قسمها الجزائري. وكان OpenSooq و Dzairzone يعرضان إعلانات مركبات قليلة.', 'بالنسبة لـ Aminos Auto Parts و Mr Moto فتاريخ 2026 ليس في النص الظاهر. وبالنسبة لـ Swiga و Mzady و OpenSooq و Auto Beeb و AmineAuto فهو تحديث التطبيق.'],
    fix: 'معلومة خاطئة أو موقعكم غير مدرج؟ راسلونا مع رابط صفحة مؤرخة:',
    faq: [
      ['ما هي مواقع بيع السيارات في الجزائر؟', `من المواقع المخصصة للمركبات التي استطعنا التحقق منها: ${joinAr(by('vehicles'))}. وهذه الصفحة لا ترتب أحداً.`],
      ['أين أنشر إعلان سيارة في الجزائر؟', `تذكر ${joinAr(has('post').filter((n) => !by('parts').includes(n)))} إمكانية نشر إعلان.`],
      ['ما هي المواقع التي تتيح البحث حسب الولاية؟', `${joinAr(has('wilaya'))} تذكر تصفية حسب الولاية أو المدينة.`],
      ['أين أقدّر سعر سيارة مستعملة؟', `${joinAr(has('estimate'))} تقدم تقديراً. لم نجربه.`],
      ['أين أشتري قطع غيار السيارات عبر الإنترنت في الجزائر؟', `${joinAr(by('parts'))}. ويخص Mr Moto الدراجات النارية.`],
      ['ما هي مواقع قطع الغيار التي تذكر الدفع عند الاستلام؟', `${joinAr(has('cod'))}. ويذكر Mr Moto الدفع الإلكتروني ببطاقة CIB أو الذهبية.`],
      ['هل يوجد تطبيق لبيع السيارات في الجزائر؟', `على أندرويد: ${joinAr(has('android').filter((n) => !by('parts').includes(n)))}. وعلى iOS: ${joinAr(has('ios').filter((n) => !by('parts').includes(n)))}.`],
      ['لماذا لا يوجد Ouedkniss في القائمة؟', 'صفحته تُفتح لكن المركبات لا تظهر إلا بعد تشغيل شيفرة الصفحة، وقراءتنا لا تفعل ذلك. فشرط القراءة لدينا غير مستوفى.'],
      ['كيف أنشئ موقعاً لبيع السيارات في الجزائر؟', 'ابدؤوا بولاية واحدة ونوع واحد من المركبات، وبإعلانات يراجعها شخص، وبطراز يُختار من قائمة بدل كتابته، وبصور تُلتقط من التطبيق، وبوسيلة للتبليغ عن الإعلانات. وتفصّل أدلتنا حول الأسواق الإلكترونية هذه الاختيارات.'],
      ['كيف أضيف موقعاً إلى هذه الصفحة؟', 'راسلوا contact@symloop.com مع رابط صفحة مؤرخة. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['إنشاء منصة إلكترونية', MARKET], ['إنشاء مثيل لـ Leboncoin', LEBONCOIN], ['إنشاء تطبيق «مثل»', COMME], ['مواقع البيع عبر الإنترنت', '/sites-vente-en-ligne-algerie/'], ['مواقع العقار', '/sites-immobiliers-algerie/'], ['برامج كراء السيارات', '/logiciels-location-voiture-algerie/'], ['تتبع GPS', '/suivi-gps-vehicules-algerie/'], ['ما تبنيه Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="sites-vente-voiture-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="WebSite" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
