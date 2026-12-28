// /plateformes-produits-numeriques-algerie/ — source page: platforms where a seller in Algeria can sell digital
// products. Symloop listed in addition (software company).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { DIGITAL_PLATFORMS, VERIFIED_ON } from '../data/sources/algeria-digital-product-platforms';

const CHECKED = DIGITAL_PLATFORMS.filter((x) => !x.self);
const M = CHECKED.length;
const by = (k) => CHECKED.filter((x) => x.focus === k).map((x) => x.name);
const has = (k) => CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const ELEARN = '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/';
const PLATFORM = '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/';
const MARKET = '/blog/creer-une-marketplace-en-algerie-2027-commission-tva-paiement-modele/';

const KIND = {
  fr: { builder: 'Société de logiciel', courses: 'Cours en ligne', stores: 'Création de boutique', international: 'Service international qui cite l’Algérie' },
  en: { builder: 'Software company', courses: 'Online courses', stores: 'Store builder', international: 'International service naming Algeria' },
  ar: { builder: 'شركة برمجيات', courses: 'دروس عبر الإنترنت', stores: 'إنشاء متجر', international: 'خدمة دولية تذكر الجزائر' },
};
const DOES = {
  fr: { builds: 'construit des logiciels, plateformes et applications', courses: 'vente de cours', files: 'vente de fichiers', software: 'logiciels et clés de licence', store: 'boutique ou site à soi', card: 'carte CIB ou Edahabia indiquée', baridimob: 'BaridiMob indiqué', intl: 'carte internationale indiquée', instant: 'livraison immédiate indiquée', certificate: 'certificat de cours', ar: 'arabe', fr: 'français', en: 'anglais', android: 'application Android' },
  en: { builds: 'builds software, platforms and apps', courses: 'sells courses', files: 'sells files', software: 'software and licence keys', store: 'your own store or site', card: 'CIB or Edahabia card stated', baridimob: 'BaridiMob stated', intl: 'international card stated', instant: 'immediate delivery stated', certificate: 'course certificate', ar: 'Arabic', fr: 'French', en: 'English', android: 'Android app' },
  ar: { builds: 'تبني برمجيات ومنصات وتطبيقات', courses: 'بيع الدروس', files: 'بيع الملفات', software: 'برمجيات ومفاتيح تراخيص', store: 'متجر أو موقع خاص بالبائع', card: 'بطاقة CIB أو الذهبية مذكورة', baridimob: 'بريدي موب مذكور', intl: 'بطاقة دولية مذكورة', instant: 'تسليم فوري مذكور', certificate: 'شهادة الدورة', ar: 'العربية', fr: 'الفرنسية', en: 'الإنجليزية', android: 'تطبيق أندرويد' },
};
// the "what it does" column shows the category first
const ITEMS = DIGITAL_PLATFORMS.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v])) }]));
const BY = (L) => ['courses', 'files', 'software', 'store', 'card', 'baridimob', 'intl', 'instant', 'certificate', 'ar', 'android'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} plateformes qui remplissent quatre conditions à la date de vérification : le site s’ouvre sans compte ; il se dit algérien, dit servir l’Algérie ou cite l’Algérie parmi ses pays pris en charge ; une page lisible sans compte, dans son texte visible, dit qu’un vendeur peut y vendre des fichiers, des cours ou des licences ; une date de 2026, autre qu’une année de copyright, est lue. Les sites qui affichent la revente d’abonnements de streaming, de comptes partagés ou de clés, les sites de trading et les méthodes pour « gagner de l’argent » sont laissés de côté. Symloop, qui publie cette page, y figure en plus : elle construit des plateformes sur mesure et n’est pas comptée.`,
  en: `We keep ${M} platforms that meet four conditions on the verification date: the site opens without an account; it says it is Algerian, serves Algeria, or lists Algeria among its supported countries; a page readable without an account says, in its visible text, that a seller can sell files, courses or licences there; a 2026 date, other than a copyright year, is read. Sites showing resale of streaming subscriptions, shared accounts or keys, trading sites and “earn money” methods are left out. Symloop, which publishes this page, is listed in addition: it builds custom platforms and is not counted.`,
  ar: `نحتفظ بـ ${M} منصات تستوفي أربعة شروط في تاريخ التحقق: الموقع يُفتح دون حساب؛ ويقول إنه جزائري أو يخدم الجزائر أو يذكر الجزائر ضمن البلدان المدعومة؛ وصفحة تُقرأ دون حساب تقول في نصها الظاهر إن البائع يستطيع بيع ملفات أو دروس أو تراخيص؛ وتاريخ من 2026، غير سنة حقوق النشر، مقروء. ولا نذكر المواقع التي تعرض إعادة بيع اشتراكات البث أو الحسابات المشتركة أو المفاتيح، ولا مواقع التداول، ولا طرق «ربح المال». وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني منصات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Plateformes pour vendre des produits numériques en Algérie (2027) : ${M} plateformes vérifiées`,
    seoTitle: `Vendre des produits numériques en Algérie 2027 : ${M} plateformes`,
    seoDescription: `Vendre des produits numériques en Algérie (cours, e-books, fichiers, licences) : ${M} plateformes vérifiées, avec ce que chacune indique (CIB, Edahabia, BaridiMob, livraison). Aucun classement. Vérifié le 3 décembre 2026.`,
    keywords: 'vendre des produits numériques en algérie, plateforme produits digitaux algérie, vendre une formation en ligne algérie, vendre un ebook algérie, plateformes algériennes',
    colCompany: 'Plateforme', colDoes: 'Type et ce que le site indique', colFact: 'Ce qu’on y trouve', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour vendre des produits numériques en Algérie, les plateformes de cours que nous avons pu vérifier sont ${join(by('courses'), 'et')}, et les services de création de boutique ${join(by('stores'), 'et')}. ${join(by('international'), 'et')} sont des services internationaux qui citent l’Algérie.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « vendre des produits numériques Algérie », « vendre une formation en ligne Algérie », « plateforme produits digitaux Algérie » et « منصات بيع المنتجات الرقمية في الجزائر », puis ouvert chaque site le 3 décembre 2026.', 'Une mention n’apparaît que si nous l’avons lue sur le site ou sur sa fiche de magasin d’applications ; son absence ne prouve rien.', 'Les langues sont celles des pages lues.', 'Nous ne reprenons ni prix, ni commissions, ni nombre de vendeurs, ni notes.'],
    limits: ['Nous n’avons créé aucun compte et n’avons rien vendu ni acheté : le paiement, la livraison et le versement au vendeur n’ont pas été essayés.', 'Être cité dans une liste de pays pris en charge ne dit pas comment l’argent arrive sur votre compte. Demandez-le par écrit avant de commencer.', 'Des plateformes manquent parce que leur texte n’apparaît qu’après l’exécution de leur code, ou parce que leur site ne s’ouvrait pas ce jour-là. Cela ne dit rien de leur activité.', 'Pour Foorweb, la date de 2026 est celle de la mise à jour de l’application. Cette page ne donne pas de conseil juridique ou fiscal.'],
    fix: 'Une information est fausse, ou votre plateforme manque ? Écrivez-nous avec le lien d’une page datée :',
    faq: [
      ['Où vendre des produits numériques en Algérie ?', `Parmi les plateformes que nous avons pu vérifier : ${join([...by('courses'), ...by('stores')], 'et')}. Cette page ne classe personne.`],
      ['Où vendre une formation en ligne en Algérie ?', `${join(has('courses'), 'et')} citent la vente de cours ou de formations.`],
      ['Où vendre un e-book ou des modèles en Algérie ?', `${join(has('files'), 'et')} citent la vente de fichiers, de livres numériques ou de modèles.`],
      ['Quelles plateformes indiquent le paiement par CIB ou Edahabia ?', `${join(has('card'), 'et')}. Nous n’avons pas essayé de payer.`],
      ['Quelles plateformes indiquent BaridiMob ?', `${join(has('baridimob'), 'et')}.`],
      ['Comment vendre à des clients hors d’Algérie ?', `${join(has('intl'), 'et')} indiquent des cartes internationales, chacun avec ses conditions. Vérifiez comment l’argent vous est versé.`],
      ['Où vendre un logiciel ou des clés de licence ?', `${join(has('software'), 'et')} le proposent et citent l’Algérie.`],
      ['Une plateforme toute faite ou la mienne ?', 'Une plateforme toute faite suffit pour tester une offre. La vôtre devient utile quand vous voulez vos propres règles d’accès, vos tarifs par groupe, vos vidéos protégées, votre application, ou les données de vos clients chez vous.'],
      ['Comment créer sa propre plateforme de vente de produits numériques ?', 'Décidez d’abord ce qui est livré (fichier, accès, licence) et ce qui prouve le droit d’accès. Puis le paiement, la livraison automatique après confirmation, la reprise en cas d’échec, les remboursements et la protection des fichiers. Nos guides détaillent ces étapes.'],
      ['Comment ajouter une plateforme à cette page ?', 'Écrivez à contact@symloop.com avec le lien d’une page datée. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Créer une plateforme de formation en ligne', ELEARN], ['Créer une plateforme en ligne', PLATFORM], ['Créer une marketplace', MARKET], ['Cours en ligne en Algérie', '/cours-en-ligne-algerie/'], ['Créer sa boutique en ligne', '/creer-boutique-en-ligne-algerie/'], ['Paiement en ligne', '/solutions-paiement-en-ligne-algerie/'], ['PayPal, Stripe, Google Play en Algérie', '/paypal-stripe-google-play-chatgpt-algerie/'], ['Ce que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `Platforms to sell digital products in Algeria (2027): ${M} verified platforms`,
    seoTitle: `Sell digital products in Algeria 2027: ${M} verified platforms`,
    seoDescription: `Selling digital products in Algeria (courses, e-books, files, licences): ${M} verified platforms, with what each one states (CIB, Edahabia, BaridiMob, delivery). No ranking. Verified on 3 December 2026.`,
    keywords: 'sell digital products algeria, digital product platform algeria, sell online courses algeria, sell ebook algeria, algerian platforms',
    colCompany: 'Platform', colDoes: 'Type and what the site states', colFact: 'What you find there', countLabel: 'entries (Symloop included)',
    lead: `To sell digital products in Algeria, the course platforms we could verify are ${join(by('courses'), 'and')}, and the store builders ${join(by('stores'), 'and')}. ${join(by('international'), 'and')} are international services that name Algeria.`,
    byService: BY('en'),
    method: ['We searched “sell digital products Algeria”, “sell online course Algeria”, and their French and Arabic equivalents, then opened each site on 3 December 2026.', 'A label appears only if we read it on the site or on its app store page; its absence proves nothing.', 'Languages are those of the pages read.', 'We report no prices, commissions, seller counts or ratings.'],
    limits: ['We created no account and sold or bought nothing: payment, delivery and payout to the seller were not tried.', 'Being in a list of supported countries does not say how money reaches your account. Ask in writing before starting.', 'Some platforms are missing because their text appears only after their code runs, or because their site did not open that day. This says nothing about their activity.', 'For Foorweb, the 2026 date is the app update. This page gives no legal or tax advice.'],
    fix: 'Something is wrong, or your platform is missing? Write to us with the link to a dated page:',
    faq: [
      ['Where can I sell digital products in Algeria?', `Among the platforms we could verify: ${join([...by('courses'), ...by('stores')], 'and')}. This page ranks nobody.`],
      ['Where can I sell an online course in Algeria?', `${join(has('courses'), 'and')} name selling courses or training.`],
      ['Where can I sell an e-book or templates in Algeria?', `${join(has('files'), 'and')} name selling files, e-books or templates.`],
      ['Which platforms state payment by CIB or Edahabia?', `${join(has('card'), 'and')}. We did not try to pay.`],
      ['Which platforms state BaridiMob?', `${join(has('baridimob'), 'and')}.`],
      ['How can I sell to customers outside Algeria?', `${join(has('intl'), 'and')} state international cards, each with its own conditions. Check how the money is paid to you.`],
      ['Where can I sell software or licence keys?', `${join(has('software'), 'and')} offer it and name Algeria.`],
      ['A ready-made platform or my own?', 'A ready-made platform is enough to test an offer. Your own becomes useful when you want your own access rules, group pricing, protected videos, your app, or your customers’ data with you.'],
      ['How do I create my own platform to sell digital products?', 'First decide what is delivered (file, access, licence) and what proves the right of access. Then payment, automatic delivery after confirmation, retry on failure, refunds and file protection. Our guides detail these steps.'],
      ['How do I add a platform to this page?', 'Write to contact@symloop.com with the link to a dated page. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Creating an online training platform', ELEARN], ['Creating an online platform', PLATFORM], ['Creating a marketplace', MARKET], ['Online courses in Algeria', '/cours-en-ligne-algerie/'], ['Creating an online store', '/creer-boutique-en-ligne-algerie/'], ['Online payment', '/solutions-paiement-en-ligne-algerie/'], ['PayPal, Stripe, Google Play in Algeria', '/paypal-stripe-google-play-chatgpt-algerie/'], ['What Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `منصات بيع المنتجات الرقمية في الجزائر (2027): ${M} منصات موثقة`,
    seoTitle: `منصات بيع المنتجات الرقمية في الجزائر 2027: ${M} منصات موثقة`,
    seoDescription: `منصات بيع المنتجات الرقمية في الجزائر (دروس وكتب إلكترونية وملفات وتراخيص): ${M} منصات موثقة مع ما تذكره كل منصة (CIB، الذهبية، بريدي موب، التسليم). دون ترتيب. تم التحقق في 3 ديسمبر 2026.`,
    keywords: 'منصات بيع المنتجات الرقمية في الجزائر, بيع المنتجات الرقمية في الجزائر, منصات جزائرية لبيع المنتجات الرقمية, مواقع بيع المنتجات الرقمية في الجزائر, منصات جزائرية',
    colCompany: 'المنصة', colDoes: 'النوع وما يذكره الموقع', colFact: 'ما تجدونه فيها', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `منصات بيع المنتجات الرقمية في الجزائر التي استطعنا التحقق منها: للدروس ${joinAr(by('courses'))}، ولإنشاء متجر ${joinAr(by('stores'))}. أما ${joinAr(by('international'))} فخدمات دولية تذكر الجزائر.`,
    byService: BY('ar'),
    method: ['بحثنا عن «منصات بيع المنتجات الرقمية في الجزائر» و«بيع دورة عبر الإنترنت الجزائر» وما يقابلها بالفرنسية، ثم فتحنا كل موقع في 3 ديسمبر 2026.', 'لا تظهر أي إشارة إلا إذا قرأناها في الموقع أو في صفحته على متجر التطبيقات؛ وغيابها لا يثبت شيئاً.', 'اللغات هي لغات الصفحات المقروءة.', 'لا نذكر الأسعار ولا العمولات ولا عدد البائعين ولا التقييمات.'],
    limits: ['لم ننشئ أي حساب ولم نبع ولم نشترِ شيئاً: لم نجرب الدفع ولا التسليم ولا تحويل المال إلى البائع.', 'وجود الجزائر في قائمة البلدان المدعومة لا يقول كيف يصل المال إلى حسابكم. اسألوا كتابةً قبل البدء.', 'تغيب منصات لأن نصها لا يظهر إلا بعد تشغيل شيفرتها، أو لأن موقعها لم يُفتح في ذلك اليوم. وهذا لا يقول شيئاً عن نشاطها.', 'بالنسبة لـ Foorweb فتاريخ 2026 هو تاريخ تحديث التطبيق. ولا تقدم هذه الصفحة استشارة قانونية أو جبائية.'],
    fix: 'معلومة خاطئة أو منصتكم غير مدرجة؟ راسلونا مع رابط صفحة مؤرخة:',
    faq: [
      ['أين أبيع المنتجات الرقمية في الجزائر؟', `من المنصات التي استطعنا التحقق منها: ${joinAr([...by('courses'), ...by('stores')])}. وهذه الصفحة لا ترتب أحداً.`],
      ['أين أبيع دورة عبر الإنترنت في الجزائر؟', `${joinAr(has('courses'))} تذكر بيع الدروس أو الدورات.`],
      ['أين أبيع كتاباً إلكترونياً أو قوالب في الجزائر؟', `${joinAr(has('files'))} تذكر بيع الملفات أو الكتب الإلكترونية أو القوالب.`],
      ['ما هي المنصات التي تذكر الدفع ببطاقة CIB أو الذهبية؟', `${joinAr(has('card'))}. لم نجرب الدفع.`],
      ['ما هي المنصات التي تذكر بريدي موب؟', `${joinAr(has('baridimob'))}.`],
      ['كيف أبيع لزبائن خارج الجزائر؟', `${joinAr(has('intl'))} تذكر البطاقات الدولية، ولكل منها شروطها. تحققوا من كيفية تحويل المال إليكم.`],
      ['أين أبيع برنامجاً أو مفاتيح تراخيص؟', `${joinAr(has('software'))} يقدمان ذلك ويذكران الجزائر.`],
      ['منصة جاهزة أم منصتي الخاصة؟', 'تكفي المنصة الجاهزة لتجربة عرض. وتصبح منصتكم الخاصة مفيدة عندما تريدون قواعد دخول خاصة بكم، أو أسعاراً حسب المجموعة، أو فيديوهات محمية، أو تطبيقكم، أو بيانات زبائنكم عندكم.'],
      ['كيف أنشئ منصتي الخاصة لبيع المنتجات الرقمية؟', 'حددوا أولاً ما يُسلَّم (ملف أو دخول أو ترخيص) وما يثبت حق الدخول. ثم الدفع، والتسليم الآلي بعد التأكيد، وإعادة المحاولة عند الفشل، والاسترجاع، وحماية الملفات. وتفصّل أدلتنا هذه الخطوات.'],
      ['كيف أضيف منصة إلى هذه الصفحة؟', 'راسلوا contact@symloop.com مع رابط صفحة مؤرخة. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['إنشاء منصة تكوين عبر الإنترنت', ELEARN], ['إنشاء منصة إلكترونية', PLATFORM], ['إنشاء سوق إلكتروني', MARKET], ['الدروس عبر الإنترنت في الجزائر', '/cours-en-ligne-algerie/'], ['إنشاء متجر إلكتروني', '/creer-boutique-en-ligne-algerie/'], ['الدفع الإلكتروني', '/solutions-paiement-en-ligne-algerie/'], ['باي بال وStripe وGoogle Play في الجزائر', '/paypal-stripe-google-play-chatgpt-algerie/'], ['ما تبنيه Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="plateformes-produits-numeriques-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="WebSite" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
