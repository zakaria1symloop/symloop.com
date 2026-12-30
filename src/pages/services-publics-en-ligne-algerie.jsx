// /services-publics-en-ligne-algerie/ — source page: verified list of the online services of public bodies in
// Algeria (FR / EN / AR). Data: src/data/sources/algeria-public-online-services.js. Every count covers only the
// services checked against the four criteria; Symloop is listed in addition, runs none of them and is not counted.
// This is not an official site: no fee, legal condition or list of documents is stated.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { BODIES, PUBLIC_SERVICES, VERIFIED_ON } from '../data/sources/algeria-public-online-services';

const DIGITAL = '/blog/digitalisation-des-services-publics-algerie-2027-entreprise-de-developpement-logiciel-a-consulter/';
const PORTAL = '/blog/appel-d-offres-site-web-algerie-2027-cahier-des-charges-technique-portail-organisme-public/';
const TENDER = '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/';
const AI = '/blog/ia-administration-publique-algerie-2027-usages-concrets-modele-prive-heberge-sur-place/';

const CHECKED = PUBLIC_SERVICES.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const ORGS = new Set(CHECKED.map((x) => x.body)).size;
const having = (k) => CHECKED.filter((x) => x.services.includes(k));
const count = (k) => having(k).length;
const lang = (k) => CHECKED.filter((x) => x.langs.includes(k)).length;
const label = (x, L) => (x.names ? x.names[L] : x.name);
const list = (rows, L) => { const n = rows.map((x) => label(x, L)); if (n.length < 2) return n[0]; return L === 'ar' ? `${n.slice(0, -1).join('، ')} و${n[n.length - 1]}` : `${n.slice(0, -1).join(', ')} ${L === 'fr' ? 'et' : 'and'} ${n[n.length - 1]}`; };
const theme = (k, L) => list(CHECKED.filter((x) => x.focus === k), L);
const withKey = (k, L) => list(having(k), L);
const bodyIs = (k, L) => list(CHECKED.filter((x) => x.body === k), L);

