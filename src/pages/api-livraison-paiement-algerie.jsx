// /api-livraison-paiement-algerie/ — source page: verified list of the APIs a website, an app or a software can connect to
// in Algeria (delivery, payment, SMS and top-up, public data), FR / EN / AR. Data: src/data/sources/algeria-apis.js.
// Every count covers only the APIs checked against the criteria; Symloop is listed in addition and not counted.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { APIS, VERIFIED_ON } from '../data/sources/algeria-apis';

const GUIDE = '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/';
const CHECKED = APIS.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و ${list[list.length - 1]}` : list[0]);
const has = (key, focus) => CHECKED.filter((x) => x.services.includes(key) && (!focus || x.focus === focus)).map((x) => x.name);
const kind = (key) => CHECKED.filter((x) => x.focus === key).map((x) => x.name);
const PUB = has('docpub'); const ASK = has('docask'); const HOOK = has('webhooks'); const TEST = has('test');
const DEL = kind('delivery'); const PAY = kind('payment');
const FOOTER = CHECKED.filter((x) => x.footer).length;

const KIND_LABELS = {
  fr: { builder: 'Développement et connexion', delivery: 'Livraison de colis', payment: 'Paiement en ligne', messaging: 'SMS et recharge mobile', data: 'Données publiques' },
  en: { builder: 'Development and integration', delivery: 'Parcel delivery', payment: 'Online payment', messaging: 'SMS and mobile top-up', data: 'Public data' },
  ar: { builder: 'التطوير والربط', delivery: 'توصيل الطرود', payment: 'الدفع الإلكتروني', messaging: 'الرسائل القصيرة وتعبئة الهاتف', data: 'البيانات العمومية' },
};
const FEATURE_LABELS = {
  fr: { custom: 'logiciels, sites et applications', docpub: 'documentation lisible sans compte', docask: 'API annoncée, référence non lue sans compte', test: 'mode test', webhooks: 'webhooks', create: 'créer un colis', track: 'suivre un colis', rates: 'lire les frais', coverage: 'zones desservies', label: 'étiquette', cancel: 'modifier ou annuler', pay_page: 'page de paiement', pay_link: 'lien de paiement', pay_status: 'état du paiement', transfer: 'transfert', sms: 'envoi de SMS', otp: 'code à usage unique', sms_status: 'état du SMS', airtime: 'recharge mobile', read: 'lecture de données', shopify: 'extension Shopify', woocommerce: 'extension WooCommerce' },
  en: { custom: 'software, websites and apps', docpub: 'documentation readable without an account', docask: 'API stated, reference not read without an account', test: 'test mode', webhooks: 'webhooks', create: 'create a parcel', track: 'track a parcel', rates: 'read the fees', coverage: 'areas served', label: 'label', cancel: 'edit or cancel', pay_page: 'payment page', pay_link: 'payment link', pay_status: 'payment status', transfer: 'transfer', sms: 'send SMS', otp: 'one-time code', sms_status: 'SMS status', airtime: 'mobile top-up', read: 'read data', shopify: 'Shopify plugin', woocommerce: 'WooCommerce plugin' },
  ar: { custom: 'برامج ومواقع وتطبيقات', docpub: 'وثائق تُقرأ دون حساب', docask: 'واجهة معلنة، ومرجع لم نقرأه دون حساب', test: 'وضع اختبار', webhooks: 'webhooks', create: 'إنشاء طرد', track: 'تتبع طرد', rates: 'قراءة الرسوم', coverage: 'المناطق المخدومة', label: 'ملصق', cancel: 'تعديل أو إلغاء', pay_page: 'صفحة دفع', pay_link: 'رابط دفع', pay_status: 'حالة الدفع', transfer: 'تحويل', sms: 'إرسال رسائل قصيرة', otp: 'رمز استعمال واحد', sms_status: 'حالة الرسالة', airtime: 'تعبئة الهاتف', read: 'قراءة بيانات', shopify: 'إضافة Shopify', woocommerce: 'إضافة WooCommerce' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} API qui remplissent quatre conditions le 29 décembre 2026 : le fournisseur écrit lui-même qu’une API existe, sur son site, sa documentation, son portail ou son dépôt de code officiel ; la page s’ouvre en connexion sécurisée et sans compte ; le service concerne l’Algérie ; une date de 2025 ou plus récente est visible. Symloop, qui publie cette page, y figure en plus : elle connecte ces services et n’est pas comptée.`,
  en: `We keep ${TOTAL} APIs that meet four conditions on 29 December 2026: the provider itself writes that an API exists, on its site, documentation, portal or official code repository; the page loads over a secure connection and without an account; the service covers Algeria; a date of 2025 or later is visible. Symloop, which publishes this page, is listed in addition: it connects these services and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} واجهة برمجية تستوفي أربعة شروط في 29 ديسمبر 2026: أن يكتب المزوّد بنفسه أن لديه واجهة برمجية، في موقعه أو وثائقه أو بوابته أو مستودع شيفرته الرسمي؛ وأن تُفتح الصفحة باتصال آمن ودون حساب؛ وأن تخص الخدمة الجزائر؛ وأن يظهر تاريخ من سنة 2025 أو بعدها. وتُذكر Symloop، التي تنشر هذه الصفحة، إضافةً إليها: فهي تربط هذه الخدمات وغير محسوبة.`,
};
const ORDER = {
  fr: 'Les API suivent par ordre alphabétique, sans note ni classement. Nous n’en avons appelé aucune : nous avons lu leurs pages.',
  en: 'The APIs follow in alphabetical order, with no score and no ranking. We called none of them: we read their pages.',
  ar: 'ترد الواجهات بالترتيب الأبجدي، دون تنقيط ولا تصنيف. ولم نستدعِ أياً منها: بل قرأنا صفحاتها.',
};

