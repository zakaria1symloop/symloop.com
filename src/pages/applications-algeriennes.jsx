// /applications-algeriennes/ — source page: mobile apps serving Algeria, by use, each with a 2026 store
// date and a company or public body as publisher. Symloop listed in addition (builds apps).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { APPS, VERIFIED_ON } from '../data/sources/algerian-apps';

const CHECKED = APPS.filter((x) => !x.self);
const M = CHECKED.length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const names = (k, and) => join(CHECKED.filter((x) => x.focus === k).map((x) => x.name), and);
const does = (k, and) => join(CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name), and);
const n = (k) => CHECKED.filter((x) => x.services.includes(k)).length;
const IA = '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/';
const SOCIETE = '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/';

const KIND = {
  fr: { builder: 'Construit des applications', public: 'Services publics', bills: 'Eau, téléphone, internet', money: 'Poste, banque, paiement', shop: 'Achats et annonces', study: 'École', travel: 'Transport et voyage', ride: 'VTC et taxi', food: 'Livraison de repas', health: 'Santé', property: 'Immobilier', media: 'Radio, télévision, presse', daily: 'Vie pratique' },
  en: { builder: 'Builds apps', public: 'Public services', bills: 'Water, phone, internet', money: 'Post, bank, payment', shop: 'Shopping and classifieds', study: 'School', travel: 'Transport and travel', ride: 'Rides and taxi', food: 'Meal delivery', health: 'Health', property: 'Property', media: 'Radio, TV, press', daily: 'Daily life' },
  ar: { builder: 'تبني تطبيقات', public: 'الخدمات العمومية', bills: 'الماء والهاتف والإنترنت', money: 'البريد والبنك والدفع', shop: 'التسوق والإعلانات', study: 'المدرسة', travel: 'النقل والسفر', ride: 'سيارات الأجرة والتنقل', food: 'توصيل الوجبات', health: 'الصحة', property: 'العقار', media: 'الإذاعة والتلفزيون والصحافة', daily: 'الحياة اليومية' },
};
const DOES = {
  fr: { builds: 'construit des applications iOS et Android', android: 'Android', ios: 'iPhone', cib: 'paiement CIB ou Edahabia indiqué', linked: 'lien vers un store vu sur le site de l’éditeur', foreign: 'éditeur légal hors d’Algérie' },
  en: { builds: 'builds iOS and Android apps', android: 'Android', ios: 'iPhone', cib: 'CIB or Edahabia payment stated', linked: 'store link seen on the publisher’s site', foreign: 'legal publisher outside Algeria' },
  ar: { builds: 'تبني تطبيقات iOS و Android', android: 'Android', ios: 'iPhone', cib: 'الدفع بـ CIB أو الذهبية مذكور', linked: 'رابط المتجر موجود في موقع الناشر', foreign: 'الناشر القانوني خارج الجزائر' },
};
// the "use" column shows the category first
const ITEMS = APPS.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v])) }]));
const BY = (L) => ['linked', 'cib', 'ios', 'foreign'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} applications qui remplissent quatre conditions à la date de vérification : la fiche du store, ou le site de l’éditeur, dit que l’application sert l’Algérie, ou l’éditeur est un organisme ou une société d’Algérie ; l’éditeur légal affiché est une société ou un organisme public, ou le site de l’organisme renvoie vers l’application ; une date de mise à jour en 2026 est lue sur le store ; l’usage est décrit. Sont laissées de côté les applications pour gagner de l’argent, de paris, de rencontre, de VPN ou de contenus piratés, et celles qui imitent un service public. Symloop, qui publie la liste, y figure en plus : elle construit des applications et n’est pas comptée.`,
  en: `We keep ${M} apps that meet four conditions on the verification date: the store page, or the publisher’s site, says the app serves Algeria, or the publisher is an Algerian body or company; the legal publisher shown is a company or public body, or the body’s own site links to the app; a 2026 update date is read on the store; the use is described. Money-earning, betting, dating, VPN and pirated-content apps are left out, as are apps that imitate a public service. Symloop, which publishes the list, is listed in addition: it builds apps and is not counted.`,
  ar: `نحتفظ بـ ${M} تطبيقاً تستوفي أربعة شروط في تاريخ التحقق: صفحة المتجر أو موقع الناشر يقول إن التطبيق يخدم الجزائر، أو الناشر هيئة أو شركة جزائرية؛ الناشر القانوني الظاهر شركة أو هيئة عمومية، أو موقع الهيئة يحيل إلى التطبيق؛ تاريخ تحديث من 2026 مقروء في المتجر؛ والاستعمال موصوف. وتُستبعد تطبيقات ربح المال والمراهنات والتعارف و VPN والمحتوى المقرصن، وكذلك التطبيقات التي تقلّد خدمة عمومية. وتُذكر Symloop التي تنشر القائمة إضافةً إليها: فهي تبني التطبيقات وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Applications algériennes 2027 : ${M} applications vérifiées par usage (services publics, factures, achats, transport, santé)`,
    seoTitle: `Applications algériennes 2027 : ${M} applis vérifiées par usage`,
    seoDescription: `Applications algériennes : ${M} applications mobiles vérifiées par usage (services publics, eau et téléphone, poste et banque, achats, école, transport, santé, immobilier), avec éditeur et lien. Vérifié le 2 décembre 2026.`,
    keywords: 'applications algériennes, application algérienne, application mobile algérienne, application android algérie, application services publics algérie, تطبيقات جزائرية',
    colCompany: 'Application et éditeur', colDoes: 'Usage et ce qui est indiqué', colFact: 'Ce qu’elle permet, selon sa fiche', countLabel: 'entrées (Symloop comprise)',
    lead: `Les applications algériennes de cette page sont ${M} applications mobiles mises à jour en 2026 et classées par usage : ${names('public', 'et')} pour les services publics, ${names('bills', 'et')} pour l’eau, le téléphone et internet, ${names('money', 'et')} pour la poste et la banque, ${names('travel', 'et')} pour le transport. Chaque nom mène à sa fiche, avec l’éditeur affiché.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « application algérienne », « تطبيقات جزائرية » et « algerian apps » par usage, puis ouvert chaque fiche Google Play (Algérie) ou App Store le 2 décembre 2026 pour lire l’éditeur, la date de mise à jour et la description.', 'La mention iPhone n’apparaît que si une date de 2026 a été lue sur l’App Store. La mention du lien sur le site de l’éditeur signifie que nous y avons vu le lien vers un store ; son absence ne dit pas que l’application n’est pas officielle.', 'Nous ne reprenons ni note, ni nombre de téléchargements, ni prix, ni coordonnées de personnes.'],
    limits: ['Nous n’avons installé ni utilisé aucune de ces applications : ce qui est indiqué est ce que leur fiche annonce.', 'La liste n’est pas complète. Nous n’avons pas retenu les applications sans date de 2026 sur la fiche lue (par exemple EL HANAA, DzExams et Meteo Algerie ONM), ni celles dont l’éditeur légal affiché est un particulier. Aucune application officielle de Sonelgaz, de l’AADL, de l’ANEM ou de la SNTF n’a été trouvée dans notre recherche sur Google Play : cela ne prouve pas qu’il n’en existe pas.', `${does('foreign', 'et')} servent l’Algérie avec un éditeur légal déclaré dans un autre pays.`],
    fix: 'Une information est fausse, ou votre application manque ? Écrivez-nous avec le lien de sa fiche :',
    faq: [
      ['Quelle application pour les services publics en Algérie ?', `DZaïr Digital Services, gérée par le Haut Commissariat à la Numérisation, donne accès à des services publics. ${names('public', 'et')} figurent dans cette catégorie.`],
      ['Quelles applications pour payer l’eau, le téléphone ou internet ?', `${names('bills', 'et')}. Vérifiez sur chaque fiche ce qui se paie réellement dans l’application.`],
      ['Quelle application pour le compte CCP ?', 'BaridiMob et ECCP, toutes deux publiées par Algérie Poste.'],
      ['Quelles applications indiquent le paiement CIB ou Edahabia ?', `${does('cib', 'et')} l’indiquent dans leur description.`],
      ['Quelles applications pour se déplacer ?', `${names('travel', 'et')} pour l’avion, le tramway, l’autocar, le métro et le covoiturage ; ${names('ride', 'et')} pour les VTC et taxis.`],
      ['Quelles applications algériennes pour étudier ?', `${names('study', 'et')}, du ministère de l’Éducation nationale, est la seule application scolaire retenue ici. Les plateformes de cours sont dans notre liste des cours en ligne.`],
      ['Quelles applications existent sur iPhone ?', `Une date de 2026 a été lue sur l’App Store pour ${n('ios')} d’entre elles : ${does('ios', 'et')}.`],
      ['Comment reconnaître une application officielle ?', `Partez du site de l’organisme et suivez son lien. Nous avons vu ce lien pour ${n('linked')} applications de la liste. Lisez aussi l’éditeur légal affiché en bas de la fiche.`],
      ['Quelle est la meilleure application algérienne ?', 'Il n’existe pas de classement indépendant, et cette page ne classe personne.'],
      ['Comment créer une application en Algérie ?', 'Décrivez d’abord l’action que fait l’utilisateur, puis les données, les droits, le paiement et le fonctionnement sans réseau. Les comptes développeur doivent être à votre nom. Symloop, qui publie cette page, construit des applications iOS et Android.'],
      ['Comment ajouter mon application ?', 'Écrivez à contact@symloop.com avec le lien de la fiche et de votre site. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Applications bancaires', '/applications-bancaires-algerie/'], ['Applications de taxi et VTC', '/applications-taxi-vtc-algerie/'], ['Applications de livraison', '/applications-livraison-algerie/'], ['Réservation en ligne', '/sites-reservation-en-ligne-algerie/'], ['Cours en ligne', '/cours-en-ligne-algerie/'], ['Choisir une société d’application mobile', SOCIETE], ['Créer une application avec l’IA', IA], ['Les applications que Symloop construit', '/services/mobile/']],
  },
  en: {
    title: `Algerian apps 2027: ${M} verified mobile apps by use (public services, bills, shopping, transport, health)`,
    seoTitle: `Algerian apps 2027: ${M} verified mobile apps by use`,
    seoDescription: `Algerian apps: ${M} mobile apps verified by use (public services, water and phone, post and bank, shopping, school, transport, health, property), with publisher and link. Verified on 2 December 2026.`,
    keywords: 'algerian apps, algeria apps, mobile apps algeria, algerian android apps, public services app algeria',
    colCompany: 'App and publisher', colDoes: 'Use and what is stated', colFact: 'What it allows, per its store page', countLabel: 'entries (Symloop included)',
    lead: `The Algerian apps on this page are ${M} mobile apps updated in 2026 and grouped by use: ${names('public', 'and')} for public services, ${names('bills', 'and')} for water, phone and internet, ${names('money', 'and')} for post and banking, ${names('travel', 'and')} for transport. Each name links to its store page, with the publisher shown.`,
    byService: BY('en'),
    method: ['We searched “Algerian apps” and its French and Arabic equivalents by use, then opened each Google Play (Algeria) or App Store page on 2 December 2026 to read the publisher, the update date and the description.', 'iPhone is shown only when a 2026 date was read on the App Store. The mention of a link on the publisher’s site means that we saw a store link there; its absence does not mean the app is not official.', 'We report no ratings, download counts, prices or personal contact details.'],
    limits: ['We installed and used none of these apps: what is stated is what their store page announces.', 'The list is not complete. We did not keep apps without a 2026 date on the page read (for example EL HANAA, DzExams and Meteo Algerie ONM), nor apps whose legal publisher shown is an individual. No official app from Sonelgaz, AADL, ANEM or SNTF was found in our Google Play search: that does not prove that none exists.', `${does('foreign', 'and')} serve Algeria with a legal publisher declared in another country.`],
    fix: 'Something is wrong, or your app is missing? Write to us with the link to its store page:',
    faq: [
      ['Which app gives access to public services in Algeria?', `DZaïr Digital Services, run by the High Commission for Digitalisation, gives access to public services. ${names('public', 'and')} are in this category.`],
      ['Which apps are for water, phone or internet bills?', `${names('bills', 'and')}. Check on each store page what can actually be paid in the app.`],
      ['Which app is for a CCP account?', 'BaridiMob and ECCP, both published by Algérie Poste.'],
      ['Which apps state CIB or Edahabia payment?', `${does('cib', 'and')} state it in their description.`],
      ['Which apps are for getting around?', `${names('travel', 'and')} for flights, tramway, coaches, metro and carpooling; ${names('ride', 'and')} for rides and taxis.`],
      ['Which Algerian apps are for studying?', `${names('study', 'and')}, from the Ministry of National Education, is the only school app kept here. Course platforms are in our online courses list.`],
      ['Which apps exist on iPhone?', `A 2026 date was read on the App Store for ${n('ios')} of them: ${does('ios', 'and')}.`],
      ['How do I recognise an official app?', `Start from the body’s own site and follow its link. We saw that link for ${n('linked')} apps in the list. Also read the legal publisher at the bottom of the store page.`],
      ['What is the best Algerian app?', 'No independent ranking exists, and this page ranks nobody.'],
      ['How do I create an app in Algeria?', 'First describe what the user does, then the data, the permissions, the payment and what happens without a network. The developer accounts should be in your name. Symloop, which publishes this page, builds iOS and Android apps.'],
      ['How do I add my app?', 'Write to contact@symloop.com with the link to the store page and to your site. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Banking apps', '/applications-bancaires-algerie/'], ['Taxi and ride apps', '/applications-taxi-vtc-algerie/'], ['Delivery apps', '/applications-livraison-algerie/'], ['Online booking', '/sites-reservation-en-ligne-algerie/'], ['Online courses', '/cours-en-ligne-algerie/'], ['Choosing a mobile app company', SOCIETE], ['Building an app with AI', IA], ['The apps Symloop builds', '/services/mobile/']],
  },
  ar: {
    title: `تطبيقات جزائرية 2027: ${M} تطبيقاً موثقاً حسب الاستعمال (خدمات عمومية، فواتير، تسوق، نقل، صحة)`,
    seoTitle: `تطبيقات جزائرية 2027: ${M} تطبيقاً موثقاً حسب الاستعمال`,
    seoDescription: `تطبيقات جزائرية: ${M} تطبيقاً للهاتف موثقاً حسب الاستعمال (خدمات عمومية، ماء وهاتف، بريد وبنك، تسوق، مدرسة، نقل، صحة، عقار) مع الناشر والرابط. تم التحقق في 2 ديسمبر 2026.`,
    keywords: 'تطبيقات جزائرية, تطبيق جزائري, تطبيقات جزائرية مفيدة, تطبيقات جزائرية للاندرويد, تطبيقات جزائرية للتسوق, تطبيقات الخدمات العمومية الجزائر',
    colCompany: 'التطبيق والناشر', colDoes: 'الاستعمال وما هو مذكور', colFact: 'ما يتيحه حسب صفحته', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `تطبيقات جزائرية في هذه الصفحة هي ${M} تطبيقاً للهاتف محدَّثاً في 2026 ومرتباً حسب الاستعمال: ${names('public', 'و')} للخدمات العمومية، و${names('bills', 'و')} للماء والهاتف والإنترنت، و${names('money', 'و')} للبريد والبنك، و${names('travel', 'و')} للنقل. ويؤدي كل اسم إلى صفحته مع الناشر الظاهر.`,
    byService: BY('ar'),
    method: ['بحثنا عن «تطبيقات جزائرية» وما يقابلها بالفرنسية والإنجليزية حسب الاستعمال، ثم فتحنا كل صفحة في Google Play (الجزائر) أو App Store في 2 ديسمبر 2026 لقراءة الناشر وتاريخ التحديث والوصف.', 'لا تظهر عبارة iPhone إلا إذا قُرئ تاريخ من 2026 في App Store. وعبارة الرابط في موقع الناشر تعني أننا رأينا فيه رابطاً إلى متجر؛ وغيابها لا يعني أن التطبيق غير رسمي.', 'لا ننقل أي تقييم ولا عدد تنزيلات ولا سعر ولا معلومات اتصال شخصية.'],
    limits: ['لم نثبّت أياً من هذه التطبيقات ولم نستعملها: المذكور هو ما تعلنه صفحاتها.', 'القائمة غير كاملة. لم نحتفظ بالتطبيقات التي لا تحمل صفحتها المقروءة تاريخاً من 2026 (مثل EL HANAA و DzExams و Meteo Algerie ONM)، ولا بتلك التي يظهر ناشرها القانوني كشخص. ولم نجد في بحثنا في Google Play تطبيقاً رسمياً لسونلغاز أو AADL أو ANEM أو SNTF: وهذا لا يثبت عدم وجوده.', `تخدم ${does('foreign', 'و')} الجزائر بناشر قانوني مصرَّح به في بلد آخر.`],
    fix: 'معلومة خاطئة أو تطبيقكم غير مدرج؟ راسلونا مع رابط صفحته:',
    faq: [
      ['ما هو تطبيق الخدمات العمومية في الجزائر؟', `يتيح DZaïr Digital Services، الذي تسيّره المحافظة السامية للرقمنة، الوصول إلى خدمات عمومية. وفي هذه الفئة: ${names('public', 'و')}.`],
      ['ما هي تطبيقات فواتير الماء والهاتف والإنترنت؟', `${names('bills', 'و')}. تحققوا في كل صفحة مما يمكن دفعه فعلاً داخل التطبيق.`],
      ['ما هو تطبيق حساب CCP؟', 'BaridiMob و ECCP، وكلاهما من نشر بريد الجزائر.'],
      ['ما هي التطبيقات التي تذكر الدفع بـ CIB أو الذهبية؟', `تذكره في وصفها: ${does('cib', 'و')}.`],
      ['ما هي تطبيقات التنقل؟', `${names('travel', 'و')} للطائرة والترامواي والحافلة والمترو والنقل التشاركي؛ و${names('ride', 'و')} لسيارات الأجرة والتنقل.`],
      ['ما هي التطبيقات الجزائرية للدراسة؟', `${names('study', 'و')} من وزارة التربية الوطنية هو التطبيق المدرسي الوحيد المحتفَظ به هنا. وتوجد منصات الدروس في قائمتنا للدروس عبر الإنترنت.`],
      ['ما هي التطبيقات المتاحة على iPhone؟', `قُرئ تاريخ من 2026 في App Store لـ ${n('ios')} منها: ${does('ios', 'و')}.`],
      ['كيف أعرف أن التطبيق رسمي؟', `ابدؤوا من موقع الهيئة واتبعوا رابطها. رأينا هذا الرابط لـ ${n('linked')} من تطبيقات القائمة. واقرؤوا أيضاً الناشر القانوني أسفل صفحة التطبيق.`],
      ['ما هو أفضل تطبيق جزائري؟', 'لا يوجد ترتيب مستقل، وهذه الصفحة لا ترتب أحداً.'],
      ['كيف أنشئ تطبيقاً في الجزائر؟', 'صفوا أولاً ما يفعله المستعمل، ثم البيانات والصلاحيات والدفع والعمل دون شبكة. ويجب أن تكون حسابات المطور باسمكم. وتبني Symloop التي تنشر هذه الصفحة تطبيقات iOS و Android.'],
      ['كيف أضيف تطبيقي؟', 'راسلوا contact@symloop.com مع رابط صفحة التطبيق وموقعكم. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تطبيقات البنوك', '/applications-bancaires-algerie/'], ['تطبيقات سيارات الأجرة', '/applications-taxi-vtc-algerie/'], ['تطبيقات التوصيل', '/applications-livraison-algerie/'], ['الحجز عبر الإنترنت', '/sites-reservation-en-ligne-algerie/'], ['الدروس عبر الإنترنت', '/cours-en-ligne-algerie/'], ['اختيار شركة تطبيقات الجوال', SOCIETE], ['إنشاء تطبيق بالذكاء الاصطناعي', IA], ['التطبيقات التي تبنيها Symloop', '/services/mobile/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="applications-algeriennes" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="MobileApplication" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