const THEMES = {
  fr: { builder: 'Construit des plateformes (aucun service public)', general: 'Portails qui regroupent plusieurs services', civil: 'État civil, identité et justice', social: 'Sécurité sociale, retraite et solidarité', work: 'Emploi et entrepreneuriat', education: 'École, formation et université', post: 'Poste', utilities: 'Électricité, gaz, eau et télécoms', housing: 'Logement et foncier', business: 'Entreprises, impôts, douane et marchés publics', transport: 'Transport', culture: 'Culte et livre' },
  en: { builder: 'Builds platforms (no public service)', general: 'Portals that gather several services', civil: 'Civil status, identity and justice', social: 'Social security, pensions and solidarity', work: 'Employment and entrepreneurship', education: 'School, training and university', post: 'Post', utilities: 'Electricity, gas, water and telecoms', housing: 'Housing and land', business: 'Companies, taxes, customs and public procurement', transport: 'Transport', culture: 'Worship and books' },
  ar: { builder: 'تبني المنصات (ليست خدمة عمومية)', general: 'بوابات تجمع عدة خدمات', civil: 'الحالة المدنية والهوية والعدالة', social: 'الضمان الاجتماعي والتقاعد والتضامن', work: 'التشغيل والمقاولاتية', education: 'المدرسة والتكوين والجامعة', post: 'البريد', utilities: 'الكهرباء والغاز والماء والاتصالات', housing: 'السكن والعقار', business: 'المؤسسات والضرائب والجمارك والصفقات العمومية', transport: 'النقل', culture: 'الشؤون الدينية والكتاب' },
};
const FUNCTIONS = {
  fr: { custom: 'construit des plateformes web et mobiles sur mesure', hub: 'renvoi vers d’autres services', request: 'demande en ligne', appointment: 'rendez-vous', follow: 'suivi', account: 'espace personnel', pay: 'paiement en ligne', document: 'document à obtenir ou à imprimer', register: 'inscription', lookup: 'consultation ou recherche', results: 'résultats', verify: 'vérification d’un document', declare: 'déclaration en ligne', complaint: 'réclamation', offers: 'offres ou avis', android: 'application Android', ios: 'application iPhone' },
  en: { custom: 'builds custom web and mobile platforms', hub: 'links to other services', request: 'online request', appointment: 'appointment', follow: 'tracking', account: 'personal space', pay: 'online payment', document: 'document to obtain or print', register: 'registration', lookup: 'viewing or search', results: 'results', verify: 'document verification', declare: 'online declaration', complaint: 'complaint', offers: 'offers or notices', android: 'Android app', ios: 'iPhone app' },
  ar: { custom: 'تبني منصات ويب وتطبيقات على المقاس', hub: 'إحالة إلى خدمات أخرى', request: 'طلب عبر الإنترنت', appointment: 'موعد', follow: 'متابعة', account: 'فضاء شخصي', pay: 'دفع إلكتروني', document: 'وثيقة للاستخراج أو الطباعة', register: 'تسجيل', lookup: 'اطلاع أو بحث', results: 'نتائج', verify: 'التحقق من وثيقة', declare: 'تصريح عبر الإنترنت', complaint: 'شكوى', offers: 'عروض أو إعلانات', android: 'تطبيق Android', ios: 'تطبيق iPhone' },
};
const LANGS = { fr: { ar: 'arabe', fr: 'français', en: 'anglais' }, en: { ar: 'Arabic', fr: 'French', en: 'English' }, ar: { ar: 'العربية', fr: 'الفرنسية', en: 'الإنجليزية' } };
const SEEN = {
  fr: (l) => ` Langue${l.length > 1 ? 's' : ''} vue${l.length > 1 ? 's' : ''} : ${l.join(', ')}.`,
  en: (l) => ` Language${l.length > 1 ? 's' : ''} seen: ${l.join(', ')}.`,
  ar: (l) => ` اللغات الظاهرة: ${l.join('، ')}.`,
};
const BY_FUNCTION = ['request', 'follow', 'pay', 'appointment', 'document', 'verify', 'complaint', 'android'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const byFunction = (L) => BY_FUNCTION.map((k) => [cap(FUNCTIONS[L][k]), k]);

const SELECTION = {
  fr: `Nous retenons ${TOTAL} services qui remplissent quatre conditions le 26 décembre 2026 : le service a sa propre page et elle s’ouvre en connexion sécurisée ; l’organisme public qui le gère y est nommé, ou l’est sur la page officielle qui y mène ; au moins une démarche à faire en ligne y est écrite ; l’adresse se termine par gov.dz, ou le site de l’organisme ou d’un autre organisme public y renvoie. Un site qui ne fait qu’informer n’est pas retenu.`,
  en: `We keep ${TOTAL} services that meet four conditions on 26 December 2026: the service has its own page and it opens over a secure connection; the public body that runs it is named there, or on the official page that leads to it; at least one thing to do online is written there; the address ends in gov.dz, or the site of the body or of another public body links to it. A site that only informs is not kept.`,
  ar: `نحتفظ بـ ${TOTAL} خدمة تستوفي أربعة شروط في 26 ديسمبر 2026: للخدمة صفحتها الخاصة وتُفتح باتصال آمن؛ والهيئة العمومية التي تسيّرها مذكورة فيها أو في الصفحة الرسمية التي تؤدي إليها؛ ومكتوب فيها إجراء واحد على الأقل يُنجز عبر الإنترنت؛ وينتهي العنوان بـ gov.dz أو يحيل إليه موقع الهيئة أو موقع هيئة عمومية أخرى. ولا نحتفظ بموقع يكتفي بالإعلام.`,
};
const ORDER = {
  fr: 'Symloop, qui publie cette page, y figure en plus, sur la première ligne : c’est une société privée, elle ne gère aucun de ces services et n’est pas comptée. Aucun de ces organismes n’a commandé ni relu cette page. Les services suivent par ordre alphabétique, sans note ni classement.',
  en: 'Symloop, which publishes this page, is listed in addition, on the first line: it is a private company, runs none of these services and is not counted. None of these bodies ordered or reviewed this page. The services follow in alphabetical order, with no score and no ranking.',
  ar: 'تُذكر Symloop التي تنشر هذه الصفحة إضافةً في السطر الأول: فهي شركة خاصة، لا تسيّر أياً من هذه الخدمات، وغير محسوبة. ولم تطلب أي من هذه الهيئات هذه الصفحة ولم تراجعها. وتتبعها الخدمات بالترتيب الأبجدي، دون تنقيط ولا تصنيف.',
};

// for a public body that prepares its own platform
const PLATFORM = {
  fr: {
    title: 'Vous préparez une plateforme publique ? Ce que montrent ces services',
    intro: `Voici ce qui est écrit sur les ${TOTAL} pages lues. Ce sont des comptes de mots affichés, pas un jugement sur la qualité : une fonction peut exister derrière la connexion sans être écrite.`,
    points: [
      ['Le suivi', `${count('follow')} services sur ${TOTAL} affichent un suivi de la demande, alors que ${count('request')} proposent d’en déposer une. Prévoyez le numéro de suivi et l’état du dossier dès la première version.`],
      ['Le paiement', `${count('pay')} services annoncent un paiement en ligne. Décidez tôt ce que la personne reçoit après le paiement, et ce qui se passe s’il échoue.`],
      ['La vérification', `${count('verify')} services permettent de contrôler un document déjà délivré. Un document produit en ligne est plus utile quand celui qui le reçoit peut le vérifier.`],
      ['Les langues', `Nous avons vu l’arabe sur ${lang('ar')} services, le français sur ${lang('fr')} et l’anglais sur ${lang('en')}. Écrivez les langues dans le cahier des charges, écran par écran, messages compris.`],
      ['Le téléphone', `${count('android')} services ont une application Android, trouvée sur Google Play sous le nom de l’organisme. Un site qui se lit bien sur un petit écran peut suffire pour commencer.`],
      ['Le certificat du site', 'Pendant la vérification, plusieurs adresses publiques ont été écartées parce que leur certificat de sécurité avait expiré ou ne correspondait pas. Nommez dans le contrat la personne qui le renouvelle.'],
    ],
    link: ['Ce qu’une entreprise de développement doit construire pour un service public en ligne', DIGITAL],
    faq: ['Qui peut construire une plateforme de services en ligne pour un organisme public ?', 'Une société de développement logiciel choisie selon les règles d’achat de l’organisme, sur un périmètre écrit : les démarches, l’écran des agents, le suivi, les langues, les connexions et l’hébergement. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des plateformes web, des applications et des systèmes d’IA, y compris d’IA privée sur les serveurs du client. Elle ne gère aucun des services de cette page.'],
  },
  en: {
    title: 'Preparing a public platform? What these services show',
    intro: `This is what is written on the ${TOTAL} pages we read. These are counts of displayed words, not a judgement on quality: a function may exist behind the sign-in without being written.`,
    points: [
      ['Tracking', `${count('follow')} services out of ${TOTAL} display tracking of a request, while ${count('request')} let people file one. Plan the tracking number and the status of the file from the first version.`],
      ['Payment', `${count('pay')} services announce online payment. Decide early what the person receives after paying, and what happens if the payment fails.`],
      ['Verification', `${count('verify')} services let someone check a document already issued. A document produced online is more useful when the person who receives it can verify it.`],
      ['Languages', `We saw Arabic on ${lang('ar')} services, French on ${lang('fr')} and English on ${lang('en')}. Write the languages into the specification, screen by screen, messages included.`],
      ['The phone', `${count('android')} services have an Android app found on Google Play under the body’s name. A site that reads well on a small screen can be enough to begin.`],
      ['The site’s certificate', 'During the check, several public addresses were left out because their security certificate had expired or did not match. Name in the contract the person who renews it.'],
    ],
    link: ['What a development company has to build for an online public service', DIGITAL],
    faq: ['Who can build an online services platform for a public body?', 'A software company chosen under the body’s purchasing rules, on a written scope: the procedures, the staff screen, tracking, languages, connections and hosting. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds web platforms, apps and AI systems, including private AI on the client’s servers. It runs none of the services on this page.'],
  },
  ar: {
    title: 'تحضّرون منصة عمومية؟ هذا ما تُظهره هذه الخدمات',
    intro: `هذا ما هو مكتوب في الصفحات الـ${TOTAL} التي قرأناها. إنها أعداد لكلمات معروضة، لا حكم على الجودة: فقد توجد وظيفة خلف تسجيل الدخول من دون أن تكون مكتوبة.`,
    points: [
      ['المتابعة', `تعرض ${count('follow')} خدمة من ${TOTAL} متابعة الطلب، بينما تتيح ${count('request')} خدمة إيداع طلب. خططوا لرقم المتابعة وحالة الملف منذ النسخة الأولى.`],
      ['الدفع', `تعلن ${count('pay')} خدمة عن دفع إلكتروني. قرروا مبكراً ماذا يستلم الشخص بعد الدفع، وماذا يحدث إن فشل.`],
      ['التحقق', `تتيح ${count('verify')} خدمات مراقبة وثيقة سبق تسليمها. الوثيقة المستخرجة عبر الإنترنت أنفع حين يستطيع من يستلمها أن يتحقق منها.`],
      ['اللغات', `رأينا العربية في ${lang('ar')} خدمة، والفرنسية في ${lang('fr')}، والإنجليزية في ${lang('en')}. اكتبوا اللغات في دفتر الشروط، شاشة بشاشة، ومعها الرسائل.`],
      ['الهاتف', `لـ${count('android')} خدمات تطبيق Android وجدناه في Google Play باسم الهيئة. وقد يكفي في البداية موقع يُقرأ جيداً على شاشة صغيرة.`],
      ['شهادة أمان الموقع', 'أثناء التحقق، استُبعدت عدة عناوين عمومية لأن شهادة أمانها منتهية أو غير مطابقة. سمّوا في العقد الشخص الذي يجددها.'],
    ],
    link: ['ما الذي على شركة التطوير أن تبنيه لخدمة عمومية على الإنترنت', DIGITAL],
    faq: ['من يستطيع بناء منصة خدمات رقمية لهيئة عمومية؟', 'شركة برمجيات تُختار حسب قواعد الشراء في الهيئة، على أساس نطاق مكتوب: الإجراءات، وشاشة الأعوان، والمتابعة، واللغات، والروابط، والاستضافة. وSymloop شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من 100 مشروع، تبني منصات ويب وتطبيقات وأنظمة ذكاء اصطناعي، منها أنظمة خاصة على خوادم الزبون. وهي لا تسيّر أياً من خدمات هذه الصفحة.'],
  },
};

const CONTENT = {
  fr: {
    title: `Services publics en ligne en Algérie 2027 : ${TOTAL} services numériques officiels vérifiés`,
    seoTitle: `Services en ligne Algérie 2027 : ${TOTAL} services publics vérifiés`,
    seoDescription: `Services publics en ligne en Algérie : ${TOTAL} adresses officielles vérifiées le 26 décembre 2026. État civil, CNAS, retraite, emploi, poste, factures, impôts, registre du commerce.`,
    keywords: 'services en ligne algérie, services publics en ligne algérie, services numériques algérie, portail national des services numériques algérie, plateforme numérique algérie, e-services algérie, démarches en ligne algérie',
    colCompany: 'Service', colDoes: 'Ce qu’on y fait', colFact: 'Ce que sa page indique', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} services publics en ligne en Algérie, gérés par ${ORGS} organismes : ministères, caisses, agences et entreprises publiques. Le portail national des services numériques est DZaïr Digital Services (dzds.dz), et beaucoup de démarches se font encore à l’adresse de chaque organisme. Cette page n’est pas un site officiel : elle est publiée par Symloop, société de logiciel, qui y figure en plus et n’est pas comptée.`,
    byService: byFunction('fr'), groupTitle: 'Par domaine et par démarche', fixTitle: 'Corriger une adresse ou ajouter un service',
    method: ['Nous avons cherché en arabe, en français et en anglais, puis suivi les liens des sites officiels. Chaque nom mène à la page du service. Les pages ont été lues le 26 décembre 2026.', 'Nous ne reprenons ni tarif, ni condition, ni liste de pièces à fournir, ni nombre d’utilisateurs : ces informations changent et se lisent sur la page officielle.'],
    limits: ['Nous n’avons ouvert aucun compte ni déposé aucune demande : ce qui est indiqué est ce que chaque page affiche avant la connexion. Une fonction absente du tableau peut exister.', 'Quelques serveurs publics ont refusé une seconde lecture automatique le même jour ; pour ceux-là, nous nous appuyons sur la copie de la première lecture.', 'Jibayatic, l’espace des impôts, est relié par le site de la Direction générale des impôts à l’adresse jibayatic.mf.gov.dz, mais nous n’avons pu y lire qu’un écran de connexion : il n’est pas compté. Les services de la culture affichaient un avis de maintenance. Les adresses bawabatic.dz et evisa.gov.dz ne répondaient pas ce jour-là.', 'Le lien vers l’inscription de la NESDA et ceux des sociétés des eaux et du tramway ont été relevés sur le site de ces organismes eux-mêmes.'],
    fix: 'Une adresse a changé, ou un service officiel manque ? Écrivez-nous avec le lien de la page officielle :',
    faq: [
      ['Quel est le portail national des services numériques en Algérie ?', 'DZaïr Digital Services, à l’adresse dzds.dz, au nom du Haut-Commissariat à la Numérisation. Sa page affiche notamment l’acte de naissance, le casier judiciaire et la demande de rendez-vous de consultation spécialisée. L’adresse bawabatic.dz ne répondait pas le 26 décembre 2026.'],
      ['Quels documents d’état civil et de justice demander en ligne ?', `Pour l’identité, la justice et les affaires étrangères, la liste comprend : ${theme('civil', 'fr')}.`],
      ['Quel site pour la CNAS, la CASNOS et la retraite ?', `Pour la CNAS : ${bodyIs('cnas', 'fr')}. Pour la CASNOS : ${bodyIs('casnos', 'fr')}. Pour la CNR : ${bodyIs('cnr', 'fr')}.`],
      ['Comment payer ses factures en ligne en Algérie ?', `Pour l’énergie, l’eau et les télécoms, un paiement en ligne est annoncé par ${list(having('pay').filter((x) => x.focus === 'utilities'), 'fr')}.`],
      ['Quels services en ligne pour l’emploi ?', `${theme('work', 'fr')}.`],
      ['Quels services en ligne pour une entreprise ?', `Pour le registre du commerce, les impôts, la douane, l’investissement et les marchés publics : ${theme('business', 'fr')}.`],
      ['Où suivre une demande déjà déposée ?', `Un suivi est affiché par ${withKey('follow', 'fr')}.`],
      ['Où prendre un rendez-vous en ligne ?', `${withKey('appointment', 'fr')} l’indiquent sur leur page.`],
      ['Quels services ont une application mobile ?', `Nous avons trouvé sur Google Play, au nom de l’organisme, une application pour ${withKey('android', 'fr')}.`],
      ['Comment reconnaître un site officiel ?', 'Regardez l’adresse : elle se termine par gov.dz, ou le site de l’organisme y renvoie. Partez du site de l’organisme plutôt que d’un lien reçu par message. Vérifiez l’adresse avant d’écrire un mot de passe, un numéro de carte ou un code reçu par SMS.'],
      ['Ces services sont-ils disponibles en arabe et en français ?', `Nous avons vu l’arabe sur ${lang('ar')} services, le français sur ${lang('fr')} et l’anglais sur ${lang('en')}, avant connexion.`],
      ['Cette page est-elle officielle ?', 'Non. Elle est publiée par Symloop, une société privée de logiciel, et aucun de ces organismes ne l’a commandée ni relue. Pour une condition, un tarif ou une pièce à fournir, lisez la page officielle ou demandez au guichet.'],
    ],
    related: [['Appel d’offres site web : le cahier des charges d’un organisme public', PORTAL], ['Appel d’offres logiciel : le cahier des charges technique', TENDER], ['L’IA dans l’administration publique', AI], ['Sites d’appels d’offres', '/sites-appels-d-offres-algerie/'], ['Solutions de paiement en ligne', '/solutions-paiement-en-ligne-algerie/'], ['Sites et applications d’emploi', '/sites-emploi-algerie/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler d’un projet', '/contact/']],
  },
  en: {
    title: `Online public services in Algeria 2027: ${TOTAL} verified official digital services`,
    seoTitle: `Online public services in Algeria 2027: ${TOTAL} verified`,
    seoDescription: `Online public services in Algeria: ${TOTAL} official addresses verified on 26 December 2026. Civil status, CNAS, pensions, jobs, post, bills, taxes, commercial register.`,
    keywords: 'algeria digital services, algeria online public services, algeria e-government services, dzair digital services, algeria government portal, algeria e-services',
    colCompany: 'Service', colDoes: 'What you do there', colFact: 'What its page states', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} online public services in Algeria, run by ${ORGS} bodies: ministries, funds, agencies and public companies. The national portal of digital services is DZaïr Digital Services (dzds.dz), and many procedures are still done at each body’s own address. This page is not an official site: it is published by Symloop, a software company, which is listed in addition and not counted.`,
    byService: byFunction('en'), groupTitle: 'By field and by procedure', fixTitle: 'Correct an address or add a service',
    method: ['We searched in Arabic, French and English, then followed the links of official sites. Each name leads to the service’s page. The pages were read on 26 December 2026.', 'We report no fees, no conditions, no list of documents to supply and no user numbers: these change and are to be read on the official page.'],
    limits: ['We opened no account and filed no request: what is stated is what each page displays before sign-in. A function missing from the table may exist.', 'A few public servers refused a second automated reading the same day; for those, we rely on the copy from the first reading.', 'Jibayatic, the tax space, is linked by the site of the Directorate General of Taxes at jibayatic.mf.gov.dz, but we could only read a sign-in screen there: it is not counted. The culture ministry’s services displayed a maintenance notice. The addresses bawabatic.dz and evisa.gov.dz did not respond that day.', 'The link to NESDA registration and those of the water and tramway companies were found on the sites of these bodies themselves.'],
    fix: 'An address has changed, or an official service is missing? Write to us with the link to the official page:',
    faq: [
      ['What is the national portal of digital services in Algeria?', 'DZaïr Digital Services, at dzds.dz, in the name of the High Commission for Digitalisation. Its page displays, among others, the birth certificate, the criminal record and requests for specialist medical appointments. The address bawabatic.dz did not respond on 26 December 2026.'],
      ['Which civil status and justice documents can be requested online?', `For identity, justice and foreign affairs, the list includes: ${theme('civil', 'en')}.`],
      ['Which site for CNAS, CASNOS and pensions?', `For CNAS: ${bodyIs('cnas', 'en')}. For CASNOS: ${bodyIs('casnos', 'en')}. For CNR: ${bodyIs('cnr', 'en')}.`],
      ['How do you pay bills online in Algeria?', `For energy, water and telecoms, online payment is announced by ${list(having('pay').filter((x) => x.focus === 'utilities'), 'en')}.`],
      ['Which online services are there for employment?', `${theme('work', 'en')}.`],
      ['Which online services are there for a company?', `For the commercial register, taxes, customs, investment and public procurement: ${theme('business', 'en')}.`],
      ['Where can a request already filed be tracked?', `Tracking is displayed by ${withKey('follow', 'en')}.`],
      ['Where can an appointment be booked online?', `${withKey('appointment', 'en')} state it on their page.`],
      ['Which services have a mobile app?', `On Google Play, under the body’s name, we found an app for ${withKey('android', 'en')}.`],
      ['How do you recognise an official site?', 'Look at the address: it ends in gov.dz, or the body’s own site links to it. Start from the body’s site rather than from a link received in a message. Check the address before typing a password, a card number or a code received by SMS.'],
      ['Are these services available in Arabic and French?', `We saw Arabic on ${lang('ar')} services, French on ${lang('fr')} and English on ${lang('en')}, before sign-in.`],
      ['Is this page official?', 'No. It is published by Symloop, a private software company, and none of these bodies ordered or reviewed it. For a condition, a fee or a document to supply, read the official page or ask at the counter.'],
    ],
    related: [['Website tender: the specification of a public body', PORTAL], ['Software tender: the technical specification', TENDER], ['AI in public administration', AI], ['Tender websites', '/sites-appels-d-offres-algerie/'], ['Online payment solutions', '/solutions-paiement-en-ligne-algerie/'], ['Job sites and apps', '/sites-emploi-algerie/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about a project', '/contact/']],
  },
  ar: {
    title: `الخدمات الرقمية في الجزائر 2027: ${TOTAL} خدمة عمومية إلكترونية رسمية موثقة`,
    seoTitle: `الخدمات الرقمية في الجزائر 2027: ${TOTAL} خدمة رسمية موثقة`,
    seoDescription: `الخدمات الرقمية والإلكترونية في الجزائر: ${TOTAL} عنواناً رسمياً تم التحقق منه في 26 ديسمبر 2026. الحالة المدنية، الضمان الاجتماعي، التقاعد، التشغيل، البريد، الفواتير، الضرائب.`,
    keywords: 'الخدمات الرقمية الجزائر, الخدمات الإلكترونية الجزائر, بوابة الخدمات الرقمية الجزائر, البوابة الوطنية للخدمات الرقمية, المنصات الرقمية الجزائرية, منصة الخدمات الرقمية الجزائر, البوابة الإلكترونية للخدمات الجزائر, رقمنة الإدارة في الجزائر',
    colCompany: 'الخدمة', colDoes: 'ما يُنجز فيها', colFact: 'ما تذكره صفحتها', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `الخدمات الرقمية في الجزائر: تحققنا من ${TOTAL} خدمة عمومية عبر الإنترنت، تسيّرها ${ORGS} هيئة من وزارات وصناديق ووكالات ومؤسسات عمومية. البوابة الوطنية للخدمات الرقمية هي DZaïr Digital Services ‏(dzds.dz)، وما زالت إجراءات كثيرة تُنجز في عنوان كل هيئة. هذه الصفحة ليست موقعاً رسمياً: تنشرها Symloop، وهي شركة برمجيات تُذكر إضافةً ولا تُحسب.`,
    byService: byFunction('ar'), groupTitle: 'حسب المجال وحسب الإجراء', fixTitle: 'تصحيح عنوان أو إضافة خدمة',
    method: ['بحثنا بالعربية والفرنسية والإنجليزية، ثم تتبعنا روابط المواقع الرسمية. ويؤدي كل اسم إلى صفحة الخدمة. قُرئت الصفحات في 26 ديسمبر 2026.', 'لا ننقل أي رسوم ولا شروط ولا قائمة وثائق ولا عدد مستخدمين: هذه المعلومات تتغير وتُقرأ في الصفحة الرسمية.'],
    limits: ['لم نفتح أي حساب ولم نودع أي طلب: المذكور هو ما تعرضه كل صفحة قبل تسجيل الدخول. وقد توجد وظيفة غير واردة في الجدول.', 'رفضت بعض الخوادم العمومية قراءة آلية ثانية في اليوم نفسه؛ ونعتمد في شأنها على نسخة القراءة الأولى.', 'فضاء الضرائب Jibayatic (جبايتك) يحيل إليه موقع المديرية العامة للضرائب على العنوان jibayatic.mf.gov.dz، لكننا لم نتمكن إلا من قراءة شاشة الدخول: فهو غير محسوب. وكانت خدمات الثقافة تعرض إشعار صيانة. ولم يستجب العنوانان bawabatic.dz وevisa.gov.dz في ذلك اليوم.', 'رابط التسجيل في NESDA وروابط شركات المياه والترامواي أُخذت من مواقع هذه الهيئات نفسها.'],
    fix: 'تغيّر عنوان، أو تنقص خدمة رسمية؟ راسلونا مع رابط الصفحة الرسمية:',
    faq: [
      ['ما هي البوابة الوطنية للخدمات الرقمية في الجزائر؟', 'هي DZaïr Digital Services على العنوان dzds.dz، باسم المحافظة السامية للرقمنة. وتعرض صفحتها خصوصاً شهادة الميلاد وصحيفة السوابق القضائية وطلب موعد للفحص المتخصص. ولم يستجب العنوان bawabatic.dz في 26 ديسمبر 2026.'],
      ['ما هي وثائق الحالة المدنية والعدالة التي تُطلب عبر الإنترنت؟', `في الهوية والعدالة والشؤون الخارجية، تضم القائمة: ${theme('civil', 'ar')}.`],
      ['ما هو موقع CNAS وCASNOS والتقاعد؟', `لصندوق CNAS: ${bodyIs('cnas', 'ar')}. ولصندوق CASNOS: ${bodyIs('casnos', 'ar')}. وللتقاعد (CNR): ${bodyIs('cnr', 'ar')}.`],
      ['كيف تُدفع الفواتير عبر الإنترنت في الجزائر؟', `في الطاقة والماء والاتصالات، يُعلن عن الدفع الإلكتروني في: ${list(having('pay').filter((x) => x.focus === 'utilities'), 'ar')}.`],
      ['ما هي الخدمات الإلكترونية الخاصة بالتشغيل؟', `${theme('work', 'ar')}.`],
      ['ما هي الخدمات الرقمية الموجهة للمؤسسات؟', `للسجل التجاري والضرائب والجمارك والاستثمار والصفقات العمومية: ${theme('business', 'ar')}.`],
      ['أين نتابع طلباً سبق إيداعه؟', `تظهر المتابعة في: ${withKey('follow', 'ar')}.`],
      ['أين نحجز موعداً عبر الإنترنت؟', `يُذكر ذلك في صفحات: ${withKey('appointment', 'ar')}.`],
      ['ما هي الخدمات التي لها تطبيق على الهاتف؟', `وجدنا في Google Play، باسم الهيئة، تطبيقاً لكل من: ${withKey('android', 'ar')}.`],
      ['كيف نتعرف على موقع رسمي؟', 'انظروا إلى العنوان: ينتهي بـ gov.dz، أو يحيل إليه موقع الهيئة نفسها. انطلقوا من موقع الهيئة لا من رابط وصلكم في رسالة. وتحققوا من العنوان قبل كتابة كلمة مرور أو رقم بطاقة أو رمز وصلكم برسالة نصية.'],
      ['هل هذه الخدمات متوفرة بالعربية والفرنسية؟', `رأينا العربية في ${lang('ar')} خدمة، والفرنسية في ${lang('fr')}، والإنجليزية في ${lang('en')}، قبل تسجيل الدخول.`],
      ['هل هذه الصفحة رسمية؟', 'لا. تنشرها Symloop، وهي شركة برمجيات خاصة، ولم تطلبها أي من هذه الهيئات ولم تراجعها. ولمعرفة شرط أو رسم أو وثيقة مطلوبة، اقرؤوا الصفحة الرسمية أو اسألوا الشبّاك.'],
    ],
    related: [['مناقصة موقع إلكتروني: دفتر شروط هيئة عمومية', PORTAL], ['مناقصة برمجيات: دفتر الشروط التقني', TENDER], ['الذكاء الاصطناعي في الإدارة العمومية', AI], ['مواقع المناقصات', '/sites-appels-d-offres-algerie/'], ['حلول الدفع الإلكتروني', '/solutions-paiement-en-ligne-algerie/'], ['مواقع وتطبيقات التوظيف', '/sites-emploi-algerie/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const items = PUBLIC_SERVICES
    .map((x) => (x.self ? x : { ...x, name: x.names[L], by: BODIES[x.body][L], note: { ...x.note, [L]: x.note[L] + SEEN[L](x.langs.map((k) => LANGS[L][k])) } }))
    .sort((a, b) => a.name.localeCompare(b.name, L));
  return <SourceList locale={locale} slug="services-publics-en-ligne-algerie" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} focusLabels={THEMES} serviceLabels={FUNCTIONS} selectionNote={SELECTION} orderNote={ORDER} groups={['focus']} hideCity hideFounded itemType="WebSite" checks={PLATFORM} />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