const CONTENT = {
  fr: {
    title: `API en Algérie 2027 : livraison, paiement et SMS, ${TOTAL} interfaces vérifiées avec leur documentation`,
    seoTitle: `API en Algérie 2027 : livraison, paiement, SMS (${TOTAL} vérifiées)`,
    seoDescription: `API de livraison, de paiement et de SMS en Algérie : ${TOTAL} interfaces vérifiées, documentation, mode test, webhooks. Yalidine, ZR Express, Chargily, SATIM.`,
    keywords: 'api algérie, api livraison algérie, api paiement algérie, api sms algérie, yalidine api, yalidine api documentation, zr express api, maystro api, ecotrack api, noest api, procolis api, chargily pay api, slickpay api, sofizpay api, satim api, api cib edahabia, webhook, واجهة برمجية الجزائر',
    colCompany: 'API', colDoes: 'Ce qu’on peut en lire et en faire', colFact: 'Ce que disent ses pages', countLabel: 'entrées (Symloop comprise)', fixTitle: 'Corriger ou ajouter une API',
    lead: `Pour connecter un site, une application ou un logiciel à un service en Algérie, nous avons vérifié ${TOTAL} API : ${DEL.length} pour la livraison, ${PAY.length} pour le paiement, ${kind('messaging').length} pour les SMS et la recharge mobile, et ${kind('data').length} pour les données publiques. ${PUB.length} ont une documentation lisible sans compte, dont ${join(has('docpub', 'delivery'), 'et')} pour la livraison, et ${join(['Chargily Pay', 'SlickPay', 'SofizPay', 'Guiddini Pay', 'OneClickDz'], 'et')} pour le paiement. Symloop, qui publie cette page, y figure en plus et n’est pas comptée.`,
    groupTitle: 'Par usage et par fonction',
    byService: [['Documentation lisible sans compte', 'docpub'], ['API annoncée, référence non lue sans compte', 'docask'], ['Mode test', 'test'], ['Webhooks', 'webhooks'], ['Créer un colis', 'create'], ['Suivre un colis', 'track'], ['Lire les frais de livraison', 'rates'], ['Lien de paiement', 'pay_link'], ['Page de paiement', 'pay_page'], ['Recharge mobile', 'airtime'], ['Extension WooCommerce', 'woocommerce'], ['Extension Shopify', 'shopify']],
    method: [
      'Une API est une porte pour les programmes : votre logiciel demande, le service répond, sans que personne ne recopie. Un webhook est l’inverse : le service prévient votre logiciel quand quelque chose change.',
      'Nous avons cherché avec des mots simples, comme « yalidine api documentation », « api livraison algérie », « satim api » et « chargily pay api ». Un article, un forum ou un paquet écrit par un tiers a pu donner un nom, jamais établir un fait. Nous avons lu les pages des fournisseurs le 29 décembre 2026.',
      'Les fonctions sont celles que les pages écrivent. Nous n’avons créé aucun compte, utilisé aucune clé et appelé aucune API. Nous ne reprenons ni tarif, ni commission, ni volume, ni nombre de clients.',
      'Pour les SMS, cette page se limite aux fournisseurs algériens ; les fournisseurs internationaux sont dans notre liste des API SMS.',
    ],
    limits: [
      'Une documentation publique ne prouve pas que l’API répond bien. Essayez-la avec un compte de test avant de signer quoi que ce soit.',
      `Pour ${ASK.length} services, le site annonce une API mais nous n’avons pas pu lire de référence technique sans compte ni demande : ${join(ASK, 'et')}. Demandez-la avant de choisir.`,
      `Pour ${FOOTER} services, la date de 2025 ou plus récente est seulement l’année en bas de page, qui peut changer toute seule.`,
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister. Les documentations changent : relisez la page du fournisseur le jour où vous commencez.',
      'Une société absente de cette page peut avoir une API réservée à ses clients. La foire aux questions dit ce que nous avons vu pour les noms les plus cherchés.',
    ],
    fix: 'Une information est fausse, ou votre API manque ? Écrivez-nous avec le lien de la page qui la décrit, nous corrigeons :',
    faq: [
      ['Yalidine a-t-elle une API ?', 'Des outils tiers, dont dzship, disent s’y connecter, mais nous n’avons pas pu le lire à la source. L’adresse de documentation que nous avons trouvée, sur yalidine.app, affiche une vérification de sécurité que nous n’avons pas contournée, et les pages publiques lues ne parlent pas d’API. Si vous êtes client, cherchez une rubrique développeur dans votre espace, ou demandez à votre agence l’identifiant, la clé et la documentation. Même constat pour Guepex.'],
      ['Quelles sociétés de livraison ont une API en Algérie ?', `Ces ${DEL.length} services l’écrivent : ${join(DEL, 'et')}. Deux ne sont pas des transporteurs : Ecotrack est un logiciel utilisé par des sociétés de livraison, et dzship est une interface tierce placée devant plusieurs d’entre elles.`],
      ['Et NOEST, Procolis, Anderson, DHD ou Zimou Express ?', 'Les pages publiques que nous avons ouvertes ne mentionnent pas d’API, et celles de Procolis et de Zimou Express se limitent à une connexion. Cela ne prouve pas qu’il n’y en a pas : demandez-le à votre contact, et demandez à voir la documentation. Sur le site de DHD, le lien de connexion mène à Ecotrack.'],
      ['Quelle API de paiement accepte CIB et Edahabia ?', `Ces services l’écrivent dans leurs pages : ${join(['ALPAY', 'Appibase', 'Chargily Pay', 'Guiddini Pay', 'OneClickDz', 'PayPart', 'SofizPay'], 'et')}. SlickPay décrit une redirection vers la page de paiement de SATIM. Comparez surtout trois points : le mode test, la façon dont votre logiciel apprend qu’un paiement est passé, et ce qui arrive quand le client ferme la page.`],
      ['SATIM a-t-elle une API ouverte aux développeurs ?', 'Pas en libre lecture, d’après les pages lues. SATIM décrit une demande sur le portail CIB Web du GIE Monétique, puis des tests techniques d’intégration. CIB Web liste huit étapes en ligne pour un module de paiement qui n’est pas encore référencé ; l’une d’elles est la récupération des API et l’ouverture d’une période de tests. Avec un module déjà référencé, la page en liste quatre.'],
      ['Faut-il passer par SATIM directement ou par une passerelle ?', 'En direct, vous suivez les étapes du GIE Monétique et vous construisez votre module ou vous en prenez un déjà référencé. Avec une passerelle, vous branchez son API, déjà documentée, et c’est elle qui parle à la monétique. Le premier chemin donne plus de contrôle, le second demande moins de développement. Demandez dans les deux cas au nom de qui l’argent arrive.'],
      ['Quelles API ont un mode test ?', `Les pages de ${TEST.length} services citent un mode, une clé ou un serveur de test : ${join(TEST, 'et')}. Pour les autres, demandez comment créer un faux colis ou envoyer un message d’essai sans toucher à vos vraies données.`],
      ['Quelles API envoient des webhooks ?', `${HOOK.length} services les décrivent ou les annoncent : ${join(HOOK, 'et')}. Guiddini Pay écrit qu’il n’en a pas, et OneClickDz les annonce pour plus tard : dans ces cas, votre logiciel pose lui-même la question, à intervalles réguliers.`],
      ['Djezzy, Ooredoo et Mobilis ont-ils une API ?', `Les pages professionnelles que nous avons pu lire n’en parlent pas, et l’une des adresses de Mobilis a refusé notre lecture. Pour recharger une ligne depuis un logiciel, ${join(has('airtime'), 'et')} décrivent cette fonction. Pour envoyer des SMS, voyez notre liste des API SMS.`],
      ['Où trouver une API pour ma boutique Shopify ou WooCommerce ?', `Une extension WooCommerce est citée par ${join(has('woocommerce'), 'et')}. Pour Shopify, ${join(has('shopify'), 'et')} l’écrivent. Avant d’installer, regardez la date de la dernière mise à jour et gardez une copie de votre boutique.`],
      ['Peut-on relier plusieurs transporteurs à une seule application ?', 'Oui. Il y a deux façons : écrire une connexion par transporteur, derrière un écran commun, ou passer par une interface qui en regroupe plusieurs. La seconde va plus vite, mais vos identifiants passent alors par un intermédiaire. Lisez ce qu’il en fait, et gardez la possibilité de changer.'],
      ['Comment protéger une clé d’API ?', 'Gardez-la sur le serveur, jamais dans l’application mobile ni dans la page du site : tout ce qui est installé chez le client peut être lu. Prenez une clé de test et une clé réelle, et changez-les quand quelqu’un quitte l’équipe. Vérifiez la signature de chaque webhook ; la documentation de ZR Express le demande. L’OWASP publie une liste des dix risques des API, édition 2023.'],
      ['Que faire si le service n’a pas d’API ?', 'Demandez un export régulier en fichier Excel ou CSV : un programme peut le lire tout seul. Sinon, gardez une saisie, mais une seule fois, dans un écran qui prépare le reste. Évitez les robots qui cliquent à votre place dans un site : ils cassent au premier changement d’écran. Notre guide sur les connexions entre logiciels détaille ces cas.'],
      ['Qui peut connecter ces API à mon site ou à mon application ?', 'Une équipe de développement. Symloop, à Alger et à Sétif, construit des logiciels, des sites et des applications iOS et Android reliés à des services de livraison, de paiement et de SMS, avec un périmètre écrit avant de commencer, une démonstration toutes les deux semaines, et le code et les comptes à votre nom.'],
      ['Comment ajouter mon API à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui la décrit. L’ajout est gratuit.'],
    ],
    related: [['Relier un logiciel existant : API, webhooks, exports (guide)', GUIDE], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['API SMS en Algérie', '/api-sms-algerie/'], ['Solutions de paiement en ligne', '/solutions-paiement-en-ligne-algerie/'], ['Sociétés de livraison de colis', '/societes-livraison-colis-algerie/'], ['Créer une boutique en ligne', '/creer-boutique-en-ligne-algerie/'], ['Liste des 69 wilayas : codes, Excel et JSON', '/liste-69-wilayas-algerie-codes-excel-json/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `APIs in Algeria 2027: delivery, payment and SMS, ${TOTAL} verified interfaces with their documentation`,
    seoTitle: `APIs in Algeria 2027: delivery, payment, SMS (${TOTAL} verified)`,
    seoDescription: `Delivery, payment and SMS APIs in Algeria: ${TOTAL} verified interfaces, documentation, test mode, webhooks. Yalidine, ZR Express, Chargily Pay, SATIM.`,
    keywords: 'algeria api, delivery api algeria, payment api algeria, sms api algeria, yalidine api, yalidine api documentation, zr express api documentation, maystro delivery api, ecotrack api, noest express api, chargily pay api, slickpay api, sofizpay api, satim api documentation, cib edahabia api, algeria payment gateway api',
    colCompany: 'API', colDoes: 'What can be read and done', colFact: 'What its pages say', countLabel: 'entries (Symloop included)', fixTitle: 'Correct or add an API',
    lead: `To connect a website, an app or business software to a service in Algeria, we checked ${TOTAL} APIs: ${DEL.length} for delivery, ${PAY.length} for payment, ${kind('messaging').length} for SMS and mobile top-up, and ${kind('data').length} for public data. ${PUB.length} have documentation readable without an account, including ${join(has('docpub', 'delivery'), 'and')} for delivery, and ${join(['Chargily Pay', 'SlickPay', 'SofizPay', 'Guiddini Pay', 'OneClickDz'], 'and')} for payment. Symloop, which publishes this page, is listed in addition and is not counted.`,
    groupTitle: 'By use and by function',
    byService: [['Documentation readable without an account', 'docpub'], ['API stated, reference not read without an account', 'docask'], ['Test mode', 'test'], ['Webhooks', 'webhooks'], ['Create a parcel', 'create'], ['Track a parcel', 'track'], ['Read delivery fees', 'rates'], ['Payment link', 'pay_link'], ['Payment page', 'pay_page'], ['Mobile top-up', 'airtime'], ['WooCommerce plugin', 'woocommerce'], ['Shopify plugin', 'shopify']],
    method: [
      'An API is a door for programs: your software asks, the service answers, and nobody retypes anything. A webhook is the reverse: the service tells your software when something changes.',
      'We searched with plain words such as “yalidine api documentation”, “api livraison algérie”, “satim api” and “chargily pay api”. An article, a forum or a package written by a third party may have given us a name, never established a fact. We read the providers’ pages on 29 December 2026.',
      'The functions are the ones the pages state. We created no account, used no key and called no API. We do not repeat prices, commissions, volumes or numbers of clients.',
      'For SMS, this page covers Algerian providers only; international providers are in our list of SMS APIs.',
    ],
    limits: [
      'Public documentation does not prove that the API works well. Try it with a test account before you sign anything.',
      `For ${ASK.length} services, the site states an API but we could not read a technical reference without an account or a request: ${join(ASK, 'and')}. Ask for it before you choose.`,
      `For ${FOOTER} services, the date of 2025 or later is only the year in the page footer, which can change by itself.`,
      'A function missing from the table was not written on the pages we read; it may exist. Documentation changes: reread the provider’s page on the day you start.',
      'A company missing from this page may have an API reserved for its clients. The questions below say what we saw for the names people search for most.',
    ],
    fix: 'Is something wrong, or is your API missing? Write to us with the link to the page that describes it and we will correct it:',
    faq: [
      ['Does Yalidine have an API?', 'Third-party tools, dzship among them, say they connect to it, but we could not read this at the source. The documentation address we found, on yalidine.app, shows a security check that we did not bypass, and the public pages we read do not mention an API. If you are a client, look for a developer section in your account, or ask your agency for the ID, the key and the documentation. The same applies to Guepex.'],
      ['Which delivery companies in Algeria have an API?', `These ${DEL.length} services state one: ${join(DEL, 'and')}. Two are not carriers: Ecotrack is software used by delivery companies, and dzship is a third-party interface placed in front of several of them.`],
      ['What about NOEST, Procolis, Anderson, DHD or Zimou Express?', 'The public pages we opened do not mention an API, and those of Procolis and Zimou Express are only a login screen. That does not prove there is none: ask your contact, and ask to see the documentation. On the DHD site, the login link leads to Ecotrack.'],
      ['Which payment API accepts CIB and Edahabia cards?', `These services state it on their pages: ${join(['ALPAY', 'Appibase', 'Chargily Pay', 'Guiddini Pay', 'OneClickDz', 'PayPart', 'SofizPay'], 'and')}. SlickPay describes a redirect to the SATIM payment page. Compare three points above all: the test mode, how your software learns that a payment went through, and what happens when the customer closes the page.`],
      ['Does SATIM have an API open to developers?', 'Not one that is open to read, according to the pages we read. SATIM describes a request on the CIB Web portal of GIE Monétique, then technical integration tests. CIB Web lists eight online steps for a payment module that is not yet referenced; one of them is receiving the APIs and opening a test period. With a module that is already referenced, the page lists four.'],
      ['Should you connect to SATIM directly or through a gateway?', 'Directly, you follow the steps of GIE Monétique and either build your own module or take one that is already referenced. With a gateway, you connect to its API, which is already documented, and the gateway talks to the card network. The first path gives more control, the second needs less development. In both cases, ask in whose name the money arrives.'],
      ['Which APIs have a test mode?', `The pages of ${TEST.length} services mention a test mode, key or server: ${join(TEST, 'and')}. For the others, ask how to create a dummy parcel or send a trial message without touching your real data.`],
      ['Which APIs send webhooks?', `${HOOK.length} services describe or state them: ${join(HOOK, 'and')}. Guiddini Pay writes that it has none, and OneClickDz announces them for later: in those cases your software asks the question itself, at regular intervals.`],
      ['Do Djezzy, Ooredoo and Mobilis have an API?', `The business pages we could read do not mention one, and one of the Mobilis addresses refused our visit. To top up a line from your software, ${join(has('airtime'), 'and')} describe this function. To send SMS, see our list of SMS APIs.`],
      ['Where can I find a plugin for my Shopify or WooCommerce store?', `A WooCommerce plugin is mentioned by ${join(has('woocommerce'), 'and')}. For Shopify, ${join(has('shopify'), 'and')} state one. Before you install it, look at the date of the last update and keep a copy of your store.`],
      ['Can one application connect to several carriers?', 'Yes. There are two ways: write one connection per carrier behind a shared screen, or go through an interface that groups several. The second is faster, but your credentials then pass through an intermediary. Read what it does with them, and keep the option to change.'],
      ['How do you protect an API key?', 'Keep it on the server, never in the mobile app or in the web page: anything installed on the customer’s side can be read. Use one test key and one live key, and change them when somebody leaves the team. Check the signature of every webhook; the ZR Express documentation asks for it. OWASP publishes a list of the ten main API risks, 2023 edition.'],
      ['What if the service has no API?', 'Ask for a regular export as an Excel or CSV file: a program can read it by itself. Otherwise keep the typing, but only once, in a screen that prepares the rest. Avoid robots that click through a website for you: they break at the first change of screen. Our guide on connecting software covers these cases.'],
      ['Who can connect these APIs to my website or app?', 'A development team. Symloop, in Algiers and Sétif, builds software, websites and iOS and Android apps connected to delivery, payment and SMS services, with a written scope before starting, a demo every two weeks, and the code and accounts in your name.'],
      ['How do I add my API to this list?', 'Write to contact@symloop.com with the link to the page that describes it. Adding it is free.'],
    ],
    related: [['Connecting existing software: APIs, webhooks, exports (guide)', GUIDE], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['SMS APIs in Algeria', '/api-sms-algerie/'], ['Online payment solutions', '/solutions-paiement-en-ligne-algerie/'], ['Parcel delivery companies', '/societes-livraison-colis-algerie/'], ['Creating an online store', '/creer-boutique-en-ligne-algerie/'], ['List of the 69 wilayas: codes, Excel and JSON', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `الواجهات البرمجية (API) في الجزائر 2027: التوصيل والدفع والرسائل القصيرة، ${TOTAL} واجهة موثقة مع وثائقها`,
    seoTitle: `الواجهات البرمجية API في الجزائر 2027: التوصيل والدفع و SMS`,
    seoDescription: `واجهات API للتوصيل والدفع والرسائل القصيرة في الجزائر: ${TOTAL} واجهة موثقة، الوثائق ووضع الاختبار و webhooks. Yalidine و ZR Express و Chargily و SATIM.`,
    keywords: 'واجهة برمجية الجزائر, API الجزائر, ربط متجر إلكتروني بشركة توصيل, API التوصيل الجزائر, API الدفع الإلكتروني الجزائر, API الرسائل القصيرة الجزائر, yalidine api, zr express api, chargily pay api, satim api, الدفع ببطاقة الذهبية API, ربط الموقع ببطاقة CIB',
    colCompany: 'الواجهة', colDoes: 'ما يمكن قراءته وفعله', colFact: 'ما تقوله صفحاتها', countLabel: 'مدخلاً (مع Symloop)', fixTitle: 'تصحيح أو إضافة واجهة',
    lead: `لربط موقع أو تطبيق أو برنامج بخدمة في الجزائر، تحققنا من ${TOTAL} واجهة برمجية (API). عدد واجهات التوصيل: ${DEL.length}. وعدد واجهات الدفع: ${PAY.length}. وعدد واجهات الرسائل القصيرة وتعبئة الهاتف: ${kind('messaging').length}. وواجهات البيانات العمومية: ${kind('data').length}. وعدد التي تُقرأ وثائقها دون حساب: ${PUB.length}، منها ${joinAr(has('docpub', 'delivery'))} للتوصيل، و ${joinAr(['Chargily Pay', 'SlickPay', 'SofizPay', 'Guiddini Pay', 'OneClickDz'])} للدفع. وتُذكر Symloop، التي تنشر هذه الصفحة، إضافةً إليها وغير محسوبة.`,
    groupTitle: 'حسب الاستعمال وحسب الوظيفة',
    byService: [['وثائق تُقرأ دون حساب', 'docpub'], ['واجهة معلنة، ومرجع لم نقرأه دون حساب', 'docask'], ['وضع اختبار', 'test'], ['إشعارات تلقائية (webhooks)', 'webhooks'], ['إنشاء طرد', 'create'], ['تتبع طرد', 'track'], ['قراءة رسوم التوصيل', 'rates'], ['رابط دفع', 'pay_link'], ['صفحة دفع', 'pay_page'], ['تعبئة الهاتف', 'airtime'], ['إضافة WooCommerce', 'woocommerce'], ['إضافة Shopify', 'shopify']],
    method: [
      'الواجهة البرمجية (API) باب مخصص للبرامج: برنامجكم يسأل والخدمة تجيب، دون أن يعيد أحد كتابة شيء. أما webhook فهو العكس: الخدمة هي التي تُخبر برنامجكم عندما يتغير شيء.',
      'بحثنا بكلمات بسيطة مثل «yalidine api documentation» و«api livraison algérie» و«satim api» و«chargily pay api». وقد يعطينا مقال أو منتدى أو حزمة كتبها طرف ثالث اسماً، لكنه لا يُثبت معلومة. وقرأنا صفحات المزوّدين في 29 ديسمبر 2026.',
      'الوظائف هي المكتوبة في الصفحات. لم ننشئ أي حساب، ولم نستعمل أي مفتاح، ولم نستدعِ أي واجهة. ولا ننقل أسعاراً ولا عمولات ولا أحجاماً ولا عدد زبائن.',
      'بالنسبة إلى الرسائل القصيرة، تقتصر هذه الصفحة على المزوّدين الجزائريين؛ أما المزوّدون الدوليون فهم في قائمتنا الخاصة بواجهات SMS.',
    ],
    limits: [
      'وجود وثائق عمومية لا يثبت أن الواجهة تعمل جيداً. جرّبوها بحساب اختبار قبل توقيع أي شيء.',
      `خدمات يعلن موقعها عن واجهة برمجية، لكننا لم نتمكن من قراءة مرجع تقني لها دون حساب أو طلب: ${joinAr(ASK)}. اطلبوه قبل الاختيار.`,
      `عدد الخدمات التي لا يظهر لها تاريخ حديث إلا في سنة أسفل الصفحة: ${FOOTER}. وقد تتغير هذه السنة تلقائياً.`,
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة. والوثائق تتغير: أعيدوا قراءة صفحة المزوّد يوم تبدؤون.',
      'قد تكون لشركة غير مذكورة هنا واجهة مخصصة لزبائنها. وتقول الأسئلة أدناه ما رأيناه بشأن الأسماء الأكثر بحثاً.',
    ],
    fix: 'معلومة خاطئة أو واجهتكم غير مدرجة؟ راسلونا مع رابط الصفحة التي تصفها، ونصحّح:',
    faq: [
      ['هل لدى Yalidine واجهة برمجية (API)؟', 'تقول أدوات طرف ثالث، منها dzship، إنها ترتبط بها، لكننا لم نتمكن من قراءة ذلك في المصدر. فعنوان الوثائق الذي وجدناه على yalidine.app يعرض تحققاً أمنياً لم نتجاوزه، والصفحات العمومية التي قرأناها لا تذكر واجهة برمجية. إذا كنتم زبائن، فابحثوا عن قسم المطورين في حسابكم، أو اطلبوا من وكالتكم المعرّف والمفتاح والوثائق. والأمر نفسه بالنسبة إلى Guepex.'],
      ['ما هي شركات التوصيل التي لها واجهة برمجية في الجزائر؟', `الخدمات التي تكتب ذلك: ${joinAr(DEL)}. واثنتان منها ليستا ناقلين: Ecotrack برنامج تستعمله شركات توصيل، و dzship واجهة طرف ثالث موضوعة أمام عدد منها.`],
      ['وماذا عن NOEST و Procolis و Anderson و DHD و Zimou Express؟', 'الصفحات العمومية التي فتحناها لا تذكر واجهة برمجية، وصفحات Procolis و Zimou Express تقتصر على شاشة دخول. وهذا لا يثبت عدم وجودها: اسألوا من تتعاملون معه، واطلبوا رؤية الوثائق. وفي موقع DHD، يقود رابط الدخول إلى Ecotrack.'],
      ['ما هي واجهة الدفع التي تقبل بطاقة CIB والذهبية؟', `الخدمات التي تكتب ذلك في صفحاتها: ${joinAr(['ALPAY', 'Appibase', 'Chargily Pay', 'Guiddini Pay', 'OneClickDz', 'PayPart', 'SofizPay'])}. وتصف SlickPay توجيهاً إلى صفحة الدفع لدى SATIM. قارنوا خاصةً ثلاث نقاط: وضع الاختبار، وكيف يعلم برنامجكم أن الدفع تم، وماذا يحدث عندما يغلق الزبون الصفحة.`],
      ['هل لدى SATIM واجهة برمجية مفتوحة للمطورين؟', 'ليست مفتوحة للقراءة، بحسب الصفحات التي قرأناها. تصف SATIM طلباً على بوابة CIB Web التابعة لـ GIE Monétique، ثم اختبارات تقنية للربط. وتذكر CIB Web ثماني مراحل عبر الإنترنت لوحدة دفع غير مرجعية بعد، من بينها استلام الواجهات البرمجية وفتح فترة اختبار. أما مع وحدة دفع مرجعية من قبل، فتذكر الصفحة أربع مراحل.'],
      ['هل نرتبط بـ SATIM مباشرةً أم عبر بوابة دفع؟', 'مباشرةً، تتبعون مراحل GIE Monétique وتبنون وحدة الدفع أو تأخذون وحدة مرجعية من قبل. وعبر بوابة دفع، تربطون واجهتها الموثقة، وهي التي تتخاطب مع شبكة البطاقات. الطريق الأول يعطي تحكماً أكبر، والثاني يتطلب تطويراً أقل. وفي الحالتين اسألوا: باسم من يصل المال؟'],
      ['ما هي الواجهات التي لها وضع اختبار؟', `الخدمات التي تذكر صفحاتها وضع اختبار أو مفتاحاً أو خادماً للاختبار: ${joinAr(TEST)}. وبالنسبة إلى غيرها، اسألوا كيف تنشئون طرداً وهمياً أو ترسلون رسالة تجريبية دون المساس ببياناتكم الحقيقية.`],
      ['ما هي الواجهات التي ترسل webhooks؟', `الخدمات التي تصفها أو تعلن عنها: ${joinAr(HOOK)}. وتكتب Guiddini Pay أنه لا يوجد لديها webhook، وتعلن OneClickDz أنها ستأتي لاحقاً: في هذه الحالات يطرح برنامجكم السؤال بنفسه على فترات منتظمة.`],
      ['هل لدى Djezzy و Ooredoo و Mobilis واجهة برمجية؟', `الصفحات المهنية التي تمكنا من قراءتها لا تذكرها، ورفض أحد عناوين Mobilis زيارتنا. ولتعبئة خط هاتفي من برنامج، تصف هذه الوظيفةَ الخدماتُ التالية: ${joinAr(has('airtime'))}. ولإرسال الرسائل القصيرة، انظروا قائمتنا الخاصة بواجهات SMS.`],
      ['أين أجد إضافة لمتجري على Shopify أو WooCommerce؟', `الخدمات التي تذكر إضافة WooCommerce: ${joinAr(has('woocommerce'))}. والتي تذكر Shopify: ${joinAr(has('shopify'))}. قبل التثبيت، انظروا إلى تاريخ آخر تحديث واحتفظوا بنسخة من متجركم.`],
      ['هل يمكن ربط عدة شركات توصيل بتطبيق واحد؟', 'نعم، وهناك طريقتان: كتابة ربط لكل شركة خلف شاشة مشتركة، أو المرور عبر واجهة تجمع عدداً منها. الثانية أسرع، لكن بيانات حسابكم تمر حينها عبر وسيط. اقرؤوا ماذا يفعل بها، واحتفظوا بإمكانية التغيير.'],
      ['كيف نحمي مفتاح الواجهة البرمجية؟', 'احتفظوا به على الخادم، لا في تطبيق الهاتف ولا في صفحة الموقع: فكل ما يُثبَّت عند الزبون يمكن قراءته. استعملوا مفتاحاً للاختبار وآخر حقيقياً، وغيّروهما عندما يغادر شخص الفريق. وتحققوا من توقيع كل webhook، كما تطلب وثائق ZR Express. وتنشر OWASP قائمة بأهم عشرة مخاطر للواجهات البرمجية، طبعة 2023.'],
      ['ماذا نفعل إذا لم تكن للخدمة واجهة برمجية؟', 'اطلبوا تصديراً منتظماً في ملف Excel أو CSV: يستطيع برنامج أن يقرأه وحده. وإلا فاحتفظوا بالإدخال اليدوي، لكن مرة واحدة فقط، في شاشة تحضّر الباقي. وتجنبوا الروبوتات التي تضغط بدلاً منكم داخل موقع: فهي تتعطل عند أول تغيير في الشاشة. ويفصّل دليلنا عن ربط البرامج هذه الحالات.'],
      ['من يستطيع ربط هذه الواجهات بموقعي أو تطبيقي؟', 'فريق تطوير. تبني Symloop، في الجزائر العاصمة وسطيف، برامج ومواقع وتطبيقات iOS و Android مرتبطة بخدمات التوصيل والدفع والرسائل القصيرة، بنطاق مكتوب قبل البدء، وعرض توضيحي كل أسبوعين، والشيفرة والحسابات باسمكم.'],
      ['كيف أضيف واجهتي إلى هذه القائمة؟', 'اكتبوا إلى contact@symloop.com مع رابط الصفحة التي تصفها. الإضافة مجانية.'],
    ],
    related: [['ربط برنامج موجود: API و webhooks والتصدير (دليل)', GUIDE], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['واجهات SMS في الجزائر', '/api-sms-algerie/'], ['حلول الدفع الإلكتروني', '/solutions-paiement-en-ligne-algerie/'], ['شركات توصيل الطرود', '/societes-livraison-colis-algerie/'], ['إنشاء متجر إلكتروني', '/creer-boutique-en-ligne-algerie/'], ['قائمة ولايات الجزائر الـ69 وأرقامها', '/liste-69-wilayas-algerie-codes-excel-json/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['حدّثونا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="api-livraison-paiement-algerie" content={CONTENT} items={APIS} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} orderNote={ORDER} groups={['focus']} itemType="SoftwareApplication" hideFounded hideCity wrapNames />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
