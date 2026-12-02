// /sites-algeriens/ — source page: websites serving Algeria, by use, each with a named publisher and a
// 2026 date (state online services without a date are flagged). Symloop listed in addition (builds platforms).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { SITES, VERIFIED_ON } from '../data/sources/algerian-websites';

const CHECKED = SITES.filter((x) => !x.self);
const M = CHECKED.length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const by = (k) => CHECKED.filter((x) => x.focus === k).map((x) => x.name);
const has = (k) => CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name);
const names = (k, and) => join(by(k), and);
const does = (k, and) => join(has(k), and);
const n = (k) => has(k).length;
const IA = '/blog/creer-un-site-internet-avec-ia-algerie-2027-outil-gratuit-ou-agence-ce-que-vous-obtenez/';
const CAHIER = '/blog/cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis/';
const TOP = '/top-agences-creation-site-web-algerie/';

const KIND = {
  fr: { builder: 'Construit des sites et plateformes', docs: 'Documents et services publics', bills: 'Eau, téléphone, internet', business: 'Entreprise et investissement', data: 'Textes, chiffres et marchés', study: 'Études', shop: 'Achats', cars: 'Voiture et route', jobs: 'Emploi', travel: 'Voyage et réservation', housing: 'Logement', health: 'Santé', media: 'Presse, radio, télévision' },
  en: { builder: 'Builds websites and platforms', docs: 'Documents and public services', bills: 'Water, phone, internet', business: 'Business and investment', data: 'Texts, figures and markets', study: 'Study', shop: 'Shopping', cars: 'Car and road', jobs: 'Jobs', travel: 'Travel and booking', housing: 'Housing', health: 'Health', media: 'Press, radio, TV' },
  ar: { builder: 'تبني مواقع ومنصات', docs: 'الوثائق والخدمات العمومية', bills: 'الماء والهاتف والإنترنت', business: 'المؤسسة والاستثمار', data: 'النصوص والأرقام والأسواق', study: 'الدراسة', shop: 'التسوق', cars: 'السيارة والطريق', jobs: 'العمل', travel: 'السفر والحجز', housing: 'السكن', health: 'الصحة', media: 'الصحافة والإذاعة والتلفزيون' },
};
const DOES = {
  fr: { builds: 'construit des sites, plateformes web et SaaS', ar: 'arabe', fr: 'français', en: 'anglais', cib: 'paiement CIB ou Edahabia indiqué', nodate: 'service en ligne sans date de 2026 lue', meta: 'date de 2026 lue dans les données de la page', script: 'contenu chargé par script : usage lu sur le site de la DGI' },
  en: { builds: 'builds websites, web platforms and SaaS', ar: 'Arabic', fr: 'French', en: 'English', cib: 'CIB or Edahabia payment stated', nodate: 'online service with no 2026 date read', meta: '2026 date read in the page data', script: 'content loaded by script: use read on the DGI site' },
  ar: { builds: 'تبني مواقع ومنصات ويب و SaaS', ar: 'العربية', fr: 'الفرنسية', en: 'الإنجليزية', cib: 'الدفع بـ CIB أو الذهبية مذكور', nodate: 'خدمة إلكترونية دون تاريخ 2026 مقروء', meta: 'تاريخ 2026 مقروء في بيانات الصفحة', script: 'محتوى يُحمَّل ببرنامج: الاستعمال مقروء في موقع المديرية العامة للضرائب' },
};
// the "use" column shows the category first
const ITEMS = SITES.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v])) }]));
const BY = (L) => ['cib', 'nodate', 'meta'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} sites qui remplissent trois conditions à la date de vérification : le site s’ouvre et dit à quoi il sert ; l’éditeur (organisme public, société, université, média) est nommé sur le site, dans ses mentions, ou par l’administration qui y renvoie, et n’est pas un particulier ; une date de 2026 est lue sur le site ou dans les données de la page. Les services en ligne d’organismes et d’entreprises publics qui n’affichent aucune date sont gardés et signalés. Sont laissés de côté les sites pour gagner de l’argent, de paris, de rencontre ou de contenus piratés, et ceux qui imitent un service public. Symloop, qui publie la liste, y figure en plus : elle construit des sites et n’est pas comptée.`,
  en: `We keep ${M} websites that meet three conditions on the verification date: the site opens and says what it is for; the publisher (public body, company, university, media) is named on the site, in its legal page, or by the administration that links to it, and is not an individual; a 2026 date is read on the site or in the page data. Online services of public bodies and public companies that show no date are kept and flagged. Money-earning, betting, dating and pirated-content sites are left out, as are sites that imitate a public service. Symloop, which publishes the list, is listed in addition: it builds websites and is not counted.`,
  ar: `نحتفظ بـ ${M} موقعاً تستوفي ثلاثة شروط في تاريخ التحقق: الموقع يُفتح ويذكر الغرض منه؛ والناشر (هيئة عمومية أو شركة أو جامعة أو وسيلة إعلام) مذكور في الموقع أو في بياناته القانونية أو لدى الإدارة التي تحيل إليه، وليس شخصاً؛ وتاريخ من 2026 مقروء في الموقع أو في بيانات الصفحة. وتُحفظ الخدمات الإلكترونية للهيئات والمؤسسات العمومية التي لا تعرض أي تاريخ مع الإشارة إلى ذلك. وتُستبعد مواقع ربح المال والمراهنات والتعارف والمحتوى المقرصن، والمواقع التي تقلّد خدمة عمومية. وتُذكر Symloop التي تنشر القائمة إضافةً إليها: فهي تبني المواقع وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Sites algériens 2027 : ${M} sites vérifiés par usage (documents, études, emploi, achats, voyage, santé)`,
    seoTitle: `Sites algériens 2027 : ${M} sites vérifiés par usage`,
    seoDescription: `Sites algériens : ${M} sites web vérifiés par usage (documents en ligne, sécurité sociale, entreprise, études, emploi, achats, voyage, santé, presse), avec éditeur et lien. Vérifié le 2 décembre 2026.`,
    keywords: 'sites algériens, site algérien, sites web algériens, sites officiels algérie, services publics en ligne algérie, مواقع جزائرية',
    colCompany: 'Site et éditeur', colDoes: 'Usage et ce qui a été lu', colFact: 'Ce qu’on y fait, selon le site', countLabel: 'entrées (Symloop comprise)',
    lead: `Les sites algériens de cette page sont ${M} sites web ouverts et vérifiés le 2 décembre 2026, classés par usage : ${by('docs').length} pour les documents et services publics, ${by('business').length} pour l’entreprise, ${by('study').length} pour les études, ${by('jobs').length} pour l’emploi, ${by('travel').length} pour le voyage, ${by('health').length} pour la santé. Chaque nom mène au site lui-même, avec l’éditeur nommé.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « site algérien », « مواقع جزائرية » et « algerian websites » par usage, puis ouvert chaque site le 2 décembre 2026 pour lire son usage, son éditeur et une date de 2026.', 'Les langues indiquées sont celles que nous avons vues ; un site peut en proposer d’autres. Une année de copyright seule n’a pas suffi pour un site privé.', 'Nous ne reprenons ni nombre de visiteurs, ni prix, ni slogan, ni coordonnées de personnes, et nous n’expliquons pas les pièces à fournir : l’organisme le fait sur son site.'],
    limits: ['Nous n’avons créé aucun compte et rempli aucun formulaire : ce qui est indiqué est ce que les sites annoncent.', 'La liste n’est pas complète. N’ont pas pu être lus le jour de la vérification, entre autres : Ouedkniss, le site principal d’Algérie Poste, celui de la douane (en maintenance) et Jumia. Les sites de la SNTF et de SOGRAL s’ouvraient sans date de 2026. Cela ne dit rien de leur qualité.', `${n('nodate')} services en ligne d’organismes ou d’entreprises publics n’affichaient pas de date de 2026 ; ils sont signalés. La catégorie des achats est courte : pour les places de marché et les annonces, voyez nos listes dédiées.`, 'Un site peut fermer ou changer d’adresse. Vérifiez toujours l’adresse affichée avant de saisir des informations personnelles.'],
    fix: 'Une information est fausse, ou votre site manque ? Écrivez-nous avec son adresse :',
    faq: [
      ['Quel site pour les services publics en Algérie ?', 'Le portail national des services numériques (dzds.dz), du Haut-Commissariat à la Numérisation, donne accès à des services en ligne de plusieurs organismes.'],
      ['Quel site algérien pour l’acte de naissance ?', 'Pour l’acte 12S, le site du ministère de l’Intérieur demande12s.interieur.gov.dz permet la demande et le suivi. Les conditions sont sur le site.'],
      ['Quel site pour la CNAS ou la retraite ?', 'El Hanaa pour l’assuré CNAS, Télédéclaration CNAS pour l’employeur, et le site de la CNR pour le retraité.'],
      ['Quels sites algériens pour étudier ?', `${names('study', 'et')}.`],
      ['Quels sites d’emploi en Algérie ?', `${names('jobs', 'et')}. Pour les postes informatiques, voyez notre liste du recrutement informatique.`],
      ['Quels sites pour la vignette ou les timbres ?', 'Qassimatouka pour la vignette automobile et Tabioucom pour les timbres fiscaux, tous deux liés depuis le site de la Direction générale des Impôts.'],
      ['Quels sites indiquent le paiement CIB ou Edahabia ?', `${does('cib', 'et')} l’indiquent.`],
      ['Quels sites pour créer ou gérer une entreprise ?', `${names('business', 'et')}.`],
      ['Quels sites pour voyager ?', `${names('travel', 'et')}. Pour l’autocar et les rendez-vous, voyez notre liste de la réservation en ligne.`],
      ['Quel est le meilleur site algérien ?', 'Il n’existe pas de classement indépendant, et cette page ne classe personne.'],
      ['Comment créer un site en Algérie ?', 'Écrivez d’abord ce que le visiteur doit pouvoir faire, les pages, les langues et qui tient le contenu à jour. Le domaine, l’hébergement et le code doivent être à votre nom. Symloop, qui publie cette page, construit des plateformes web et des SaaS.'],
      ['Comment ajouter mon site ?', 'Écrivez à contact@symloop.com avec son adresse et la page qui nomme l’éditeur. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Applications algériennes', '/applications-algeriennes/'], ['Sites de vente en ligne', '/sites-vente-en-ligne-algerie/'], ['Sites immobiliers', '/sites-immobiliers-algerie/'], ['Réservation en ligne', '/sites-reservation-en-ligne-algerie/'], ['Sites d’appels d’offres', '/sites-appels-d-offres-algerie/'], ['Cours en ligne', '/cours-en-ligne-algerie/'], ['Recrutement informatique', '/recrutement-informatique-algerie/'], ['Top agences de création de site web', TOP], ['Cahier des charges d’un site web', CAHIER], ['Créer un site avec l’IA', IA], ['Les plateformes que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `Algerian websites 2027: ${M} verified sites by use (documents, study, jobs, shopping, travel, health)`,
    seoTitle: `Algerian websites 2027: ${M} verified sites by use`,
    seoDescription: `Algerian websites: ${M} sites verified by use (online documents, social security, business, study, jobs, shopping, travel, health, press), with publisher and link. Verified on 2 December 2026.`,
    keywords: 'algerian websites, algeria websites, official websites algeria, online public services algeria, algerian sites',
    colCompany: 'Site and publisher', colDoes: 'Use and what was read', colFact: 'What you do there, per the site', countLabel: 'entries (Symloop included)',
    lead: `The Algerian websites on this page are ${M} sites opened and verified on 2 December 2026, grouped by use: ${by('docs').length} for documents and public services, ${by('business').length} for business, ${by('study').length} for study, ${by('jobs').length} for jobs, ${by('travel').length} for travel, ${by('health').length} for health. Each name links to the site itself, with its publisher named.`,
    byService: BY('en'),
    method: ['We searched “Algerian websites” and its French and Arabic equivalents by use, then opened each site on 2 December 2026 to read its use, its publisher and a 2026 date.', 'The languages shown are those we saw; a site may offer others. A copyright year alone was not enough for a private site.', 'We report no visitor counts, prices, slogans or personal contact details, and we do not explain which papers to provide: the body does so on its own site.'],
    limits: ['We created no account and filled in no form: what is stated is what the sites announce.', 'The list is not complete. Among the sites that could not be read on the verification day: Ouedkniss, the main Algérie Poste site, the customs site (under maintenance) and Jumia. The SNTF and SOGRAL sites opened without a 2026 date. That says nothing about their quality.', `${n('nodate')} online services of public bodies or companies showed no 2026 date; they are flagged. The shopping category is short: for marketplaces and classifieds, see our dedicated lists.`, 'A site can close or change address. Always check the address shown before entering personal information.'],
    fix: 'Something is wrong, or your site is missing? Write to us with its address:',
    faq: [
      ['Which website gives access to public services in Algeria?', 'The national portal of digital services (dzds.dz), from the High Commission for Digitalisation, gives access to online services of several bodies.'],
      ['Which Algerian website is for the birth certificate?', 'For the 12S certificate, the Ministry of the Interior’s site demande12s.interieur.gov.dz allows the request and its follow-up. The conditions are on the site.'],
      ['Which website is for CNAS or retirement?', 'El Hanaa for people insured with CNAS, Télédéclaration CNAS for employers, and the CNR site for pensioners.'],
      ['Which Algerian websites are for studying?', `${names('study', 'and')}.`],
      ['Which job websites are there in Algeria?', `${names('jobs', 'and')}. For IT positions, see our IT recruitment list.`],
      ['Which websites are for the car sticker or tax stamps?', 'Qassimatouka for the car tax sticker and Tabioucom for tax stamps, both linked from the site of the tax administration (DGI).'],
      ['Which websites state CIB or Edahabia payment?', `${does('cib', 'and')} state it.`],
      ['Which websites help create or run a company?', `${names('business', 'and')}.`],
      ['Which websites are for travel?', `${names('travel', 'and')}. For coaches and appointments, see our online booking list.`],
      ['What is the best Algerian website?', 'No independent ranking exists, and this page ranks nobody.'],
      ['How do I create a website in Algeria?', 'First write what the visitor must be able to do, the pages, the languages and who keeps the content up to date. The domain, the hosting and the code should be in your name. Symloop, which publishes this page, builds web platforms and SaaS.'],
      ['How do I add my site?', 'Write to contact@symloop.com with its address and the page that names the publisher. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Algerian apps', '/applications-algeriennes/'], ['Online shopping sites', '/sites-vente-en-ligne-algerie/'], ['Property sites', '/sites-immobiliers-algerie/'], ['Online booking', '/sites-reservation-en-ligne-algerie/'], ['Tender sites', '/sites-appels-d-offres-algerie/'], ['Online courses', '/cours-en-ligne-algerie/'], ['IT recruitment', '/recrutement-informatique-algerie/'], ['Top website agencies', TOP], ['Website specification', CAHIER], ['Building a website with AI', IA], ['The platforms Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `مواقع جزائرية 2027: ${M} موقعاً موثقاً حسب الاستعمال (وثائق، دراسة، عمل، تسوق، سفر، صحة)`,
    seoTitle: `مواقع جزائرية 2027: ${M} موقعاً موثقاً حسب الاستعمال`,
    seoDescription: `مواقع جزائرية: ${M} موقعاً موثقاً حسب الاستعمال (وثائق عبر الإنترنت، ضمان اجتماعي، مؤسسات، دراسة، عمل، تسوق، سفر، صحة، صحافة) مع الناشر والرابط. تم التحقق في 2 ديسمبر 2026.`,
    keywords: 'مواقع جزائرية, موقع جزائري, مواقع جزائرية مفيدة, مواقع جزائرية للدراسة, مواقع جزائرية للتسوق, مواقع رسمية الجزائر',
    colCompany: 'الموقع والناشر', colDoes: 'الاستعمال وما قُرئ', colFact: 'ما يُفعل فيه حسب الموقع', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `مواقع جزائرية في هذه الصفحة هي ${M} موقعاً فُتحت وتم التحقق منها في 2 ديسمبر 2026 ورُتبت حسب الاستعمال: ${by('docs').length} للوثائق والخدمات العمومية، ${by('business').length} للمؤسسات، ${by('study').length} للدراسة، ${by('jobs').length} للعمل، ${by('travel').length} للسفر، ${by('health').length} للصحة. ويؤدي كل اسم إلى الموقع نفسه مع ذكر ناشره.`,
    byService: BY('ar'),
    method: ['بحثنا عن «مواقع جزائرية» وما يقابلها بالفرنسية والإنجليزية حسب الاستعمال، ثم فتحنا كل موقع في 2 ديسمبر 2026 لقراءة استعماله وناشره وتاريخ من 2026.', 'اللغات المذكورة هي التي رأيناها؛ وقد يعرض الموقع لغات أخرى. وسنة حقوق النشر وحدها لم تكفِ لموقع خاص.', 'لا ننقل أي عدد زوار ولا سعر ولا شعار ولا معلومات اتصال شخصية، ولا نشرح الوثائق المطلوبة: فالهيئة تفعل ذلك في موقعها.'],
    limits: ['لم ننشئ أي حساب ولم نملأ أي استمارة: المذكور هو ما تعلنه المواقع.', 'القائمة غير كاملة. ومن المواقع التي تعذرت قراءتها يوم التحقق: واد كنيس، والموقع الرئيسي لبريد الجزائر، وموقع الجمارك (قيد الصيانة) وجوميا. وفُتح موقعا SNTF و SOGRAL دون تاريخ من 2026. وهذا لا يقول شيئاً عن جودتها.', `عدد الخدمات الإلكترونية للهيئات أو المؤسسات العمومية التي لم تعرض تاريخاً من 2026: ${n('nodate')}، وهي مشار إليها. وفئة التسوق قصيرة: للأسواق الإلكترونية والإعلانات راجعوا قوائمنا المخصصة.`, 'قد يُغلق موقع أو يغيّر عنوانه. تحققوا دائماً من العنوان الظاهر قبل إدخال معلومات شخصية.'],
    fix: 'معلومة خاطئة أو موقعكم غير مدرج؟ راسلونا مع عنوانه:',
    faq: [
      ['ما هو موقع الخدمات العمومية في الجزائر؟', 'تتيح البوابة الوطنية للخدمات الرقمية (dzds.dz) التابعة للمحافظة السامية للرقمنة الوصول إلى خدمات إلكترونية لعدة هيئات.'],
      ['ما هو الموقع الجزائري لشهادة الميلاد؟', 'بالنسبة لشهادة 12خ، يتيح موقع وزارة الداخلية demande12s.interieur.gov.dz الطلب والمتابعة. والشروط مذكورة في الموقع.'],
      ['ما هو موقع CNAS أو التقاعد؟', 'El Hanaa للمؤمَّن له لدى CNAS، و Télédéclaration CNAS للمستخدِم، وموقع CNR للمتقاعد.'],
      ['ما هي المواقع الجزائرية للدراسة؟', `${joinAr(by('study'))}.`],
      ['ما هي مواقع العمل في الجزائر؟', `${joinAr(by('jobs'))}. وللوظائف في الإعلام الآلي راجعوا قائمتنا للتوظيف في المعلوماتية.`],
      ['ما هو موقع قسيمة السيارات أو الطوابع؟', 'Qassimatouka لقسيمة السيارات و Tabioucom للطوابع الجبائية، وكلاهما مرتبط من موقع المديرية العامة للضرائب.'],
      ['ما هي المواقع التي تذكر الدفع بـ CIB أو الذهبية؟', `تذكره: ${joinAr(has('cib'))}.`],
      ['ما هي المواقع لإنشاء مؤسسة أو تسييرها؟', `${joinAr(by('business'))}.`],
      ['ما هي مواقع السفر؟', `${joinAr(by('travel'))}. وللحافلات والمواعيد راجعوا قائمتنا للحجز عبر الإنترنت.`],
      ['ما هو أفضل موقع جزائري؟', 'لا يوجد ترتيب مستقل، وهذه الصفحة لا ترتب أحداً.'],
      ['كيف أنشئ موقعاً في الجزائر؟', 'اكتبوا أولاً ما يجب أن يستطيع الزائر فعله والصفحات واللغات ومن يحدّث المحتوى. ويجب أن يكون اسم النطاق والاستضافة والشيفرة باسمكم. وتبني Symloop التي تنشر هذه الصفحة منصات ويب و SaaS.'],
      ['كيف أضيف موقعي؟', 'راسلوا contact@symloop.com مع عنوانه والصفحة التي تذكر الناشر. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تطبيقات جزائرية', '/applications-algeriennes/'], ['مواقع البيع عبر الإنترنت', '/sites-vente-en-ligne-algerie/'], ['مواقع العقار', '/sites-immobiliers-algerie/'], ['الحجز عبر الإنترنت', '/sites-reservation-en-ligne-algerie/'], ['مواقع المناقصات', '/sites-appels-d-offres-algerie/'], ['الدروس عبر الإنترنت', '/cours-en-ligne-algerie/'], ['التوظيف في المعلوماتية', '/recrutement-informatique-algerie/'], ['أبرز وكالات إنشاء المواقع', TOP], ['دفتر شروط موقع ويب', CAHIER], ['إنشاء موقع بالذكاء الاصطناعي', IA], ['المنصات التي تبنيها Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="sites-algeriens" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="WebSite" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
