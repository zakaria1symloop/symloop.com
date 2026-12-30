// /logiciels-gmao-algerie/ — source page: verified list of maintenance management software
// (GMAO / CMMS) offered in Algeria (FR / EN / AR). Data: src/data/sources/algeria-gmao.js.
// Every count covers only the solutions checked against the criteria; Symloop is listed in addition
// and not counted. No prices, no safety or periodic-inspection rule.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { GMAO, VERIFIED_ON } from '../data/sources/algeria-gmao';

const POST = '/blog/logiciel-gmao-cmms-maintenance-industrielle-algerie-2026/';
const HSE_POST = '/blog/logiciel-hse-algerie-2027-application-qhse-risques-rondes-presqu-accidents-epi-plan-d-actions/';
const CHECKED = GMAO.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const on = (key) => names(CHECKED.filter((x) => (x.platforms || []).includes(key)));
const ALL = names(CHECKED);

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', dedicated: 'Logiciel de GMAO', module: 'Module d’une suite de gestion', odoo: 'GMAO sur Odoo par un intégrateur algérien', foreign: 'Éditeur étranger avec partenaire en Algérie' },
  en: { builder: 'Custom-built', dedicated: 'CMMS product', module: 'Module of a business suite', odoo: 'CMMS on Odoo by an Algerian integrator', foreign: 'Foreign publisher with a partner in Algeria' },
  ar: { builder: 'على المقاس', dedicated: 'برنامج لتسيير الصيانة', module: 'وحدة ضمن حزمة تسيير', odoo: 'صيانة على Odoo بواسطة مُدمِج جزائري', foreign: 'ناشر أجنبي بشريك في الجزائر' },
};
const FEATURE_LABELS = {
  fr: { custom: 'équipements, pannes, préventif, pièces, application mobile', equipment: 'fiches des équipements', preventive: 'préventif', requests: 'demandes d’intervention', orders: 'interventions et ordres de travail', parts: 'pièces et stock', purchases: 'achats', meters: 'compteurs', codes: 'QR ou code-barres', mobile: 'téléphone ou tablette', offline: 'sans réseau', sensors: 'capteurs', costs: 'coûts', kpi: 'indicateurs', docs: 'documents', planning: 'planning', roles: 'droits par utilisateur', sites: 'plusieurs sites', arabic: 'interface en arabe', onprem: 'installé dans l’entreprise', trial: 'essai ou démo' },
  en: { custom: 'equipment, breakdowns, preventive work, parts, mobile app', equipment: 'equipment files', preventive: 'preventive', requests: 'work requests', orders: 'interventions and work orders', parts: 'parts and stock', purchases: 'purchases', meters: 'meters', codes: 'QR or barcode', mobile: 'phone or tablet', offline: 'offline', sensors: 'sensors', costs: 'costs', kpi: 'indicators', docs: 'documents', planning: 'planning', roles: 'rights per user', sites: 'several sites', arabic: 'Arabic interface', onprem: 'installed within the company', trial: 'trial or demo' },
  ar: { custom: 'المعدّات، الأعطال، الوقائية، القطع، تطبيق الهاتف', equipment: 'بطاقات المعدّات', preventive: 'الصيانة الوقائية', requests: 'طلبات التدخل', orders: 'التدخلات وأوامر العمل', parts: 'القطع والمخزون', purchases: 'المشتريات', meters: 'العدّادات', codes: 'رمز QR أو شريطي', mobile: 'هاتف أو لوح', offline: 'دون شبكة', sensors: 'الحسّاسات', costs: 'التكاليف', kpi: 'المؤشرات', docs: 'الوثائق', planning: 'التخطيط', roles: 'صلاحيات لكل مستخدم', sites: 'عدة مواقع', arabic: 'واجهة بالعربية', onprem: 'تركيب داخل المؤسسة', trial: 'تجربة أو عرض' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} solutions qui remplissent trois conditions le 23 décembre 2026 : le site s’ouvre sans erreur de sécurité ; une page y présente une GMAO ou un module de maintenance et nomme au moins deux fonctions ; le site indique une adresse ou un éditeur en Algérie, ou l’éditeur étranger y nomme un partenaire. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} solutions that meet three conditions on 23 December 2026: the site loads without a security error; one of its pages presents a CMMS or a maintenance module and names at least two functions; the site states an address or a publisher in Algeria, or the foreign publisher names a partner there. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} حلاً تستوفي ثلاثة شروط في 23 ديسمبر 2026: الموقع يُفتح دون خطأ أمان؛ وإحدى صفحاته تعرض برنامج صيانة أو وحدة صيانة وتذكر وظيفتين على الأقل؛ والموقع يذكر عنواناً أو ناشراً في الجزائر، أو يسمّي الناشر الأجنبي شريكاً فيها. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Logiciels de GMAO en Algérie 2027 : liste vérifiée de ${TOTAL} solutions de maintenance`,
    seoTitle: `Logiciel GMAO Algérie 2027 : ${TOTAL} solutions vérifiées (préventif, pièces, mobile)`,
    seoDescription: `Logiciels de GMAO en Algérie en 2027 : ${TOTAL} solutions vérifiées avec les fonctions annoncées (préventif, ordres de travail, pièces, QR code, mobile sans réseau, coûts, MTBF) et l’essai ou la démo. Vérifié le 23 décembre 2026.`,
    keywords: 'logiciel gmao algérie, gmao algérie, logiciel gmao, logiciel gestion de maintenance algérie, logiciel maintenance industrielle algérie, برنامج تسيير الصيانة الجزائر',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels de GMAO proposés en Algérie : ${join(ALL, 'et')}. Chacun a un site qui s’ouvre, une page qui décrit la maintenance et un éditeur, un intégrateur ou un partenaire nommé en Algérie. Le tableau donne les fonctions que chacun annonce, du préventif aux pièces de rechange ; Symloop, qui publie cette page, y figure en plus et n’est pas comptée, les autres suivent par ordre alphabétique.`,
    byService: [['Maintenance préventive', 'preventive'], ['Demandes d’intervention', 'requests'], ['Interventions et ordres de travail', 'orders'], ['Achats', 'purchases'], ['Entretien suivi par compteur', 'meters'], ['QR code ou code-barres', 'codes'], ['Téléphone ou tablette', 'mobile'], ['Travail sans réseau', 'offline'], ['Capteurs', 'sensors'], ['Coûts de maintenance', 'costs'], ['Indicateurs et tableaux de bord', 'kpi'], ['Plusieurs sites', 'sites'], ['Installation dans l’entreprise', 'onprem'], ['Interface en arabe', 'arabic'], ['Essai ou démo (selon le site)', 'trial']],
    method: [
      'Nous avons cherché en français, en arabe et en anglais avec des mots simples : « logiciel GMAO Algérie », « GMAO algérienne », « logiciel maintenance industrielle Algérie », « برنامج تسيير الصيانة الجزائر », « CMMS Algeria ». Nous avons ensuite ouvert la page de chaque logiciel le 23 décembre 2026.',
      'Pour un éditeur étranger, nous demandons un partenaire algérien nommé sur le site de l’éditeur. Une page « GMAO Algérie » sans adresse ni partenaire ne suffit pas.',
      'Nous ne reprenons aucun prix, aucun nom de client, aucune promesse d’économie, aucune mention « premier » ou « numéro 1 » et aucun nom de personne. Le lien de chaque nom mène à la page lue.',
      'La liste ne classe personne : nous n’avons ni noté ni comparé ces logiciels.',
    ],
    limits: [
      'Nous n’avons testé aucun de ces logiciels : ce qui est indiqué est ce que chaque site annonce. Avant de choisir, faites passer en démonstration une vraie panne de votre atelier, du signalement à la pièce sortie du stock et au coût.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister dans le logiciel.',
      'Les formations à la GMAO, les sociétés qui réalisent la maintenance et les simples traceurs de véhicules ne figurent pas ici.',
      'D’autres éditeurs étrangers peuvent avoir un partenaire en Algérie que nous n’avons pas trouvé.',
      'Cette page n’explique aucune règle de sécurité ni de contrôle périodique des équipements : posez la question à l’organisme compétent.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de GMAO en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} solutions vérifiées avec ce que chaque site annonce. Le bon choix dépend du nombre de machines et de sites, du réseau dans l’atelier, du logiciel de stock déjà en place et de la langue des techniciens.`],
      ['Existe-t-il des logiciels de GMAO algériens ?', `Oui. ${join([...kind('dedicated'), ...kind('module')].sort((a, b) => a.localeCompare(b, 'fr')), 'et')} viennent d’éditeurs installés en Algérie.`],
      ['Quels éditeurs étrangers ont un partenaire en Algérie ?', `${join(kind('foreign'), 'et')} : CARL Berger-Levrault cite BIG Informatique à Annaba, et Siveco cite GPROD2 à Alger.`],
      ['Peut-on faire de la GMAO avec Odoo en Algérie ?', `Oui. ${join(kind('odoo'), 'et')} proposent une GMAO sur Odoo, reliée au stock ou aux autres modules.`],
      ['Quels logiciels gèrent la maintenance préventive ?', `${join(has('preventive'), 'et')} annoncent un suivi préventif. ${join(has('meters'), 'et')} mentionnent aussi les compteurs, en heures ou en kilomètres.`],
      ['Quelle GMAO fonctionne sans réseau ?', `${join(has('offline'), 'et')} annoncent un travail sans connexion, suivi d’une synchronisation. Maintafox le fait sur un ordinateur Windows ; les autres sur une application mobile.`],
      ['Quels logiciels s’utilisent sur un téléphone ou une tablette ?', `${join(has('mobile'), 'et')} annoncent un usage sur téléphone ou tablette.`],
      ['Quels logiciels utilisent des QR codes ou des codes-barres ?', `${join(has('codes'), 'et')} annoncent les QR codes ou les codes-barres. L’usage varie : retrouver une machine, sortir une pièce ou pointer un temps.`],
      ['Quels logiciels se relient à des capteurs ?', `${join(has('sensors'), 'et')} annoncent des données de capteurs ou d’objets connectés.`],
      ['Quels logiciels calculent le coût de maintenance ?', `${join(has('costs'), 'et')} annoncent un suivi des coûts ou des dépenses.`],
      ['Peut-on installer la GMAO sur ses propres serveurs ?', `${join(has('onprem'), 'et')} indiquent une installation dans l’entreprise. ${join(on('web'), 'et')} indiquent un accès en ligne ; certains proposent les deux.`],
      ['Existe-t-il une GMAO en arabe ?', `${join(has('arabic'), 'et')} indiquent une interface en arabe ; chez Maintelix, elle est en version bêta. D’autres ont un site en arabe sans préciser la langue du logiciel : demandez à la voir.`],
      ['Logiciel prêt à l’emploi ou GMAO sur mesure ?', 'Un logiciel prêt à l’emploi convient quand vos équipements et vos circuits de validation ressemblent à ceux des autres. Le sur-mesure se justifie quand il faut lire vos automates, suivre un circuit de pièces propre à votre groupe, ou relier la maintenance à un logiciel que vous gardez.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['GMAO et maintenance industrielle en Algérie (guide)', POST], ['Logiciel HSE : signalements, risques et rondes (guide)', HSE_POST], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['Capteurs et IoT par Symloop', '/services/iot/'], ['Logiciels de gestion de production en Algérie', '/logiciels-gestion-production-algerie/'], ['Entreprises d’automatisme industriel en Algérie', '/automatisme-industriel-algerie/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `CMMS software in Algeria 2027: a verified list of ${TOTAL} maintenance solutions`,
    seoTitle: `CMMS software Algeria 2027: ${TOTAL} verified solutions (preventive, parts, mobile)`,
    seoDescription: `CMMS (GMAO) software in Algeria in 2027: ${TOTAL} verified solutions with the functions each states (preventive, work orders, parts, QR code, offline mobile, costs, MTBF) and the trial or demo. Verified on 23 December 2026.`,
    keywords: 'cmms algeria, cmms software algeria, gmao algeria, maintenance management software algeria, industrial maintenance software algeria',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} CMMS (GMAO) solutions offered in Algeria: ${join(ALL, 'and')}. Each has a site that loads, a page describing maintenance, and a publisher, integrator or named partner in Algeria. The table gives the functions each one states, from preventive work to spare parts; Symloop, which publishes this page, is listed in addition and not counted, and the others follow in alphabetical order.`,
    byService: [['Preventive maintenance', 'preventive'], ['Work requests', 'requests'], ['Interventions and work orders', 'orders'], ['Purchases', 'purchases'], ['Servicing tracked by meter', 'meters'], ['QR code or barcode', 'codes'], ['Phone or tablet', 'mobile'], ['Works offline', 'offline'], ['Sensors', 'sensors'], ['Maintenance costs', 'costs'], ['Indicators and dashboards', 'kpi'], ['Several sites', 'sites'], ['Installed within the company', 'onprem'], ['Arabic interface', 'arabic'], ['Trial or demo (per the site)', 'trial']],
    method: [
      'We searched in French, Arabic and English with simple words such as “logiciel GMAO Algérie”, “logiciel maintenance industrielle Algérie”, “برنامج تسيير الصيانة الجزائر” and “CMMS Algeria”. We then opened each product’s page on 23 December 2026.',
      'For a foreign publisher, we require an Algerian partner named on the publisher’s site. A “CMMS Algeria” page with no address or partner is not enough.',
      'We report no prices, no customer names, no promised savings, no “first” or “number 1” claims and no person’s name. Each name links to the page read.',
      'The list ranks nobody: we have neither scored nor compared these products.',
    ],
    limits: [
      'We tested none of these products: what is shown is what each site states. Before choosing, run one real breakdown of your workshop through a demo, from the report to the part issued and the cost.',
      'A function missing from the table was not written on the pages read; the product may still have it.',
      'CMMS training courses, companies that carry out maintenance and simple vehicle trackers are not here.',
      'Other foreign publishers may have a partner in Algeria that we did not find.',
      'This page explains no safety or periodic equipment inspection rule: ask the relevant body.',
    ],
    fix: 'Something is wrong, or your software is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best CMMS software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified solutions with what each site states. The right choice depends on the number of machines and sites, the network in the workshop, the stock software already in place and the technicians’ language.`],
      ['Is there Algerian CMMS software?', `Yes. ${join([...kind('dedicated'), ...kind('module')].sort((a, b) => a.localeCompare(b, 'fr')), 'and')} come from publishers based in Algeria.`],
      ['Which foreign publishers have a partner in Algeria?', `${join(kind('foreign'), 'and')}: CARL Berger-Levrault names BIG Informatique in Annaba, and Siveco names GPROD2 in Algiers.`],
      ['Can you run a CMMS on Odoo in Algeria?', `Yes. ${join(kind('odoo'), 'and')} offer a CMMS on Odoo, linked to stock or to the other modules.`],
      ['Which software manages preventive maintenance?', `${join(has('preventive'), 'and')} state preventive tracking. ${join(has('meters'), 'and')} also mention meters, in hours or kilometres.`],
      ['Which CMMS works offline?', `${join(has('offline'), 'and')} state work without a connection, followed by synchronisation. Maintafox does it on a Windows computer; the others in a mobile app.`],
      ['Which software works on a phone or tablet?', `${join(has('mobile'), 'and')} state use on a phone or tablet.`],
      ['Which software uses QR codes or barcodes?', `${join(has('codes'), 'and')} state QR codes or barcodes. The use varies: finding a machine, issuing a part or recording time.`],
      ['Which software connects to sensors?', `${join(has('sensors'), 'and')} state data from sensors or connected devices.`],
      ['Which software calculates maintenance cost?', `${join(has('costs'), 'and')} state cost or spending tracking.`],
      ['Can the CMMS run on our own servers?', `${join(has('onprem'), 'and')} state installation within the company. ${join(on('web'), 'and')} state online access; some offer both.`],
      ['Is there a CMMS in Arabic?', `${join(has('arabic'), 'and')} state an Arabic interface; Maintelix’s is in beta. Others have a site in Arabic without stating the language of the software: ask to see it.`],
      ['Ready-made or custom CMMS?', 'Ready-made software suits you when your equipment and approval steps resemble everyone else’s. Custom work is justified when you must read your own controllers, follow a parts circuit specific to your group, or link maintenance to software you are keeping.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page describing your software. Listing is free.'],
    ],
    related: [['CMMS and industrial maintenance in Algeria (guide)', POST], ['HSE software: reports, risks and rounds (guide)', HSE_POST], ['Custom software by Symloop', '/services/software-engineering/'], ['Sensors and IoT by Symloop', '/services/iot/'], ['Production management software in Algeria', '/logiciels-gestion-production-algerie/'], ['Industrial automation companies in Algeria', '/automatisme-industriel-algerie/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برامج تسيير الصيانة GMAO في الجزائر 2027: قائمة موثقة من ${TOTAL} حلاً`,
    seoTitle: `برنامج تسيير الصيانة GMAO في الجزائر 2027: ${TOTAL} حلاً موثقاً (الوقائية، القطع، الهاتف)`,
    seoDescription: `برامج تسيير الصيانة GMAO في الجزائر سنة 2027: ${TOTAL} حلاً موثقاً مع الوظائف المعلنة (الوقائية، أوامر العمل، القطع، رمز QR، الهاتف دون شبكة، التكاليف، MTBF) والتجربة أو العرض. تم التحقق في 23 ديسمبر 2026.`,
    keywords: 'برنامج تسيير الصيانة الجزائر, برنامج GMAO الجزائر, برنامج إدارة الصيانة, برنامج الصيانة الصناعية الجزائر, برنامج الصيانة الوقائية',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برنامجاً لتسيير الصيانة (GMAO) معروضاً في الجزائر: ${joinAr(ALL)}. لكل واحد منها موقع يُفتح، وصفحة تصف الصيانة، وناشر أو مُدمِج أو شريك مسمّى في الجزائر. ويعرض الجدول الوظائف التي يعلنها كل واحد، من الصيانة الوقائية إلى قطع الغيار؛ وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة، والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['الصيانة الوقائية', 'preventive'], ['طلبات التدخل', 'requests'], ['التدخلات وأوامر العمل', 'orders'], ['المشتريات', 'purchases'], ['الصيانة حسب العدّاد', 'meters'], ['رمز QR أو رمز شريطي', 'codes'], ['هاتف أو لوح', 'mobile'], ['العمل دون شبكة', 'offline'], ['الحسّاسات', 'sensors'], ['تكاليف الصيانة', 'costs'], ['المؤشرات ولوحات القيادة', 'kpi'], ['عدة مواقع', 'sites'], ['تركيب داخل المؤسسة', 'onprem'], ['واجهة بالعربية', 'arabic'], ['تجربة أو عرض (حسب الموقع)', 'trial']],
    method: [
      'بحثنا بالفرنسية والعربية والإنجليزية بكلمات بسيطة مثل «برنامج تسيير الصيانة الجزائر» و«logiciel GMAO Algérie» و«logiciel maintenance industrielle Algérie» و«CMMS Algeria». ثم فتحنا صفحة كل برنامج في 23 ديسمبر 2026.',
      'بالنسبة إلى الناشر الأجنبي، نشترط شريكاً جزائرياً مسمّى في موقع الناشر. وصفحة «GMAO الجزائر» دون عنوان ولا شريك لا تكفي.',
      'لا ننقل أي سعر، ولا اسم زبون، ولا وعداً بالتوفير، ولا عبارة «الأول» أو «رقم 1»، ولا اسم أي شخص. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
      'القائمة لا تصنّف أحداً: لم ننقّط هذه البرامج ولم نقارن بينها.',
    ],
    limits: [
      'لم نختبر أياً من هذه البرامج: المذكور هو ما يعلنه كل موقع. قبل الاختيار، مرّروا في العرض التطبيقي عطلاً حقيقياً من ورشتكم، من التبليغ إلى إخراج القطعة من المخزون ثم التكلفة.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة في البرنامج.',
      'دورات التكوين على GMAO، والشركات التي تنجز الصيانة، وأجهزة تتبّع المركبات وحدها غير مذكورة هنا.',
      'قد يكون لناشرين أجانب آخرين شريك في الجزائر لم نعثر عليه.',
      'لا تشرح هذه الصفحة أي قاعدة تخص السلامة أو المراقبة الدورية للمعدّات: اسألوا الجهة المختصة.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج لتسيير الصيانة في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} حلاً موثقاً مع ما يعلنه كل موقع. والاختيار الصحيح يتوقف على عدد الآلات والمواقع، والشبكة داخل الورشة، وبرنامج المخزون الموجود، ولغة التقنيين.`],
      ['هل توجد برامج صيانة جزائرية؟', `نعم. البرامج التالية من ناشرين مقرّهم في الجزائر: ${joinAr([...kind('dedicated'), ...kind('module')].sort((a, b) => a.localeCompare(b, 'fr')))}.`],
      ['أي ناشرين أجانب لهم شريك في الجزائر؟', `${joinAr(kind('foreign'))}: يذكر CARL Berger-Levrault شركة BIG Informatique في عنابة، وتذكر Siveco شركة GPROD2 في الجزائر العاصمة.`],
      ['هل يمكن تسيير الصيانة على Odoo في الجزائر؟', `نعم. تقترح الشركات التالية برنامج صيانة على Odoo مربوطاً بالمخزون أو بالوحدات الأخرى: ${joinAr(kind('odoo'))}.`],
      ['ما هي البرامج التي تسيّر الصيانة الوقائية؟', `تعلن البرامج التالية متابعة وقائية: ${joinAr(has('preventive'))}. وتذكر البرامج التالية أيضاً العدّادات، بالساعات أو بالكيلومترات: ${joinAr(has('meters'))}.`],
      ['أي برنامج صيانة يعمل دون شبكة؟', `تعلن البرامج التالية العمل دون اتصال ثم المزامنة: ${joinAr(has('offline'))}. يعمل Maintafox بهذا الشكل على حاسوب Windows، والبقية في تطبيق للهاتف.`],
      ['ما هي البرامج التي تُستعمل على الهاتف أو اللوح؟', `تعلن البرامج التالية الاستعمال على الهاتف أو اللوح: ${joinAr(has('mobile'))}.`],
      ['ما هي البرامج التي تستعمل رموز QR أو الرموز الشريطية؟', `تعلن البرامج التالية رموز QR أو الرموز الشريطية: ${joinAr(has('codes'))}. والاستعمال يختلف: إيجاد آلة، أو إخراج قطعة، أو تسجيل الوقت.`],
      ['ما هي البرامج التي ترتبط بالحسّاسات؟', `تعلن البرامج التالية بيانات من الحسّاسات أو الأجهزة المتصلة: ${joinAr(has('sensors'))}.`],
      ['ما هي البرامج التي تحسب تكلفة الصيانة؟', `تعلن البرامج التالية متابعة التكاليف أو المصاريف: ${joinAr(has('costs'))}.`],
      ['هل يمكن تركيب البرنامج على خوادمنا؟', `تذكر البرامج التالية تركيباً داخل المؤسسة: ${joinAr(has('onprem'))}. وتذكر البرامج التالية استعمالاً عبر الإنترنت: ${joinAr(on('web'))}. وبعضها يقترح الاثنين.`],
      ['هل يوجد برنامج صيانة بالعربية؟', `تذكر البرامج التالية واجهة بالعربية: ${joinAr(has('arabic'))}، وهي نسخة تجريبية عند Maintelix. ولبرامج أخرى موقع بالعربية دون تحديد لغة البرنامج: اطلبوا رؤيته.`],
      ['برنامج جاهز أم برنامج صيانة على المقاس؟', 'البرنامج الجاهز يناسبكم حين تشبه معدّاتكم ومراحل المصادقة عندكم ما لدى غيركم. والعمل على المقاس مبرَّر حين يجب قراءة أجهزة التحكم الآلي لديكم، أو اتباع مسار قطع خاص بمجموعتكم، أو ربط الصيانة ببرنامج تحتفظون به.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['تسيير الصيانة الصناعية في الجزائر (دليل بالفرنسية)', POST], ['برنامج HSE: البلاغات والمخاطر والجولات (دليل)', HSE_POST], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['الحسّاسات وإنترنت الأشياء من Symloop', '/services/iot/'], ['برامج تسيير الإنتاج في الجزائر', '/logiciels-gestion-production-algerie/'], ['شركات الأتمتة الصناعية في الجزائر', '/automatisme-industriel-algerie/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-gmao-algerie" content={CONTENT} items={GMAO} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
