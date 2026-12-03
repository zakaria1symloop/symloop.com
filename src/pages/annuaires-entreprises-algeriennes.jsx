// /annuaires-entreprises-algeriennes/ — source page: registers and directories of Algerian companies,
// each with a named publisher and a 2026 date. Symloop listed in addition (software company).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { DIRECTORIES, VERIFIED_ON } from '../data/sources/algeria-company-directories';

const CHECKED = DIRECTORIES.filter((x) => !x.self);
const M = CHECKED.length;
const by = (k) => CHECKED.filter((x) => x.focus === k).map((x) => x.name);
const has = (k) => CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const CHOISIR = '/blog/comment-choisir-son-agence-de-developpement-en-algerie-guide-2027/';
const CAHIER = '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/';

const KIND = {
  fr: { builder: 'Société de logiciel', register: 'Registres et chambres', approved: 'Listes d’agréés et de cotées', general: 'Annuaires généraux', tech: 'Logiciel, web et startups', fair: 'Exposants de salons' },
  en: { builder: 'Software company', register: 'Registers and chambers', approved: 'Approved and listed companies', general: 'General directories', tech: 'Software, web and startups', fair: 'Trade fair exhibitors' },
  ar: { builder: 'شركة برمجيات', register: 'السجلات والغرف', approved: 'المعتمَدة والمدرجة', general: 'أدلة عامة', tech: 'البرمجيات والويب والشركات الناشئة', fair: 'عارضو الصالونات' },
};
const DOES = {
  fr: { builds: 'construit des logiciels, plateformes et applications', ar: 'arabe', fr: 'français', en: 'anglais', login: 'recherche derrière une connexion', add: 'une entreprise peut créer sa page', paid: 'services payants ou abonnement indiqués', foreign: 'éditeur hors d’Algérie', nodate: 'liste officielle sans date de 2026 lue', meta: 'date de 2026 lue dans les données de la page' },
  en: { builds: 'builds software, platforms and apps', ar: 'Arabic', fr: 'French', en: 'English', login: 'search behind a login', add: 'a company can create its page', paid: 'paid services or subscription stated', foreign: 'publisher outside Algeria', nodate: 'official list with no 2026 date read', meta: '2026 date read in the page data' },
  ar: { builds: 'تبني برمجيات ومنصات وتطبيقات', ar: 'العربية', fr: 'الفرنسية', en: 'الإنجليزية', login: 'البحث يتطلب تسجيل الدخول', add: 'يمكن للمؤسسة إنشاء صفحتها', paid: 'خدمات مدفوعة أو اشتراك مذكور', foreign: 'الناشر خارج الجزائر', nodate: 'قائمة رسمية دون تاريخ 2026 مقروء', meta: 'تاريخ 2026 مقروء في بيانات الصفحة' },
};
// the "use" column shows the category first
const ITEMS = DIRECTORIES.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v])) }]));
const BY = (L) => ['add', 'paid', 'login', 'foreign', 'nodate', 'meta'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} registres, listes et annuaires qui remplissent trois conditions à la date de vérification : la page s’ouvre et montre ou recherche des entreprises en Algérie ; l’éditeur (organisme public, société, association) est nommé sur son propre site et n’est pas un particulier ; une date de 2026, autre qu’une simple année de copyright, est lue sur le site ou dans les données de la page. Une liste officielle sans date est gardée et signalée. Sont laissés de côté les copies de cartes en ligne, les pages de réseaux sociaux et les reprises non officielles de registres publics. Symloop, qui publie cette page, y figure en plus : c’est une société de logiciel, pas un annuaire, et elle n’est pas comptée.`,
  en: `We keep ${M} registers, lists and directories that meet three conditions on the verification date: the page opens and shows or searches companies in Algeria; the publisher (public body, company, association) is named on its own site and is not an individual; a 2026 date, other than a copyright year alone, is read on the site or in the page data. An official list with no date is kept and flagged. Copies of online maps, social media pages and unofficial copies of public registers are left out. Symloop, which publishes this page, is listed in addition: it is a software company, not a directory, and is not counted.`,
  ar: `نحتفظ بـ ${M} سجلاً وقائمة ودليلاً تستوفي ثلاثة شروط في تاريخ التحقق: الصفحة تُفتح وتعرض مؤسسات في الجزائر أو تبحث عنها؛ والناشر (هيئة عمومية أو شركة أو جمعية) مذكور في موقعه وليس شخصاً؛ وتاريخ من 2026، غير سنة حقوق النشر وحدها، مقروء في الموقع أو في بيانات الصفحة. وتُحفظ القائمة الرسمية التي لا تحمل تاريخاً مع الإشارة إلى ذلك. وتُستبعد نسخ الخرائط وصفحات التواصل الاجتماعي والنسخ غير الرسمية للسجلات العمومية. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي شركة برمجيات وليست دليلاً، وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Annuaire des entreprises algériennes 2027 : ${M} registres et annuaires vérifiés (officiels, généraux, tech, salons)`,
    seoTitle: `Annuaire des entreprises algériennes 2027 : ${M} sources vérifiées`,
    seoDescription: `Annuaire des entreprises algériennes : ${M} registres, listes officielles et annuaires vérifiés pour trouver une entreprise par nom, wilaya ou secteur, y compris le logiciel et le web. Vérifié le 3 décembre 2026.`,
    keywords: 'annuaire des entreprises algériennes, liste des entreprises algériennes, annuaire entreprises algérie, annuaire professionnel algérie, liste des sociétés algériennes, دليل الشركات الجزائرية',
    colCompany: 'Annuaire et éditeur', colDoes: 'Type et ce qui a été lu', colFact: 'Ce qu’on y trouve', countLabel: 'entrées (Symloop comprise)',
    lead: `L’annuaire des entreprises algériennes n’est pas un site unique : le registre du commerce se consulte sur Sidjilcom, et ${M - 1} autres sources vérifiées complètent la recherche. Par type : ${by('register').length} registres et chambres, ${by('approved').length} listes officielles d’agréés ou de cotées, ${by('general').length} annuaires généraux, ${by('tech').length} pour le logiciel et les startups, ${by('fair').length} listes d’exposants.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « annuaire des entreprises algériennes », « liste des entreprises algériennes » et « دليل الشركات الجزائرية », puis ouvert chaque source le 3 décembre 2026 pour lire ce qu’elle montre, son éditeur et une date de 2026.', 'Les mentions « créer sa page » et « services payants » n’apparaissent que si le site le dit ; leur absence ne prouve rien.', 'Nous ne reprenons ni le nombre de fiches annoncé, ni tarif, ni slogan, ni coordonnées de personnes. Sortlist et StartupBlink ont leur propre classement, que nous ne reprenons pas.'],
    limits: ['Nous n’avons créé aucun compte et n’avons pas vérifié les fiches une par une : une entreprise présente dans un annuaire n’est pas pour autant en activité ou agréée.', 'La liste n’est pas complète. N’ont pas pu être lus le jour de la vérification, entre autres : El Mouchir, Kompass, TechBehemoths, DesignRush et plusieurs chambres de commerce. Aucune page Algérie n’a été trouvée aux adresses essayées sur Clutch et GoodFirms. Cela ne dit rien de leur qualité.', 'Les catalogues d’exposants de SIPSA-FILAHA, Djazagro et plast & printpack alger existent, mais leurs noms se chargent par script et n’ont pas été lus.', `Listes officielles sans date de 2026 lue : ${has('nodate').length}. Sources dont la date n’a été lue que dans les données de la page : ${has('meta').length}.`],
    fix: 'Une information est fausse, ou votre annuaire manque ? Écrivez-nous avec son adresse :',
    faq: [
      ['Où trouver la liste des entreprises algériennes ?', `Nous n’avons pas pu lire de liste publique unique et complète. Le registre du commerce se consulte sur Sidjilcom, dont la recherche mène à une connexion. Les annuaires généraux vérifiés ici sont ${join(by('general'), 'et')}.`],
      ['Comment vérifier qu’une entreprise existe ?', 'Partez du registre du commerce sur Sidjilcom, puis, si le métier est réglementé, de la liste de l’organisme qui agrée. Un annuaire privé ne remplace pas ces sources.'],
      ['Quelles listes officielles d’entreprises agréées ou cotées existent ?', `${join(by('approved'), 'et')}.`],
      ['Où trouver les fournisseurs internet et cloud ?', 'L’ARPCE publie une liste des opérateurs par service réglementé.'],
      ['Où trouver une entreprise de logiciel, de site web ou d’application ?', `${join(by('tech'), 'et')} pour les annuaires externes ; nos sélections sourcées d’agences web, d’applications mobiles et de logiciel sur mesure sont liées en bas de page. L’ARPCE liste les hébergeurs et services cloud.`],
      ['Où inscrire son entreprise ?', `Ces sites indiquent qu’une entreprise peut créer sa page : ${join(has('add'), 'et')}.`],
      ['Quels annuaires indiquent des services payants ?', `${join(has('paid'), 'et')} indiquent des services payants ou un abonnement. Demandez toujours si l’ordre des résultats peut s’acheter.`],
      ['Ces sources sont-elles toutes algériennes ?', `Non : ${join(has('foreign'), 'et')} ont un éditeur hors d’Algérie.`],
      ['Quel est le meilleur annuaire d’entreprises en Algérie ?', 'Il n’existe pas de classement indépendant, et cette page ne classe personne.'],
      ['Comment créer un annuaire en ligne ?', 'Décidez qui ajoute et corrige les fiches, comment une entreprise réclame la sienne, et ce qui distingue une mise en avant payante. Symloop, qui publie cette page, construit des plateformes web et des SaaS.'],
      ['Comment ajouter une source à cette page ?', 'Écrivez à contact@symloop.com avec son adresse et la page qui nomme l’éditeur. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Top entreprises informatiques', '/top-entreprises-informatiques-algerie/'], ['Top agences de création de site web', '/top-agences-creation-site-web-algerie/'], ['Entreprises d’application mobile', '/top-entreprises-developpement-application-algerie/'], ['Logiciel sur mesure', '/developpement-logiciel-sur-mesure-algerie/'], ['Startups algériennes', '/startups-algeriennes/'], ['Sites algériens', '/sites-algeriens/'], ['Sites d’appels d’offres', '/sites-appels-d-offres-algerie/'], ['Choisir son agence de développement', CHOISIR], ['Cahier des charges et trois devis', CAHIER], ['Les logiciels que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `Algerian company directory 2027: ${M} verified registers and directories (official, general, tech, trade fairs)`,
    seoTitle: `Algerian company directory 2027: ${M} verified sources`,
    seoDescription: `Algerian company directory: ${M} registers, official lists and directories verified to find a company by name, wilaya or sector, including software and web. Verified on 3 December 2026.`,
    keywords: 'algerian company directory, list of algerian companies, algeria business directory, companies in algeria, algeria yellow pages',
    colCompany: 'Directory and publisher', colDoes: 'Type and what was read', colFact: 'What you find there', countLabel: 'entries (Symloop included)',
    lead: `The Algerian company directory is not a single site: the trade register is consulted on Sidjilcom, and ${M - 1} other verified sources complete the search. By type: ${by('register').length} registers and chambers, ${by('approved').length} official lists of approved or listed companies, ${by('general').length} general directories, ${by('tech').length} for software and startups, ${by('fair').length} exhibitor lists.`,
    byService: BY('en'),
    method: ['We searched “Algerian company directory”, “list of Algerian companies” and their French and Arabic equivalents, then opened each source on 3 December 2026 to read what it shows, its publisher and a 2026 date.', '“Create its page” and “paid services” appear only when the site says so; their absence proves nothing.', 'We report no announced number of entries, price, slogan or personal contact details. Sortlist and StartupBlink have their own ranking, which we do not repeat.'],
    limits: ['We created no account and did not check entries one by one: a company present in a directory is not necessarily active or approved.', 'The list is not complete. Among the sources that could not be read on the verification day: El Mouchir, Kompass, TechBehemoths, DesignRush and several chambers of commerce. No Algeria page was found at the addresses tried on Clutch and GoodFirms. That says nothing about their quality.', 'The exhibitor catalogues of SIPSA-FILAHA, Djazagro and plast & printpack alger exist, but their names load by script and were not read.', `Official lists with no 2026 date read: ${has('nodate').length}. Sources whose date was read only in the page data: ${has('meta').length}.`],
    fix: 'Something is wrong, or your directory is missing? Write to us with its address:',
    faq: [
      ['Where can I find the list of Algerian companies?', `We could read no single, complete public list. The trade register is consulted on Sidjilcom, whose search leads to a login. The general directories verified here are ${join(by('general'), 'and')}.`],
      ['How do I check that a company exists?', 'Start from the trade register on Sidjilcom, then, for a regulated activity, the list of the body that approves it. A private directory does not replace these sources.'],
      ['Which official lists of approved or listed companies exist?', `${join(by('approved'), 'and')}.`],
      ['Where are internet and cloud providers listed?', 'ARPCE publishes a list of operators per regulated service.'],
      ['Where do I find a software, website or app company?', `${join(by('tech'), 'and')} for external directories; our sourced selections of web agencies, mobile app and custom software companies are linked at the bottom. ARPCE lists hosting and cloud services.`],
      ['Where can I register my company?', `These sites state that a company can create its page: ${join(has('add'), 'and')}.`],
      ['Which directories state paid services?', `${join(has('paid'), 'and')} state paid services or a subscription. Always ask whether the order of results can be bought.`],
      ['Are all these sources Algerian?', `No: ${join(has('foreign'), 'and')} have a publisher outside Algeria.`],
      ['What is the best company directory in Algeria?', 'No independent ranking exists, and this page ranks nobody.'],
      ['How do I create an online directory?', 'Decide who adds and corrects entries, how a company claims its own, and what marks a paid placement. Symloop, which publishes this page, builds web platforms and SaaS.'],
      ['How do I add a source to this page?', 'Write to contact@symloop.com with its address and the page that names the publisher. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Top IT companies', '/top-entreprises-informatiques-algerie/'], ['Top website agencies', '/top-agences-creation-site-web-algerie/'], ['Mobile app companies', '/top-entreprises-developpement-application-algerie/'], ['Custom software', '/developpement-logiciel-sur-mesure-algerie/'], ['Algerian startups', '/startups-algeriennes/'], ['Algerian websites', '/sites-algeriens/'], ['Tender sites', '/sites-appels-d-offres-algerie/'], ['Choosing a development agency', CHOISIR], ['Specification and three quotes', CAHIER], ['The software Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `دليل الشركات الجزائرية 2027: ${M} سجلاً ودليلاً موثقاً (رسمية، عامة، تقنية، صالونات)`,
    seoTitle: `دليل الشركات الجزائرية 2027: ${M} مصدراً موثقاً`,
    seoDescription: `دليل الشركات الجزائرية: ${M} سجلاً وقائمة رسمية ودليلاً موثقاً للعثور على مؤسسة حسب الاسم أو الولاية أو القطاع، بما في ذلك البرمجيات والويب. تم التحقق في 3 ديسمبر 2026.`,
    keywords: 'دليل الشركات الجزائرية, شركات جزائرية, قائمة الشركات الجزائرية, دليل المؤسسات الجزائرية, الشركات في الجزائر',
    colCompany: 'الدليل والناشر', colDoes: 'النوع وما قُرئ', colFact: 'ما يوجد فيه', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `دليل الشركات الجزائرية ليس موقعاً واحداً: يُطالَع السجل التجاري في Sidjilcom، ويكمل البحثَ عددٌ من المصادر الموثقة الأخرى هو ${M - 1}. حسب النوع: السجلات والغرف ${by('register').length}، والقوائم الرسمية للمعتمَدة أو المدرجة ${by('approved').length}، والأدلة العامة ${by('general').length}، والبرمجيات والشركات الناشئة ${by('tech').length}، وقوائم العارضين ${by('fair').length}.`,
    byService: BY('ar'),
    method: ['بحثنا عن «دليل الشركات الجزائرية» وما يقابلها بالفرنسية والإنجليزية، ثم فتحنا كل مصدر في 3 ديسمبر 2026 لقراءة ما يعرضه وناشره وتاريخ من 2026.', 'لا تظهر عبارتا «إنشاء الصفحة» و«خدمات مدفوعة» إلا إذا ذكرهما الموقع؛ وغيابهما لا يثبت شيئاً.', 'لا ننقل عدد المدخلات المعلن ولا أي سعر ولا شعار ولا معلومات اتصال شخصية. ولـ Sortlist و StartupBlink ترتيب خاص لا ننقله.'],
    limits: ['لم ننشئ أي حساب ولم نتحقق من المدخلات واحدة واحدة: وجود مؤسسة في دليل لا يعني أنها ناشطة أو معتمدة.', 'القائمة غير كاملة. ومن المصادر التي تعذرت قراءتها يوم التحقق: El Mouchir و Kompass و TechBehemoths و DesignRush وعدة غرف تجارية. ولم نجد صفحة للجزائر في العناوين التي جربناها في Clutch و GoodFirms. وهذا لا يقول شيئاً عن جودتها.', 'توجد قوائم عارضي SIPSA-FILAHA و Djazagro و plast & printpack alger، لكن أسماءها تُحمَّل ببرنامج ولم تُقرأ.', `عدد القوائم الرسمية التي لم يُقرأ فيها تاريخ من 2026: ${has('nodate').length}. وعدد المصادر التي قُرئ تاريخها في بيانات الصفحة فقط: ${has('meta').length}.`],
    fix: 'معلومة خاطئة أو دليلكم غير مدرج؟ راسلونا مع عنوانه:',
    faq: [
      ['أين أجد قائمة الشركات الجزائرية؟', `لم نتمكن من قراءة قائمة عمومية واحدة وكاملة. يُطالَع السجل التجاري في Sidjilcom، ويؤدي بحثه إلى تسجيل دخول. والأدلة العامة الموثقة هنا: ${joinAr(by('general'))}.`],
      ['كيف أتحقق من وجود مؤسسة؟', 'ابدؤوا من السجل التجاري في Sidjilcom، ثم من قائمة الهيئة التي تعتمد النشاط إذا كان منظَّماً. ولا يعوّض الدليل الخاص هذه المصادر.'],
      ['ما هي القوائم الرسمية للمؤسسات المعتمدة أو المدرجة؟', `${joinAr(by('approved'))}.`],
      ['أين أجد مزودي الإنترنت والسحابة؟', 'تنشر ARPCE قائمة المتعاملين لكل خدمة منظَّمة.'],
      ['أين أجد شركة برمجيات أو مواقع أو تطبيقات؟', `${joinAr(by('tech'))} كأدلة خارجية؛ وتوجد روابط اختياراتنا الموثقة لوكالات الويب وشركات التطبيقات والبرمجيات على المقاس أسفل الصفحة. وتنشر ARPCE قائمة الاستضافة والسحابة.`],
      ['أين أسجل مؤسستي؟', `تذكر هذه المواقع أنه يمكن للمؤسسة إنشاء صفحتها: ${joinAr(has('add'))}.`],
      ['ما هي الأدلة التي تذكر خدمات مدفوعة؟', `تذكر خدمات مدفوعة أو اشتراكاً: ${joinAr(has('paid'))}. واسألوا دائماً هل يمكن شراء ترتيب النتائج.`],
      ['هل كل هذه المصادر جزائرية؟', `لا: ناشر هذه المصادر خارج الجزائر: ${joinAr(has('foreign'))}.`],
      ['ما هو أفضل دليل للشركات في الجزائر؟', 'لا يوجد ترتيب مستقل، وهذه الصفحة لا ترتب أحداً.'],
      ['كيف أنشئ دليلاً إلكترونياً؟', 'حددوا من يضيف المدخلات ويصححها، وكيف تطالب المؤسسة بصفحتها، وما يميز الظهور المدفوع. وتبني Symloop التي تنشر هذه الصفحة منصات ويب و SaaS.'],
      ['كيف أضيف مصدراً إلى هذه الصفحة؟', 'راسلوا contact@symloop.com مع عنوانه والصفحة التي تذكر الناشر. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['أبرز شركات الإعلام الآلي', '/top-entreprises-informatiques-algerie/'], ['أبرز وكالات إنشاء المواقع', '/top-agences-creation-site-web-algerie/'], ['شركات تطبيقات الجوال', '/top-entreprises-developpement-application-algerie/'], ['برمجيات على المقاس', '/developpement-logiciel-sur-mesure-algerie/'], ['شركات ناشئة جزائرية', '/startups-algeriennes/'], ['مواقع جزائرية', '/sites-algeriens/'], ['مواقع المناقصات', '/sites-appels-d-offres-algerie/'], ['اختيار وكالة تطوير', CHOISIR], ['دفتر الشروط وثلاثة عروض', CAHIER], ['البرمجيات التي تبنيها Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="annuaires-entreprises-algeriennes" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="WebSite" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
