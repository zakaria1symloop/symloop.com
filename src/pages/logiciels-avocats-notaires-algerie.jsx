// /logiciels-avocats-notaires-algerie/ — source page: verified list of software for the offices of
// lawyers and notaries in Algeria (FR / EN / AR). Data: src/data/sources/algeria-legal-software.js.
// Every count covers only the software checked against the criteria; Symloop is listed in addition and
// not counted. No prices, no legal advice.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { LEGAL_SOFTWARE, VERIFIED_ON } from '../data/sources/algeria-legal-software';

const LAWYER = '/blog/logiciel-avocat-algerie-2027-dossiers-audiences-echeances-documents-honoraires-ia-privee/';
const NOTARY = '/blog/logiciel-notaire-algerie-2027-dossiers-actes-pieces-formalites-fonds-par-dossier-ia-privee/';
const SIGN = '/blog/logiciel-signature-electronique-algerie-2027-creer-parapheur-electronique-circuit-de-validation/';
const CHECKED = LEGAL_SOFTWARE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (...keys) => names(CHECKED.filter((x) => keys.includes(x.focus)));
const ALL = names(CHECKED);

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', lawyer: 'Pour les avocats', notary: 'Pour les notaires', both: 'Pour les avocats et les notaires' },
  en: { builder: 'Custom-built', lawyer: 'For lawyers', notary: 'For notaries', both: 'For lawyers and notaries' },
  ar: { builder: 'على المقاس', lawyer: 'للمحامين', notary: 'للموثقين', both: 'للمحامين والموثقين' },
};
const FEATURE_LABELS = {
  fr: { custom: 'dossiers, audiences, actes, honoraires et IA privée selon votre façon de travailler', cases: 'affaires ou dossiers', hearings: 'audiences ou reports', deadlines: 'délais ou rappels', clients: 'fiches clients', drafting: 'modèles ou ébauches d’actes', storage: 'pièces dans le dossier', fees: 'honoraires ou factures', duties: 'calcul du coût d’un acte', texts: 'textes ou bibliothèque juridiques', appointments: 'rendez-vous', users: 'plusieurs utilisateurs', offline: 'sans Internet', mobile: 'application mobile', web: 'en ligne', onsite: 'installé au cabinet', arabic: 'en arabe' },
  en: { custom: 'files, hearings, deeds, fees and private AI built around the way you work', cases: 'cases or files', hearings: 'hearings or postponements', deadlines: 'deadlines or reminders', clients: 'client records', drafting: 'templates or drafts of deeds', storage: 'documents in the file', fees: 'fees or invoices', duties: 'calculation of the cost of a deed', texts: 'legal texts or library', appointments: 'appointments', users: 'several users', offline: 'without the internet', mobile: 'mobile application', web: 'online', onsite: 'installed in the office', arabic: 'in Arabic' },
  ar: { custom: 'الملفات والجلسات والعقود والأتعاب وذكاء اصطناعي خاص حسب طريقة عملكم', cases: 'القضايا أو الملفات', hearings: 'الجلسات أو التأجيلات', deadlines: 'الآجال أو التذكير', clients: 'بطاقات الموكلين أو الزبائن', drafting: 'نماذج أو مسودات العقود', storage: 'الوثائق داخل الملف', fees: 'الأتعاب أو الفواتير', duties: 'حساب تكلفة العقد', texts: 'نصوص أو مكتبة قانونية', appointments: 'المواعيد', users: 'عدة مستخدمين', offline: 'بلا إنترنت', mobile: 'تطبيق للهاتف', web: 'عبر الإنترنت', onsite: 'مثبَّت في المكتب', arabic: 'بالعربية' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} logiciels qui remplissent trois conditions le 25 décembre 2026 : une page de l’éditeur, ou sa fiche officielle dans un magasin d’applications, s’ouvre en connexion sécurisée et présente le produit comme disponible ; elle dit qu’il est fait pour le travail d’un cabinet d’avocat ou d’une étude notariale ; un lien avec l’Algérie est écrit. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} products that meet three conditions on 25 December 2026: a page by the publisher, or its official listing in an application store, loads over a secure connection and presents the product as available; it says the product is made for the work of a law office or a notary’s office; a link to Algeria is written. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} برامج تستوفي ثلاثة شروط في 25 ديسمبر 2026: صفحة للناشر، أو صفحته الرسمية في متجر تطبيقات، تُفتح باتصال آمن وتقدّم المنتج على أنه متوفر؛ وتذكر أنه مخصص لعمل مكتب محاماة أو مكتب توثيق؛ وصلة بالجزائر مكتوبة. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Logiciels pour avocats et notaires en Algérie 2027 : liste vérifiée de ${TOTAL} logiciels de gestion de cabinet et d’étude`,
    seoTitle: `Logiciel avocat et notaire Algérie 2027 : ${TOTAL} logiciels vérifiés`,
    seoDescription: `Logiciels pour avocats et notaires en Algérie en 2027 : ${TOTAL} logiciels vérifiés (dossiers, audiences, délais, actes, honoraires) et où chacun garde les données. Vérifié le 25 décembre 2026.`,
    keywords: 'logiciel avocat algérie, logiciel cabinet avocat, logiciel gestion cabinet avocat, logiciel notaire algérie, logiciel étude notariale, logiciel juridique algérie, application avocat algérie, برنامج المحامي الجزائري, برنامج الموثق الجزائري',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que sa page en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels faits pour les avocats ou les notaires en Algérie : ${join(ALL, 'et')}. Pour un cabinet d’avocat, regardez ${join(kind('lawyer', 'both'), 'et')} ; pour une étude notariale, ${join(kind('notary', 'both'), 'et')}. Symloop, qui publie cette page, y figure en plus et n’est pas comptée ; les autres suivent par ordre alphabétique.`,
    byService: [['Affaires ou dossiers', 'cases'], ['Audiences, reports ou leur préparation', 'hearings'], ['Délais, alertes ou rappels', 'deadlines'], ['Fiches des clients', 'clients'], ['Modèles ou ébauches d’actes', 'drafting'], ['Pièces rangées dans le dossier', 'storage'], ['Honoraires, paiements ou factures', 'fees'], ['Calcul du coût d’un acte', 'duties'], ['Textes ou bibliothèque juridiques', 'texts'], ['Rendez-vous', 'appointments'], ['Plusieurs utilisateurs', 'users'], ['Travail sans Internet', 'offline'], ['Application mobile', 'mobile'], ['Utilisable en ligne', 'web'], ['Installé au cabinet ou sur ses appareils', 'onsite'], ['Interface ou documents en arabe (quand c’est écrit)', 'arabic']],
    method: [
      'Nous avons cherché en arabe, en français et en anglais, sur le web et dans les magasins d’applications, avec des mots simples : « برنامج المحامي الجزائري », « برنامج الموثق الجزائري », « logiciel avocat Algérie », « logiciel notaire Algérie ». Nous avons ensuite lu les pages de chaque produit le 25 décembre 2026.',
      'Ne sont pas retenus : les annuaires d’avocats, les bases de textes juridiques, les services de consultation, les applications qu’une organisation d’avocats réserve à ses membres, les produits étrangers sans lien écrit avec l’Algérie et les programmes publiés seulement sous forme de code.',
      'Un produit dont la page indique encore « statut à confirmer » n’est pas compté. Une fonction annoncée « bientôt » ou « non activée » n’est pas cochée.',
      'Nous ne reprenons aucun prix, aucune note, aucun nombre de clients et aucun nom de personne. Le lien de chaque nom mène à une page lue. La liste ne classe personne.',
    ],
    limits: [
      'Nous n’avons installé aucun de ces logiciels : ce qui est indiqué est ce que chaque page annonce. Pendant l’essai, utilisez un dossier inventé, jamais celui d’un vrai client.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister.',
      'Almawarid est une suite de gestion générale avec une page pour ces métiers. Les autres produits de la liste sont présentés d’abord pour les professions du droit.',
      'Kateb porte la mention « Beta ». Un texte proposé par une IA reste une ébauche : la personne qui signe l’acte vérifie chaque article cité.',
      'Cette page n’est pas un avis juridique. Le secret professionnel, l’endroit où garder les dossiers et les outils acceptés se vérifient auprès de votre organisation professionnelle, avant d’y mettre un vrai dossier.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel pour avocat en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} logiciels vérifiés, dont ${kind('lawyer', 'both').length} pour les avocats. Le bon choix dépend du nombre de personnes au cabinet, du travail avec ou sans Internet et de l’endroit où vous acceptez de garder les dossiers.`],
      ['Quels logiciels sont faits pour un cabinet d’avocat ?', `${join(kind('lawyer'), 'et')} s’adressent aux avocats. ${join(kind('both'), 'et')} s’adressent aux avocats et aux notaires.`],
      ['Quel logiciel pour un notaire en Algérie ?', `${join(kind('notary'), 'et')} sont faits pour les notaires. ${join(kind('both'), 'et')} citent aussi les notaires. ${join(has('duties'), 'et')} annoncent un calcul du coût d’un acte : comparez-le avec trois actes déjà signés.`],
      ['Existe-t-il un logiciel pour huissier de justice en Algérie ?', 'Nous n’avons pas trouvé de logiciel de gestion pour les huissiers de justice avec une page récente. Une seule page, datée de 2016, en présente un, et nous n’avons pas pu vérifier qu’il est encore proposé : il n’est donc pas compté. Si vous en éditez un, écrivez-nous.'],
      ['Quels logiciels suivent les audiences et les reports ?', `${join(has('hearings'), 'et')} citent les audiences, les reports ou leur préparation. Pendant l’essai, reportez la même audience deux fois et vérifiez que l’historique garde les deux motifs.`],
      ['Quels logiciels préviennent avant un délai ?', `${join(has('deadlines'), 'et')} annoncent des alertes ou des rappels. Une alerte aide, elle ne calcule pas le droit à votre place : gardez une deuxième vérification par une personne pour les délais de recours.`],
      ['Où sont gardées les données de chaque logiciel ?', 'Selon leurs propres pages : Avocat Pro les garde sur les appareils du cabinet ; Softlawyerdz, sur un ordinateur du cabinet qui sert de serveur ; Notaire.Local, dans un petit serveur placé à l’étude ; Mohami Dz, à Alger chez Icosnet ; Almawarid et App Avocat, en Algérie ; Kateb, dans une base de données aux États-Unis ou dans l’Union européenne. Nous n’avons pas trouvé cette information pour Adala Studio. Demandez-la par écrit.'],
      ['Quels logiciels fonctionnent sans Internet ?', `${join(has('offline'), 'et')} l’annoncent. Pour Almawarid, il s’agit de la version Windows ; pour Softlawyerdz, du téléphone après une synchronisation.`],
      ['Quels logiciels existent sur téléphone ?', `${join(has('mobile'), 'et')} ont une application Android. Avocat Pro existe aussi sur iPhone, et Mohami Dz s’ouvre sur iPhone dans le navigateur.`],
      ['Existe-t-il un logiciel d’avocat en arabe ?', `${join(has('arabic'), 'et')} l’écrivent clairement ; pour Kateb, il s’agit de la rédaction des actes. Les pages d’Adala Studio, d’App Avocat, de Notaire.Local et de Softlawyerdz sont rédigées en arabe, sans préciser la langue de l’interface.`],
      ['Quels logiciels gèrent les honoraires et les factures ?', `${join(has('fees'), 'et')} annoncent des honoraires, des paiements ou des factures.`],
      ['Peut-on utiliser l’IA dans un cabinet d’avocat ou une étude ?', 'Oui, pour préparer une ébauche ou retrouver un passage, avec deux précautions : une personne vérifie chaque article cité, et les dossiers ne partent pas dans un service dont vous ignorez l’emplacement et les règles. Une IA privée, installée sur vos serveurs, évite d’envoyer les dossiers à l’extérieur.'],
      ['Y a-t-il un logiciel d’avocat gratuit ?', 'Nous n’affichons aucun prix. Une version d’essai n’est pas un logiciel gratuit pour tout un cabinet. Avant de saisir vos dossiers, demandez comment les exporter, avec les pièces, si vous partez.'],
      ['Logiciel prêt à l’emploi ou sur mesure pour un cabinet ?', 'Pour un cabinet de quelques personnes, commencez par essayer un logiciel de cette liste. Le sur-mesure se justifie quand plusieurs bureaux partagent leurs dossiers, quand vous voulez une IA privée sur vos propres documents, un espace pour vos clients, ou quand vous créez vous-même un produit pour la profession. Symloop construit ces logiciels, avec un périmètre écrit avant de commencer et le code à votre nom.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Logiciel avocat : dossiers, audiences, délais et IA privée (guide)', LAWYER], ['Logiciel notaire : dossiers, actes, pièces et formalités (guide)', NOTARY], ['Signature électronique : circuit de validation et preuves (guide)', SIGN], ['Logiciels GED et archivage électronique en Algérie', '/logiciels-ged-algerie/'], ['Logiciels CRM en Algérie', '/logiciels-crm-algerie/'], ['Systèmes d’IA privés par Symloop', '/services/ai/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Software for lawyers and notaries in Algeria 2027: a verified list of ${TOTAL} products for law and notary offices`,
    seoTitle: `Law office and notary software Algeria 2027: ${TOTAL} verified products`,
    seoDescription: `Software for lawyers and notaries in Algeria in 2027: ${TOTAL} verified products (cases, hearings, deadlines, deeds, fees) and where each keeps its data. Verified on 25 December 2026.`,
    keywords: 'law firm software algeria, lawyer software algeria, legal software algeria, notary software algeria, law office management software algeria, case management software algeria',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its page says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} software products made for lawyers or notaries in Algeria: ${join(ALL, 'and')}. For a law office, look at ${join(kind('lawyer', 'both'), 'and')}; for a notary’s office, ${join(kind('notary', 'both'), 'and')}. Symloop, which publishes this page, is listed in addition and not counted; the others follow in alphabetical order.`,
    byService: [['Cases or files', 'cases'], ['Hearings, postponements or their preparation', 'hearings'], ['Deadlines, alerts or reminders', 'deadlines'], ['Client records', 'clients'], ['Templates or drafts of deeds', 'drafting'], ['Documents kept in the file', 'storage'], ['Fees, payments or invoices', 'fees'], ['Calculation of the cost of a deed', 'duties'], ['Legal texts or library', 'texts'], ['Appointments', 'appointments'], ['Several users', 'users'], ['Work without the internet', 'offline'], ['Mobile application', 'mobile'], ['Usable online', 'web'], ['Installed in the office or on its devices', 'onsite'], ['Interface or documents in Arabic (when written)', 'arabic']],
    method: [
      'We searched in Arabic, French and English, on the web and in application stores, with simple words such as “برنامج المحامي الجزائري”, “برنامج الموثق الجزائري”, “logiciel avocat Algérie” and “logiciel notaire Algérie”. We then read each product’s pages on 25 December 2026.',
      'Left out: directories of lawyers, databases of legal texts, consultation services, applications that a bar association reserves for its members, foreign products with no written link to Algeria, and programs published only as code.',
      'A product whose page still says “status to be confirmed” is not counted. A function announced as “coming soon” or “not activated” is not ticked.',
      'We report no prices, no ratings, no customer counts and no person’s name. Each name links to a page read. The list ranks nobody.',
    ],
    limits: [
      'We installed none of these products: what is shown is what each page states. During the trial, use an invented case, never a real client’s.',
      'A function missing from the table was not written on the pages read; it may still exist.',
      'Almawarid is a general management suite with a page for these professions. The other products on the list are presented first for the legal professions.',
      'Kateb carries the word “Beta”. A text proposed by AI remains a draft: the person who signs the deed checks every article cited.',
      'This page is not legal advice. Professional secrecy, where files may be kept and which tools are accepted are to be checked with your professional body before a real file goes in.',
    ],
    fix: 'Something is wrong, or your software is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best software for lawyers in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified products, ${kind('lawyer', 'both').length} of them for lawyers. The right choice depends on how many people work in the office, whether you work with or without the internet, and where you accept to keep the files.`],
      ['Which products are made for a law office?', `${join(kind('lawyer'), 'and')} are aimed at lawyers. ${join(kind('both'), 'and')} are aimed at lawyers and notaries.`],
      ['Which software is there for a notary in Algeria?', `${join(kind('notary'), 'and')} are made for notaries. ${join(kind('both'), 'and')} also mention notaries. ${join(has('duties'), 'and')} state a calculation of the cost of a deed: compare it with three deeds already signed.`],
      ['Is there software for judicial officers (huissiers de justice) in Algeria?', 'We found no office management software for judicial officers with a recent page. A single page, dated 2016, presents one, and we could not verify that it is still offered, so it is not counted. If you publish one, write to us.'],
      ['Which products follow hearings and postponements?', `${join(has('hearings'), 'and')} mention hearings, postponements or their preparation. During the trial, postpone the same hearing twice and check that the history keeps both reasons.`],
      ['Which products warn before a deadline?', `${join(has('deadlines'), 'and')} state alerts or reminders. An alert helps, it does not work out the law for you: keep a second check by a person for appeal deadlines.`],
      ['Where does each product keep the data?', 'According to their own pages: Avocat Pro keeps it on the office’s devices; Softlawyerdz, on a computer in the office that acts as the server; Notaire.Local, in a small server placed in the office; Mohami Dz, in Algiers at Icosnet; Almawarid and App Avocat, in Algeria; Kateb, in a database in the United States or the European Union. We did not find this information for Adala Studio. Ask for it in writing.'],
      ['Which products work without the internet?', `${join(has('offline'), 'and')} state it. For Almawarid, this is the Windows version; for Softlawyerdz, the phone after synchronisation.`],
      ['Which products exist on the phone?', `${join(has('mobile'), 'and')} have an Android application. Avocat Pro also exists on iPhone, and Mohami Dz opens on iPhone in the browser.`],
      ['Is there lawyer software in Arabic?', `${join(has('arabic'), 'and')} say so clearly; for Kateb, it concerns the drafting of deeds. The pages of Adala Studio, App Avocat, Notaire.Local and Softlawyerdz are written in Arabic, without stating the language of the interface.`],
      ['Which products handle fees and invoices?', `${join(has('fees'), 'and')} state fees, payments or invoices.`],
      ['Can AI be used in a law office or a notary’s office?', 'Yes, to prepare a draft or find a passage, with two precautions: a person checks every article cited, and files do not go into a service whose location and rules you do not know. A private AI, installed on your own servers, avoids sending files outside.'],
      ['Is there free lawyer software?', 'We show no price. A trial version is not free software for a whole office. Before entering your files, ask how to export them, with their documents, if you leave.'],
      ['Ready-made or custom software for a law office?', 'For an office of a few people, start by trying a product from this list. Custom work is justified when several offices share their files, when you want a private AI on your own documents, a space for your clients, or when you are creating a product for the profession yourself. Symloop builds this software, with a written scope before starting and the code in your name.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page describing your software. Listing is free.'],
    ],
    related: [['Lawyer software: files, hearings, deadlines and private AI (guide)', LAWYER], ['Notary software: files, deeds, documents and formalities (guide)', NOTARY], ['Electronic signature: approval path and evidence (guide)', SIGN], ['Document management software in Algeria', '/logiciels-ged-algerie/'], ['CRM software in Algeria', '/logiciels-crm-algerie/'], ['Private AI systems by Symloop', '/services/ai/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برامج المحامين والموثقين في الجزائر 2027: قائمة موثقة من ${TOTAL} برامج لتسيير مكاتب المحاماة والتوثيق`,
    seoTitle: `برنامج المحامي وبرنامج الموثق في الجزائر 2027: ${TOTAL} برامج موثقة`,
    seoDescription: `برامج المحامين والموثقين في الجزائر سنة 2027: ${TOTAL} برامج موثقة (القضايا، الجلسات، الآجال، العقود، الأتعاب) وأين يحفظ كل منها المعطيات. تم التحقق في 25 ديسمبر 2026.`,
    keywords: 'برنامج المحامي, برنامج المحامي الجزائري, برنامج تسيير مكتب محاماة, برنامج إدارة مكتب محاماة, تطبيق المحامي, برنامج الموثق, برنامج الموثق الجزائري, برنامج تسيير مكتب التوثيق',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما تذكره صفحته', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برامج مخصصة للمحامين أو الموثقين في الجزائر: ${joinAr(ALL)}. لمكتب محاماة انظروا إلى: ${joinAr(kind('lawyer', 'both'))}؛ ولمكتب توثيق: ${joinAr(kind('notary', 'both'))}. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة؛ والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['القضايا أو الملفات', 'cases'], ['الجلسات أو التأجيلات أو التحضير لها', 'hearings'], ['الآجال أو التنبيهات أو التذكير', 'deadlines'], ['بطاقات الموكلين أو الزبائن', 'clients'], ['نماذج أو مسودات العقود', 'drafting'], ['الوثائق محفوظة داخل الملف', 'storage'], ['الأتعاب أو المدفوعات أو الفواتير', 'fees'], ['حساب تكلفة العقد', 'duties'], ['نصوص أو مكتبة قانونية', 'texts'], ['المواعيد', 'appointments'], ['عدة مستخدمين', 'users'], ['العمل بلا إنترنت', 'offline'], ['تطبيق للهاتف', 'mobile'], ['يُستعمل عبر الإنترنت', 'web'], ['مثبَّت في المكتب أو على أجهزته', 'onsite'], ['واجهة أو وثائق بالعربية (عندما يُذكر ذلك)', 'arabic']],
    method: [
      'بحثنا بالعربية والفرنسية والإنجليزية، على الويب وفي متاجر التطبيقات، بكلمات بسيطة مثل «برنامج المحامي الجزائري» و«برنامج الموثق الجزائري» و«logiciel avocat Algérie» و«logiciel notaire Algérie». ثم قرأنا صفحات كل منتج في 25 ديسمبر 2026.',
      'لا نُدرج أدلة المحامين، وقواعد النصوص القانونية، وخدمات الاستشارة، والتطبيقات التي تخصصها منظمة محامين لأعضائها، والمنتجات الأجنبية التي لا تكتب صلة بالجزائر، والبرامج المنشورة على شكل كود فقط.',
      'المنتج الذي ما زالت صفحته تقول إن وضعه «يحتاج إلى تأكيد» غير محسوب. والوظيفة المعلن أنها «قريباً» أو «غير مفعّلة» لا تُؤشَّر.',
      'لا ننقل أي سعر، ولا تقييم، ولا عدد زبائن، ولا اسم أي شخص. ورابط كل اسم يؤدي إلى صفحة مقروءة. والقائمة لا تصنّف أحداً.',
    ],
    limits: [
      'لم نثبّت أياً من هذه البرامج: المذكور هو ما تعلنه كل صفحة. أثناء التجربة استعملوا قضية متخيَّلة، لا قضية موكل حقيقي أبداً.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة.',
      'Almawarid حزمة تسيير عامة فيها صفحة لهاتين المهنتين. أما بقية المنتجات فمقدَّمة أولاً لمهن القانون.',
      'يحمل Kateb كلمة «Beta». والنص الذي يقترحه الذكاء الاصطناعي يبقى مسودة: من يوقّع العقد يتحقق من كل مادة مذكورة.',
      'هذه الصفحة ليست استشارة قانونية. السر المهني، ومكان حفظ الملفات، والأدوات المقبولة، أمور يُتحقق منها لدى هيئتكم المهنية قبل إدخال أي ملف حقيقي.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج للمحامي في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} برامج موثقة، منها ${kind('lawyer', 'both').length} للمحامين. والاختيار الصحيح يتوقف على عدد العاملين في المكتب، وعلى العمل بالإنترنت أو بدونه، وعلى المكان الذي تقبلون حفظ الملفات فيه.`],
      ['ما هي البرامج المخصصة لمكتب محاماة؟', `البرامج الموجهة إلى المحامين: ${joinAr(kind('lawyer'))}. والبرامج الموجهة إلى المحامين والموثقين معاً: ${joinAr(kind('both'))}. و«برنامج المحامي الجزائري» هو الاسم العربي لبرنامج Softlawyerdz.`],
      ['ما هو البرنامج المناسب للموثق في الجزائر؟', `البرامج المخصصة للموثقين: ${joinAr(kind('notary'))}. وتذكر البرامج التالية الموثقين أيضاً: ${joinAr(kind('both'))}. وتعلن البرامج التالية حساباً لتكلفة العقد: ${joinAr(has('duties'))}. قارنوه بثلاثة عقود سبق توقيعها. و«نظام الموثق الجزائري» هو الاسم العربي لـ Notaire.Local.`],
      ['هل يوجد برنامج للمحضر القضائي في الجزائر؟', 'لم نجد برنامج تسيير للمحضرين القضائيين له صفحة حديثة. صفحة واحدة تعود إلى سنة 2016 تعرض برنامجاً، ولم نتمكن من التحقق من أنه ما زال متوفراً، ولذلك لم نحسبه. وإن كنتم تنشرون برنامجاً من هذا النوع فراسلونا.'],
      ['ما هي البرامج التي تتابع الجلسات والتأجيلات؟', `تذكر البرامج التالية الجلسات أو التأجيلات أو التحضير لها: ${joinAr(has('hearings'))}. أثناء التجربة، أجّلوا الجلسة نفسها مرتين وتحققوا من أن السجل يحتفظ بالسببين.`],
      ['ما هي البرامج التي تنبّه قبل انتهاء الأجل؟', `تعلن البرامج التالية تنبيهات أو تذكيرات: ${joinAr(has('deadlines'))}. التنبيه يساعد ولا يحسب القانون بدلاً منكم: احتفظوا بتحقق ثانٍ يقوم به شخص في آجال الطعن.`],
      ['أين يحفظ كل برنامج المعطيات؟', 'حسب صفحاتها: يحفظها Avocat Pro على أجهزة المكتب؛ وSoftlawyerdz على حاسوب في المكتب يعمل خادماً؛ وNotaire.Local في خادم صغير داخل مكتب التوثيق؛ وMohami Dz في الجزائر العاصمة لدى Icosnet؛ وAlmawarid وApp Avocat في الجزائر؛ وKateb في قاعدة بيانات بالولايات المتحدة أو الاتحاد الأوروبي. ولم نجد هذه المعلومة بالنسبة إلى Adala Studio. اطلبوها كتابةً.'],
      ['ما هي البرامج التي تعمل بلا إنترنت؟', `تعلن ذلك البرامج التالية: ${joinAr(has('offline'))}. في Almawarid يتعلق الأمر بنسخة Windows؛ وفي Softlawyerdz بالهاتف بعد المزامنة.`],
      ['ما هي البرامج المتوفرة على الهاتف؟', `للبرامج التالية تطبيق Android: ${joinAr(has('mobile'))}. ويوجد Avocat Pro على iPhone أيضاً، ويُفتح Mohami Dz على iPhone من المتصفح.`],
      ['هل يوجد برنامج محاماة بالعربية؟', `تذكر ذلك بوضوح البرامج التالية: ${joinAr(has('arabic'))}؛ وفي Kateb يخص الأمر تحرير العقود. أما صفحات Adala Studio وApp Avocat وNotaire.Local وSoftlawyerdz فمكتوبة بالعربية دون ذكر لغة الواجهة.`],
      ['ما هي البرامج التي تسيّر الأتعاب والفواتير؟', `تعلن البرامج التالية أتعاباً أو مدفوعات أو فواتير: ${joinAr(has('fees'))}.`],
      ['هل يمكن استعمال الذكاء الاصطناعي في مكتب محاماة أو توثيق؟', 'نعم، لتحضير مسودة أو إيجاد فقرة، مع احتياطين: شخص يتحقق من كل مادة مذكورة، ولا تذهب الملفات إلى خدمة تجهلون مكانها وقواعدها. والذكاء الاصطناعي الخاص المثبَّت على خوادمكم يجنّبكم إرسال الملفات إلى الخارج.'],
      ['هل يوجد برنامج محاماة مجاني؟', 'لا نعرض أي سعر. والنسخة التجريبية ليست برنامجاً مجانياً لمكتب كامل. وقبل إدخال ملفاتكم، اسألوا كيف يمكن تصديرها مع وثائقها إذا غادرتم.'],
      ['برنامج جاهز أم على المقاس لمكتب محاماة؟', 'لمكتب من بضعة أشخاص، ابدؤوا بتجربة برنامج من هذه القائمة. ويصبح العمل على المقاس مبرَّراً عندما تتقاسم عدة مكاتب ملفاتها، أو عندما تريدون ذكاءً اصطناعياً خاصاً على وثائقكم، أو فضاءً لموكليكم، أو عندما تنشئون بأنفسكم منتجاً للمهنة. وتبني Symloop هذه البرمجيات، بنطاق مكتوب قبل البدء والكود باسمكم.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['برنامج المحامي: الملفات والجلسات والآجال والذكاء الاصطناعي الخاص (دليل)', LAWYER], ['برنامج الموثق: الملفات والعقود والوثائق والإجراءات (دليل)', NOTARY], ['التوقيع الإلكتروني: مسار المصادقة والأدلة (دليل)', SIGN], ['برامج الأرشفة الإلكترونية وتسيير الوثائق في الجزائر', '/logiciels-ged-algerie/'], ['برامج CRM في الجزائر', '/logiciels-crm-algerie/'], ['أنظمة ذكاء اصطناعي خاصة من Symloop', '/services/ai/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-avocats-notaires-algerie" content={CONTENT} items={LEGAL_SOFTWARE} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
