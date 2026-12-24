// /logiciels-ged-algerie/ — source page: verified list of document management (GED) and electronic
// archiving solutions offered in Algeria (FR / EN / AR). Data: src/data/sources/algeria-document-management.js.
// Every count covers only the solutions checked against the criteria; Symloop is listed in addition
// and not counted. No prices, no legal rule.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { DOCUMENT_MANAGEMENT, VERIFIED_ON } from '../data/sources/algeria-document-management';

const ARCHIVE = '/blog/comment-archiver-des-documents-en-entreprise-en-algerie-2027-papier-et-numerique-plan-de-classement-nom-des-fichiers-numerisation-recherche/';
const MAIL = '/blog/logiciel-gestion-de-courrier-bureau-d-ordre-algerie-2027-courrier-arrivee-depart-enregistrement-numerisation-affectation-delai-de-reponse/';
const GED = '/blog/logiciel-ged-dematerialisation-documents-algerie-2026/';
const TENDER = '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/';
const CHECKED = DOCUMENT_MANAGEMENT.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const ALL = names(CHECKED);

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', product: 'Logiciel vendu par son éditeur', integrator: 'Logiciel d’un autre éditeur, présenté par une société algérienne', service: 'Service d’archivage avec outils numériques', paper: 'Suivi de dossiers papier' },
  en: { builder: 'Custom-built', product: 'Software sold by its publisher', integrator: 'Another publisher’s software, presented by an Algerian company', service: 'Archiving service with digital tools', paper: 'Paper file tracking' },
  ar: { builder: 'على المقاس', product: 'برنامج يبيعه ناشره', integrator: 'برنامج لناشر آخر تعرضه شركة جزائرية', service: 'خدمة أرشفة مع أدوات رقمية', paper: 'متابعة الملفات الورقية' },
};
const FEATURE_LABELS = {
  fr: { custom: 'dossiers, courrier, validations, recherche dans vos documents', scan: 'numérisation', ocr: 'lecture du texte des scans (OCR)', ocrar: 'OCR en arabe', fulltext: 'recherche dans le texte', classify: 'classement et fiches', versions: 'versions', workflow: 'circuits de validation', rights: 'droits d’accès', audit: 'journal des actions', mail: 'courrier', sign: 'signature électronique', retention: 'archivage et conservation', paper: 'suivi du papier', mobile: 'accès par téléphone', arabic: 'interface en arabe', onprem: 'sur le serveur du client', cloud: 'en ligne', api: 'liaison avec d’autres logiciels' },
  en: { custom: 'files, mail, approvals, search in your documents', scan: 'scanning', ocr: 'text read from scans (OCR)', ocrar: 'Arabic OCR', fulltext: 'search inside the text', classify: 'filing and records', versions: 'versions', workflow: 'approval workflows', rights: 'access rights', audit: 'log of actions', mail: 'mail', sign: 'electronic signature', retention: 'archiving and retention', paper: 'paper tracking', mobile: 'phone access', arabic: 'Arabic interface', onprem: 'on the client’s server', cloud: 'online', api: 'connection to other software' },
  ar: { custom: 'الملفات، البريد، الموافقات، البحث في وثائقكم', scan: 'الرقمنة', ocr: 'قراءة نص الوثائق الممسوحة (OCR)', ocrar: 'قراءة العربية آلياً', fulltext: 'البحث داخل النص', classify: 'الترتيب والبطاقات', versions: 'النسخ', workflow: 'مسارات الموافقة', rights: 'صلاحيات الدخول', audit: 'سجل العمليات', mail: 'البريد', sign: 'التوقيع الإلكتروني', retention: 'الأرشفة والحفظ', paper: 'متابعة الورق', mobile: 'الدخول بالهاتف', arabic: 'واجهة بالعربية', onprem: 'على خادم الزبون', cloud: 'عبر الإنترنت', api: 'الربط ببرامج أخرى' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} solutions qui remplissent trois conditions le 24 décembre 2026 : le site s’ouvre ; une page visible y présente une GED ou un outil d’archivage et nomme au moins deux fonctions ; la société affiche un lien avec l’Algérie, soit une adresse, soit une présentation comme éditeur algérien. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} solutions that meet three conditions on 24 December 2026: the site loads; a visible page presents document management or archiving software and names at least two functions; the company states a link to Algeria, either an address or a presentation as an Algerian publisher. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} حلاً تستوفي ثلاثة شروط في 24 ديسمبر 2026: الموقع يُفتح؛ وصفحة ظاهرة تعرض برنامج تسيير وثائق أو أداة أرشفة وتذكر وظيفتين على الأقل؛ والشركة تذكر صلة بالجزائر: عنواناً، أو تقديماً لنفسها كناشر جزائري. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Logiciels GED en Algérie 2027 : liste vérifiée de ${TOTAL} solutions de gestion documentaire et d’archivage`,
    seoTitle: `Logiciel GED Algérie 2027 : ${TOTAL} solutions vérifiées (archivage, OCR arabe, courrier)`,
    seoDescription: `Logiciels de GED et d’archivage électronique en Algérie en 2027 : ${TOTAL} solutions vérifiées avec les fonctions annoncées (numérisation, OCR arabe, circuits de validation, courrier, signature, serveur ou en ligne). Vérifié le 24 décembre 2026.`,
    keywords: 'logiciel ged algérie, logiciel gestion documentaire algérie, gestion électronique des documents algérie, logiciel archivage électronique algérie, numérisation archives algérie, برنامج الأرشفة الإلكترونية الجزائر',
    colCompany: 'Solution', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} solutions de GED (gestion électronique des documents) et d’archivage proposées en Algérie : ${join(ALL, 'et')}. Chacune a un site qui s’ouvre, une page qui nomme ses fonctions et un lien affiché avec le pays. Le tableau dit ce que chacune annonce, de la numérisation à la durée de conservation ; Symloop, qui publie cette page, y figure en plus et n’est pas comptée, les autres suivent par ordre alphabétique.`,
    byService: [['Lecture du texte des scans (OCR)', 'ocr'], ['OCR en arabe', 'ocrar'], ['Recherche dans le texte', 'fulltext'], ['Versions', 'versions'], ['Circuits de validation', 'workflow'], ['Journal des actions', 'audit'], ['Courrier', 'mail'], ['Signature électronique', 'sign'], ['Archivage et conservation', 'retention'], ['Suivi du papier', 'paper'], ['Interface en arabe', 'arabic'], ['Sur le serveur du client', 'onprem'], ['En ligne', 'cloud'], ['Liaison avec d’autres logiciels', 'api']],
    method: [
      'Nous avons cherché en français, en arabe et en anglais avec des mots simples : « logiciel GED Algérie », « gestion électronique de documents Alger », « logiciel archivage électronique Algérie », « logiciel gestion de courrier Algérie », « برنامج الأرشفة الإلكترونية الجزائر ». Nous avons ensuite ouvert la page de chaque solution le 24 décembre 2026.',
      'Une société qui écrit « nous faisons de la GED » sans nommer de fonction n’est pas retenue. Un logiciel étranger ne figure ici que si une société présente en Algérie le propose sur son propre site.',
      'Nous ne reprenons aucun prix, aucun nombre de clients, aucune mention « leader », aucune promesse de conformité à une loi et aucun nom de personne. Le lien de chaque nom mène à la page lue.',
      'Deux sites, ceux de MBM Technology et de RAS Algérie, s’ouvrent seulement sans connexion sécurisée (http). N’y envoyez pas de document par formulaire.',
      'La liste ne classe personne : nous n’avons ni noté ni comparé ces solutions.',
    ],
    limits: [
      'Nous n’avons testé aucune de ces solutions : ce qui est indiqué est ce que chaque site annonce. Avant de choisir, apportez vingt de vos vrais documents, dont des scans anciens et des pages en arabe, et cherchez-les devant le vendeur.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister.',
      '« Signature électronique » recouvre des choses très différentes, du simple accord dans un écran au certificat délivré à une personne. Demandez laquelle est proposée.',
      'Les simples services de stockage de fichiers, les scanners vendus sans logiciel et les sociétés étrangères sans présence affichée en Algérie ne figurent pas ici.',
      'Cette page n’explique aucune règle sur les durées de conservation, la valeur d’un document numérisé ou les données personnelles : posez la question à un juriste ou à l’organisme compétent.',
    ],
    fix: 'Une information est fausse, ou votre solution manque ? Écrivez-nous avec le lien de la page qui la décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de GED en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} solutions vérifiées avec ce que chaque site annonce. Le bon choix dépend de vos langues, du lieu où vos documents doivent rester, du courrier à suivre et des personnes qui valident.`],
      ['Un logiciel de GED, c’est quoi ?', 'C’est un logiciel qui fait entrer un document (scan, e-mail, fichier), lui donne une fiche et une place, décide qui peut le voir, garde ses versions et permet de le retrouver par un mot. Un dossier partagé range des fichiers ; une GED sait aussi qui a fait quoi, et quand.'],
      ['Quels logiciels lisent le texte des documents scannés ?', `${join(has('ocr'), 'et')} annoncent la lecture du texte des scans (OCR). ${join(has('fulltext'), 'et')} annoncent en plus une recherche dans ce texte.`],
      ['Existe-t-il une GED qui lit l’arabe ?', `${join(has('ocrar'), 'et')} annoncent un OCR en arabe. Essayez-le avec vos propres pages : un texte imprimé récent et un vieux document tapé à la machine ne donnent pas le même résultat. Pour les autres, posez la question.`],
      ['Quels logiciels sont utilisables en arabe ?', `${join(has('arabic'), 'et')} indiquent une utilisation en arabe et en français.`],
      ['Quels logiciels gèrent le courrier arrivée et départ ?', `${join(has('mail'), 'et')} annoncent une prise en charge du courrier. GiDOC ECM décrit un bureau d’ordre avec numérotation automatique et rappels avant l’échéance. Notre guide explique la vie d’un courrier, de l’arrivée à la réponse.`],
      ['Quelle GED pour une administration ou une commune ?', 'Quatre pages lues s’adressent aux administrations : FanDocs cite les wilayas et les APC, GiDOC ECM le bureau d’ordre, Siin ECM les administrations et collectivités, UltimateArchive les arrêtés et les circulaires. Décrivez votre besoin technique dans le cahier des charges avant de regarder un produit.'],
      ['Quelles GED s’installent sur mon propre serveur ?', `${join(has('onprem'), 'et')} annoncent une installation chez le client. Demandez qui fait les sauvegardes et qui met le logiciel à jour.`],
      ['Où sont hébergés les documents d’une GED en ligne ?', `${join(has('cloud'), 'et')} annoncent une formule en ligne ou mixte. ITHRYTEC annonce des serveurs en Algérie pour GED Nextcloud ; InoDocs Sign un hébergement dans l’Union européenne. Pour les autres, faites écrire le lieu dans le contrat.`],
      ['Quels logiciels proposent des circuits de validation ?', `${join(has('workflow'), 'et')} annoncent des circuits où un document passe d’une personne à l’autre. Demandez ce qui se passe quand la personne qui valide est absente.`],
      ['Y a-t-il un logiciel de GED gratuit ?', 'Il existe des logiciels libres, dont Nextcloud, que l’on peut installer sans acheter de licence. Il reste le serveur, l’installation, la reprise des documents, la formation et les sauvegardes. Nous n’affichons aucun prix : demandez le coût complet, reprise des archives comprise.'],
      ['Comment suivre les archives papier ?', 'AGS Records Management garde des boîtes d’archives dans son site d’Alger. MEGASTORE suit les dossiers avec des étiquettes et des armoires RFID. GiDOC ECM note qui détient l’original papier.'],
      ['GED prête à l’emploi ou logiciel sur mesure ?', 'Une GED prête à l’emploi convient quand vos documents suivent des règles classiques : factures, contrats, courrier. Le sur-mesure se justifie quand le document fait partie d’un métier (un dossier patient, un marché, un sinistre), quand il doit parler à vos logiciels, ou quand vous voulez interroger vos documents avec une IA qui reste chez vous. Symloop construit ces logiciels, avec un périmètre écrit avant de commencer et le code à votre nom.'],
      ['Comment ajouter ma solution à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre solution. L’inscription est gratuite.'],
    ],
    related: [['Archiver les documents d’une entreprise en Algérie (guide)', ARCHIVE], ['Logiciel de gestion de courrier et bureau d’ordre (guide)', MAIL], ['GED et dématérialisation des documents (guide)', GED], ['Appel d’offres logiciel : le cahier des charges technique (guide)', TENDER], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['IA privée et recherche dans vos documents par Symloop', '/services/ai/'], ['Logiciels ERP en Algérie', '/logiciels-erp-algerie/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Document management software in Algeria 2027: a verified list of ${TOTAL} DMS and archiving solutions`,
    seoTitle: `Document management software Algeria 2027: ${TOTAL} verified solutions (archiving, Arabic OCR, mail)`,
    seoDescription: `Document management and electronic archiving software in Algeria in 2027: ${TOTAL} verified solutions with the functions each states (scanning, Arabic OCR, approval workflows, mail, signature, own server or online). Verified on 24 December 2026.`,
    keywords: 'document management software algeria, dms algeria, electronic archiving algeria, ged algeria, arabic ocr document management',
    colCompany: 'Solution', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} document management (GED in French) and archiving solutions offered in Algeria: ${join(ALL, 'and')}. Each has a site that loads, a page that names its functions and a stated link to the country. The table gives what each one states, from scanning to the retention period; Symloop, which publishes this page, is listed in addition and not counted, and the others follow in alphabetical order.`,
    byService: [['Text read from scans (OCR)', 'ocr'], ['Arabic OCR', 'ocrar'], ['Search inside the text', 'fulltext'], ['Versions', 'versions'], ['Approval workflows', 'workflow'], ['Log of actions', 'audit'], ['Mail', 'mail'], ['Electronic signature', 'sign'], ['Archiving and retention', 'retention'], ['Paper tracking', 'paper'], ['Arabic interface', 'arabic'], ['On the client’s server', 'onprem'], ['Online', 'cloud'], ['Connection to other software', 'api']],
    method: [
      'We searched in French, Arabic and English with simple words such as “logiciel GED Algérie”, “logiciel archivage électronique Algérie”, “برنامج الأرشفة الإلكترونية الجزائر” and “document management software Algeria”. We then opened each solution’s page on 24 December 2026.',
      'A company that writes “we do document management” without naming a function is not kept. Foreign software appears here only if a company present in Algeria offers it on its own site.',
      'We report no prices, no customer counts, no “leader” claims, no promise of compliance with a law and no person’s name. Each name links to the page read.',
      'Two sites, those of MBM Technology and RAS Algérie, open only without a secure connection (http). Do not send documents through their forms.',
      'The list ranks nobody: we have neither scored nor compared these solutions.',
    ],
    limits: [
      'We tested none of these solutions: what is shown is what each site states. Before choosing, bring twenty of your real documents, old scans and Arabic pages included, and search for them in front of the seller.',
      'A function missing from the table was not written on the pages read; it may still exist.',
      '“Electronic signature” covers very different things, from a simple approval on a screen to a certificate issued to a person. Ask which one is offered.',
      'Plain file storage services, scanners sold without software and foreign companies with no stated presence in Algeria are not here.',
      'This page explains no rule on retention periods, the value of a scanned document or personal data: ask a lawyer or the relevant body.',
    ],
    fix: 'Something is wrong, or your solution is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best document management software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified solutions with what each site states. The right choice depends on your languages, where your documents must stay, the mail you must follow and the people who approve.`],
      ['What is document management software (GED)?', 'It is software that takes a document in (scan, email, file), gives it a record and a place, decides who can see it, keeps its versions and lets you find it again with one word. A shared folder stores files; document management software also knows who did what, and when.'],
      ['Which software reads the text of scanned documents?', `${join(has('ocr'), 'and')} state that they read the text of scans (OCR). ${join(has('fulltext'), 'and')} also state a search inside that text.`],
      ['Is there document management software that reads Arabic?', `${join(has('ocrar'), 'and')} state OCR in Arabic. Try it with your own pages: a recent print and an old typewritten document do not give the same result. For the others, ask.`],
      ['Which software can be used in Arabic?', `${join(has('arabic'), 'and')} state use in Arabic and French.`],
      ['Which software handles incoming and outgoing mail?', `${join(has('mail'), 'and')} state that they handle mail. GiDOC ECM describes a mail desk with automatic numbering and reminders before the deadline. Our guide explains the life of a letter, from arrival to reply.`],
      ['Which solution for a public administration or a municipality?', 'Four of the pages read address public administrations: FanDocs names wilayas and municipalities, GiDOC ECM the mail desk, Siin ECM administrations and local authorities, UltimateArchive orders and circulars. Describe your technical need in the specification before looking at a product.'],
      ['Which solutions install on my own server?', `${join(has('onprem'), 'and')} state installation at the client’s. Ask who makes the backups and who updates the software.`],
      ['Where are the documents of an online solution hosted?', `${join(has('cloud'), 'and')} state an online or hybrid option. ITHRYTEC states servers in Algeria for GED Nextcloud; InoDocs Sign states hosting in the European Union. For the others, have the location written in the contract.`],
      ['Which software offers approval workflows?', `${join(has('workflow'), 'and')} state workflows in which a document moves from one person to the next. Ask what happens when the person who approves is away.`],
      ['Is there free document management software?', 'There is free, open-source software, Nextcloud for example, that can be installed without buying a licence. The server, installation, transfer of documents, training and backups remain. We show no price: ask for the complete cost, transfer of the archives included.'],
      ['How can paper archives be tracked?', 'AGS Records Management stores archive boxes at its Algiers site. MEGASTORE tracks files with RFID tags and cabinets. GiDOC ECM records who holds the paper original.'],
      ['Ready-made or custom software?', 'Ready-made software suits documents that follow standard rules: invoices, contracts, mail. Custom work is justified when the document is part of a trade (a patient file, a contract award, an insurance claim), when it must talk to your other software, or when you want to question your documents with an AI that stays on your side. Symloop builds this software, with a written scope before starting and the code in your name.'],
      ['How do I add my solution to this list?', 'Write to contact@symloop.com with the link to the page describing your solution. Listing is free.'],
    ],
    related: [['Archiving a company’s documents in Algeria (guide)', ARCHIVE], ['Mail management and registry desk software (guide)', MAIL], ['Document management and paperless work (guide)', GED], ['Software tender: the technical specification (guide)', TENDER], ['Custom software by Symloop', '/services/software-engineering/'], ['Private AI and search in your documents by Symloop', '/services/ai/'], ['ERP software in Algeria', '/logiciels-erp-algerie/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برامج تسيير الوثائق والأرشفة الإلكترونية في الجزائر 2027: قائمة موثقة من ${TOTAL} حلاً`,
    seoTitle: `برنامج الأرشفة الإلكترونية في الجزائر 2027: ${TOTAL} حلاً موثقاً (قراءة العربية، البريد، الموافقات)`,
    seoDescription: `برامج تسيير الوثائق والأرشفة الإلكترونية (GED) في الجزائر سنة 2027: ${TOTAL} حلاً موثقاً مع الوظائف المعلنة (الرقمنة، قراءة العربية، مسارات الموافقة، البريد، التوقيع، على خادمكم أو عبر الإنترنت). تم التحقق في 24 ديسمبر 2026.`,
    keywords: 'برنامج الأرشفة الإلكترونية الجزائر, الأرشفة الإلكترونية, برنامج أرشيف, برنامج تسيير الوثائق الجزائر, رقمنة الأرشيف الجزائر',
    colCompany: 'الحل', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} حلاً لتسيير الوثائق والأرشفة الإلكترونية (GED) معروضة في الجزائر: ${joinAr(ALL)}. لكل واحد منها موقع يُفتح، وصفحة تذكر وظائفه، وصلة معلنة بالبلاد. ويعرض الجدول ما يعلنه كل واحد، من الرقمنة إلى مدة الحفظ؛ وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة، والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['قراءة نص الوثائق الممسوحة (OCR)', 'ocr'], ['قراءة العربية آلياً', 'ocrar'], ['البحث داخل النص', 'fulltext'], ['النسخ', 'versions'], ['مسارات الموافقة', 'workflow'], ['سجل العمليات', 'audit'], ['البريد', 'mail'], ['التوقيع الإلكتروني', 'sign'], ['الأرشفة والحفظ', 'retention'], ['متابعة الورق', 'paper'], ['واجهة بالعربية', 'arabic'], ['على خادم الزبون', 'onprem'], ['عبر الإنترنت', 'cloud'], ['الربط ببرامج أخرى', 'api']],
    method: [
      'بحثنا بالفرنسية والعربية والإنجليزية بكلمات بسيطة مثل «برنامج الأرشفة الإلكترونية الجزائر» و«logiciel GED Algérie» و«document management software Algeria». ثم فتحنا صفحة كل حل في 24 ديسمبر 2026.',
      'الشركة التي تكتب «نقدّم تسيير الوثائق» دون ذكر أي وظيفة لا تُدرج. والبرنامج الأجنبي لا يظهر هنا إلا إذا كانت شركة موجودة في الجزائر تعرضه على موقعها.',
      'لا ننقل أي سعر، ولا عدد زبائن، ولا عبارة «الرائد»، ولا وعداً بالمطابقة لقانون، ولا اسم أي شخص. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
      'موقعان، هما موقعا MBM Technology وRAS Algérie، يُفتحان فقط دون اتصال آمن (http). لا ترسلوا وثائق عبر استماراتهما.',
      'القائمة لا تصنّف أحداً: لم ننقّط هذه الحلول ولم نقارن بينها.',
    ],
    limits: [
      'لم نختبر أياً من هذه الحلول: المذكور هو ما يعلنه كل موقع. قبل الاختيار، أحضروا عشرين وثيقة حقيقية من وثائقكم، منها وثائق ممسوحة قديمة وصفحات بالعربية، وابحثوا عنها أمام البائع.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة.',
      'عبارة «التوقيع الإلكتروني» تشمل أشياء مختلفة جداً، من موافقة بسيطة على الشاشة إلى شهادة تُمنح لشخص. اسألوا أيّها معروض.',
      'خدمات تخزين الملفات البسيطة، والماسحات المبيعة دون برنامج، والشركات الأجنبية التي لا تعلن حضوراً في الجزائر غير مذكورة هنا.',
      'لا تشرح هذه الصفحة أي قاعدة تخص مدد الحفظ أو قيمة الوثيقة الممسوحة أو البيانات الشخصية: اسألوا رجل قانون أو الجهة المختصة.',
    ],
    fix: 'معلومة خاطئة أو حلكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج أرشفة إلكترونية في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} حلاً موثقاً مع ما يعلنه كل موقع. والاختيار الصحيح يتوقف على لغاتكم، وعلى المكان الذي يجب أن تبقى فيه وثائقكم، وعلى البريد الذي تتابعونه، وعلى الأشخاص الذين يوافقون.`],
      ['ما هو برنامج تسيير الوثائق (GED)؟', 'هو برنامج يُدخل الوثيقة (مسح، بريد إلكتروني، ملف)، ويعطيها بطاقة ومكاناً، ويحدّد من يراها، ويحتفظ بنسخها، ويتيح إيجادها بكلمة واحدة. المجلد المشترك يخزّن الملفات؛ أما برنامج تسيير الوثائق فيعرف أيضاً من فعل ماذا ومتى.'],
      ['ما هي البرامج التي تقرأ نص الوثائق الممسوحة؟', `تعلن الحلول التالية قراءة نص الوثائق الممسوحة (OCR): ${joinAr(has('ocr'))}. وتعلن الحلول التالية أيضاً البحث داخل هذا النص: ${joinAr(has('fulltext'))}.`],
      ['هل يوجد برنامج أرشفة يقرأ العربية؟', `يعلن الحلّان التاليان قراءة العربية آلياً: ${joinAr(has('ocrar'))}. جرّبوا ذلك بصفحاتكم: النص المطبوع حديثاً والوثيقة القديمة المكتوبة بالآلة الكاتبة لا يعطيان النتيجة نفسها. أما البقية فاسألوا عنها.`],
      ['ما هي البرامج التي تُستعمل بالعربية؟', `تذكر الحلول التالية استعمالاً بالعربية والفرنسية: ${joinAr(has('arabic'))}.`],
      ['ما هي البرامج التي تسيّر البريد الوارد والصادر؟', `تعلن الحلول التالية معالجة البريد: ${joinAr(has('mail'))}. ويصف GiDOC ECM مكتب ضبط بترقيم آلي وتذكير قبل الأجل. ويشرح دليلنا حياة الرسالة من وصولها إلى الرد.`],
      ['أي حل لإدارة عمومية أو بلدية؟', 'أربع من الصفحات المقروءة تتوجه إلى الإدارات: يذكر FanDocs الولايات والبلديات، ويذكر GiDOC ECM مكتب الضبط، ويذكر Siin ECM الإدارات والجماعات المحلية، ويذكر UltimateArchive القرارات والمناشير. صفوا حاجتكم التقنية في دفتر الشروط قبل النظر إلى أي منتج.'],
      ['ما هي الحلول التي تُركَّب على خادمي؟', `تعلن الحلول التالية تركيباً لدى الزبون: ${joinAr(has('onprem'))}. اسألوا من يقوم بالنسخ الاحتياطي ومن يحدّث البرنامج.`],
      ['أين تُستضاف وثائق الحل الذي يعمل عبر الإنترنت؟', `تعلن الحلول التالية صيغة عبر الإنترنت أو مختلطة: ${joinAr(has('cloud'))}. وتعلن ITHRYTEC خوادم في الجزائر لحل GED Nextcloud؛ ويعلن InoDocs Sign استضافة في الاتحاد الأوروبي. أما البقية فاطلبوا كتابة المكان في العقد.`],
      ['ما هي البرامج التي تقترح مسارات موافقة؟', `تعلن الحلول التالية مسارات تنتقل فيها الوثيقة من شخص إلى آخر: ${joinAr(has('workflow'))}. اسألوا ماذا يحدث حين يغيب الشخص الذي يوافق.`],
      ['هل يوجد برنامج أرشفة إلكترونية مجاني؟', 'توجد برمجيات حرة، منها Nextcloud، يمكن تركيبها دون شراء رخصة. ويبقى الخادم والتركيب ونقل الوثائق والتكوين والنسخ الاحتياطي. لا نعرض أي سعر: اطلبوا التكلفة الكاملة، بما فيها نقل الأرشيف.'],
      ['كيف تُتابَع المحفوظات الورقية؟', 'تحفظ AGS Records Management علب الأرشيف في موقعها بالجزائر العاصمة. ويتابع MEGASTORE الملفات بملصقات وخزائن RFID. ويسجّل GiDOC ECM من يحوز الأصل الورقي.'],
      ['برنامج جاهز أم على المقاس؟', 'البرنامج الجاهز يناسب وثائق تتبع قواعد عادية: فواتير وعقود وبريد. والعمل على المقاس مبرَّر حين تكون الوثيقة جزءاً من مهنة (ملف مريض، صفقة، ملف تأمين)، أو يجب أن تتصل ببرامجكم، أو تريدون سؤال وثائقكم بذكاء اصطناعي يبقى لديكم. تبني Symloop هذه البرمجيات، بنطاق مكتوب قبل البدء والكود باسمكم.'],
      ['كيف أضيف حلي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف حلكم. الإدراج مجاني.'],
    ],
    related: [['أرشفة وثائق المؤسسة في الجزائر (دليل)', ARCHIVE], ['برنامج تسيير البريد ومكتب الضبط (دليل)', MAIL], ['تسيير الوثائق إلكترونياً والعمل دون ورق (دليل)', GED], ['مناقصة برمجيات: دفتر الشروط التقني (دليل)', TENDER], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['ذكاء اصطناعي خاص وبحث في وثائقكم من Symloop', '/services/ai/'], ['برامج ERP في الجزائر', '/logiciels-erp-algerie/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-ged-algerie" content={CONTENT} items={DOCUMENT_MANAGEMENT} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
