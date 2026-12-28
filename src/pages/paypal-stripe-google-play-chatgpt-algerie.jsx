// /paypal-stripe-google-play-chatgpt-algerie/ — source page: what the official pages of international services
// (payment, app stores, AI, cloud, advertising) say about Algeria (FR / EN / AR).
// Data: src/data/sources/international-services-algeria.js. Counts are computed from the data; Symloop is listed
// in addition and not counted.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { INTL_SERVICES, NOT_READ, VERIFIED_ON } from '../data/sources/international-services-algeria';

const SAAS = '/blog/lancer-un-saas-en-algerie-2027-abonnement-paiement-calendrier/';
const ANDROID = '/blog/creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play/';
const IPHONE = '/blog/creer-une-application-iphone-algerie-2027-ecran-verrouille-widget-face-id-testflight-app-store/';
const AGENT = '/blog/creer-un-agent-ia-algerie-2027-fiche-de-poste-outils-droits-tests-claude-chatgpt-copilot-n8n/';

const CHECKED = INTL_SERVICES.filter((x) => !x.self);
const M = CHECKED.length;
const st = (status, focus) => CHECKED.filter((x) => x.status === status && (!focus || x.focus === focus)).map((x) => x.name);
const NAMED = st('named').length; const PARTIAL = st('partial').length; const ABSENT = st('absent').length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);

const KIND = {
  fr: { builder: 'Société de logiciel', money: 'Envoyer, recevoir, encaisser', mor: 'Vendre un logiciel ou des fichiers', wallet: 'Payer avec son téléphone', stores: 'Magasins d’applications', ai: 'Intelligence artificielle', cloud: 'Cloud et hébergement', audience: 'Boutique, publicité, audience', blocks: 'Cartes et SMS dans une application' },
  en: { builder: 'Software company', money: 'Send, receive, take payments', mor: 'Sell software or files', wallet: 'Pay with a phone', stores: 'App stores', ai: 'Artificial intelligence', cloud: 'Cloud and hosting', audience: 'Store, advertising, audience', blocks: 'Maps and SMS inside an app' },
  ar: { builder: 'شركة برمجيات', money: 'الإرسال والاستقبال والتحصيل', mor: 'بيع برنامج أو ملفات', wallet: 'الدفع بالهاتف', stores: 'متاجر التطبيقات', ai: 'الذكاء الاصطناعي', cloud: 'السحابة والاستضافة', audience: 'المتجر والإعلان والجمهور', blocks: 'الخرائط وSMS داخل تطبيق' },
};
const STATUS = {
  fr: { builds: 'construit des logiciels, plateformes et applications', s_named: 'Algérie citée', s_partial: 'Réponse partielle', s_absent: 'Algérie non incluse' },
  en: { builds: 'builds software, platforms and apps', s_named: 'Algeria named', s_partial: 'Partial answer', s_absent: 'Algeria not included' },
  ar: { builds: 'تبني البرمجيات والمنصات والتطبيقات', s_named: 'الجزائر مذكورة', s_partial: 'جواب جزئي', s_absent: 'الجزائر غير مشمولة' },
};
// the "status" column shows the status alone; the use is in the note and in the groups under the table
const ITEMS = INTL_SERVICES.map((x) => (x.self ? x : { ...x, services: [`s_${x.status}`] }));

const SELECTION = {
  fr: `Nous avons retenu ${M} services utiles à une personne qui prépare une application, un site ou un SaaS, à trois conditions : la page lue est celle du service lui-même (liste de pays, conditions, aide ou documentation) ; elle s’ouvre sans compte ; son texte permet de dire si l’Algérie est citée, absente, ou si la réponse reste partielle. « Citée » veut dire que l’Algérie figure dans la liste ou le tableau de la page pour l’usage décrit sur la ligne, et pour lui seul. « Non incluse » veut dire que la liste a été lue en entier sans l’Algérie, ou que la page la nomme parmi les pays non acceptés.`,
  en: `We kept ${M} services useful to somebody preparing an app, a site or a SaaS, on three conditions: the page read belongs to the service itself (country list, terms, help or documentation); it opens without an account; its text makes it possible to say whether Algeria is named, absent, or whether the answer remains partial. “Named” means that Algeria is in the page’s list or table for the use described on the row, and for that use only. “Not included” means that the whole list was read without finding Algeria, or that the page names it among the countries not accepted.`,
  ar: `احتفظنا بـ ${M} خدمة تفيد من يحضّر تطبيقاً أو موقعاً أو SaaS، بثلاثة شروط: أن تكون الصفحة المقروءة صفحة الخدمة نفسها (قائمة بلدان أو شروط أو مساعدة أو توثيق)؛ وأن تُفتح دون حساب؛ وأن يسمح نصها بالقول هل الجزائر مذكورة أو غائبة أو أن الجواب يبقى جزئياً. «مذكورة» تعني أن الجزائر موجودة في قائمة الصفحة أو جدولها للاستعمال الموصوف في السطر، ولهذا الاستعمال وحده. و«غير مشمولة» تعني أننا قرأنا القائمة كاملة دون أن نجد الجزائر، أو أن الصفحة تذكرها ضمن البلدان غير المقبولة.`,
};
const ORDER = {
  fr: 'Les lignes sont regroupées par usage, sans note ni classement. Symloop, qui publie cette page, y figure en plus et n’est pas comptée : elle n’est ni un service de paiement ni un magasin d’applications.',
  en: 'Rows are grouped by use, with no score and no ranking. Symloop, which publishes this page, is listed in addition and is not counted: it is neither a payment service nor an app store.',
  ar: 'الأسطر مجمّعة حسب الاستعمال، دون تقييم ولا ترتيب. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً وهي غير محسوبة: فهي ليست خدمة دفع ولا متجر تطبيقات.',
};

const CONTENT = {
  fr: {
    title: `PayPal, Stripe, Google Play et ChatGPT en Algérie (2027) : ce que disent les pages officielles de ${M} services`,
    seoTitle: `PayPal, Stripe, Google Play en Algérie 2027 : ${M} services`,
    seoDescription: `PayPal, Stripe, Wise, Google Play, ChatGPT en Algérie : ${M} services vérifiés sur leurs pages officielles. Citée, non incluse ou réponse partielle.`,
    keywords: 'paypal algérie, stripe algérie, wise algérie, google play algérie, google pay algérie, apple pay algérie, chatgpt algérie, claude ai algérie, gemini algérie, adsense algérie, shopify algérie, paddle algérie',
    colCompany: 'Service', colDoes: 'Réponse', colFact: 'Ce que dit la page officielle', countLabel: 'entrées (Symloop comprise)', groupTitle: 'Par usage et par réponse',
    lead: `PayPal cite l’Algérie dans sa liste mondiale ; Stripe ne la cite pas parmi les pays où une entreprise peut encaisser. Google Play la cite pour l’inscription des développeurs et des marchands, et ChatGPT, Claude et Gemini la citent comme pays pris en charge. Sur ${M} services lus le 28 décembre 2026, ${NAMED} citent l’Algérie pour l’usage décrit, ${PARTIAL} ne répondent qu’en partie et ${ABSENT} ne l’incluent pas.`,
    byService: [[`Algérie citée (${NAMED})`, 's_named'], [`Réponse partielle (${PARTIAL})`, 's_partial'], [`Algérie non incluse (${ABSENT})`, 's_absent']],
    method: [
      'Nous avons ouvert chaque page officielle le 28 décembre 2026, sans compte, dans sa version en anglais le plus souvent, puis relu la ligne ou la liste qui concerne l’Algérie. Le lien de chaque ligne mène à la page lue.',
      'Acheter, vendre, être payé, publier et utiliser sont des questions différentes. Une ligne ne répond qu’à la sienne : une entreprise peut payer quelqu’un en Algérie avec un service où une entreprise algérienne ne peut pas ouvrir de compte.',
      'Les forums, les blogs et les vidéos n’ont servi à rien d’autre qu’à trouver des noms de services. Aucun ne sert de preuve ici.',
    ],
    limits: [
      'Être cité ne garantit pas qu’un compte sera accepté, ni qu’une carte émise en Algérie passera. Nous n’avons ouvert aucun compte et rien payé.',
      `Nous n’avons pas pu lire de liste pour ${join(NOT_READ.closed, 'et')} : page qui refuse la lecture automatique, en erreur, ou construite par un programme. Nous n’avons pas trouvé de liste de pays publiée pour ${join(NOT_READ.silent, 'et')}. Cela ne veut pas dire qu’ils sont indisponibles.`,
      'Ces listes changent, parfois sans annonce, et certaines pages s’adaptent au pays du visiteur. Relisez la page officielle avant de décider.',
      'Cette page ne donne ni prix, ni conseil juridique, fiscal ou bancaire, ni moyen de contourner une restriction. Pour recevoir de l’argent de l’étranger, demandez les règles à votre banque et à un professionnel.',
    ],
    fixTitle: 'Corriger une ligne ou proposer un service', fix: 'Une liste a changé, ou un service manque ? Écrivez-nous avec le lien de la page officielle :',
    faq: [
      ['PayPal fonctionne-t-il en Algérie ?', 'L’Algérie figure dans la liste mondiale de PayPal, et les conditions lient l’ouverture d’un compte à cette liste. Pour recevoir de l’argent, elles disent que cela varie selon le pays et qu’il faut le vérifier dans son compte. L’Algérie n’est pas dans le tableau de PayPal Payouts, le service de versements groupés des entreprises.'],
      ['Stripe est-il disponible en Algérie ?', 'Pas pour ouvrir un compte d’entreprise et encaisser : l’Algérie n’est pas dans la liste des pays pris en charge, lue le 28 décembre 2026. Elle est en revanche dans la liste des destinataires de Stripe Global Payouts, qu’utilisent des entreprises des États-Unis et du Royaume-Uni pour payer quelqu’un.'],
      ['Wise fonctionne-t-il en Algérie ?', 'Wise décrit l’envoi d’argent du Royaume-Uni vers l’Algérie, reçu en dinars. L’Algérie n’est pas dans la liste des pays où un résident peut garder de l’argent sur un compte Wise, ni dans celle de la carte.'],
      ['Et Payoneer, Revolut ou Skrill ?', 'Nous n’avons pas pu lire de liste officielle : les sites de Payoneer et de Revolut refusent la lecture automatique, et la page de Skrill renvoie à son formulaire d’inscription. Ouvrez leur page vous-même.'],
      ['Comment vendre un logiciel à l’étranger et être payé en Algérie ?', `${join(st('named', 'mor'), 'et')} citent l’Algérie parmi les pays où un vendeur peut être payé. Paddle ne l’exclut pas, sans la citer. Lemon Squeezy n’accepte plus de nouvelles inscriptions et ferme le 31 mars 2027. Demandez d’abord à votre banque comment l’argent arrive.`],
      ['Peut-on publier et vendre une application sur Google Play depuis l’Algérie ?', 'Le tableau de Google coche l’Algérie pour l’inscription comme développeur et comme marchand, avec le dollar comme devise par défaut. L’acceptation de chaque compte reste décidée par Google.'],
      ['L’App Store est-il ouvert en Algérie ?', 'Oui pour les utilisateurs, et la fiche d’une application peut y être en anglais, en arabe et en français. Pour l’inscription des développeurs, nous n’avons pas trouvé de liste de pays : la page dit seulement qu’elle peut ne pas être possible dans certaines régions.'],
      ['ChatGPT, Claude et Gemini sont-ils accessibles en Algérie ?', 'Oui d’après leurs listes officielles : ChatGPT, Claude et Gemini citent l’Algérie, et leurs API aussi, pour brancher un modèle à un logiciel. Ces pages ne disent pas quelles cartes permettent de payer.'],
      ['Apple Pay, Google Wallet et Google Pay marchent-ils en Algérie ?', 'L’Algérie n’est pas dans la liste d’Apple Pay ni dans celle de Google Wallet. Google Pay la cite pour payer en ligne ou dans une application participante, pas en magasin.'],
      ['Peut-on utiliser AWS, Azure ou Google Cloud depuis l’Algérie ?', 'AWS et Azure citent l’Algérie pour les comptes, Azure avec une facturation en dollars. Google Cloud dit être disponible dans la plupart des pays, sans la nommer. Aucune région AWS n’est citée en Algérie ; Cloudflare y cite quatre villes de son réseau.'],
      ['Peut-on gagner de l’argent avec YouTube et AdSense en Algérie ?', 'YouTube cite l’Algérie dans la liste de son programme partenaire, et AdSense indique le chèque et le virement bancaire. La chaîne ou le site doit remplir les conditions du programme.'],
      ['Comment encaisser des clients en Algérie dans une application ?', 'Avec les cartes CIB et Edahabia, par un prestataire de paiement algérien, et avec le paiement à la livraison. Notre page sur les solutions de paiement en ligne en donne la liste vérifiée.'],
      ['Comment construire un logiciel qui ne dépend pas d’un seul service ?', 'Gardez vos commandes, vos clients et vos droits d’accès dans votre propre base. Placez chaque service extérieur derrière une petite couche à part, pour pouvoir le remplacer. Et testez le parcours complet, jusqu’à l’argent reçu, avant de construire autour.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Solutions de paiement en ligne en Algérie', '/solutions-paiement-en-ligne-algerie/'], ['Lancer un SaaS en Algérie', SAAS], ['Vendre des produits numériques', '/plateformes-produits-numeriques-algerie/'], ['Créer une application Android', ANDROID], ['Créer une application iPhone', IPHONE], ['Créer un agent IA', AGENT], ['API SMS en Algérie', '/api-sms-algerie/'], ['Hébergeurs web', '/hebergeurs-web-algerie/'], ['Ce que Symloop construit', '/services/software-engineering/'], ['Nous écrire', '/contact/']],
  },
  en: {
    title: `PayPal, Stripe, Google Play and ChatGPT in Algeria (2027): what the official pages of ${M} services say`,
    seoTitle: `PayPal, Stripe, Google Play in Algeria 2027: ${M} services`,
    seoDescription: `PayPal, Stripe, Wise, Google Play, ChatGPT in Algeria: ${M} services checked on their official pages. Algeria named, not included, or a partial answer.`,
    keywords: 'paypal algeria, stripe algeria, is stripe available in algeria, wise algeria, google play algeria, google pay algeria, apple pay algeria, chatgpt algeria, claude ai algeria, gemini algeria, adsense algeria, shopify algeria',
    colCompany: 'Service', colDoes: 'Answer', colFact: 'What the official page says', countLabel: 'entries (Symloop included)', groupTitle: 'By use and by answer',
    lead: `PayPal names Algeria on its worldwide list; Stripe does not name it among the countries where a business can take payments. Google Play names it for developer and merchant registration, and ChatGPT, Claude and Gemini name it as a supported country. Of ${M} services read on 28 December 2026, ${NAMED} name Algeria for the use described, ${PARTIAL} answer only in part and ${ABSENT} do not include it.`,
    byService: [[`Algeria named (${NAMED})`, 's_named'], [`Partial answer (${PARTIAL})`, 's_partial'], [`Algeria not included (${ABSENT})`, 's_absent']],
    method: [
      'We opened each official page on 28 December 2026, without an account, mostly in its English version, then read again the row or list that concerns Algeria. The link on each row leads to the page read.',
      'Buying, selling, being paid, publishing and using are different questions. A row answers only its own: a business may pay somebody in Algeria with a service where an Algerian business cannot open an account.',
      'Forums, blogs and videos served only to find names of services. None of them is used as proof here.',
    ],
    limits: [
      'Being named does not guarantee that an account will be accepted, nor that a card issued in Algeria will work. We opened no account and paid for nothing.',
      `We could not read a list for ${join(NOT_READ.closed, 'and')}: the page refuses automated reading, returns an error, or is built by a script. We found no published country list for ${join(NOT_READ.silent, 'and')}. That does not mean they are unavailable.`,
      'These lists change, sometimes without notice, and some pages adapt to the visitor’s country. Read the official page again before deciding.',
      'This page gives no prices, no legal, tax or banking advice, and no way around a restriction. To receive money from abroad, ask your bank and a professional about the rules.',
    ],
    fixTitle: 'Correct a row or suggest a service', fix: 'A list has changed, or a service is missing? Write to us with the link to the official page:',
    faq: [
      ['Does PayPal work in Algeria?', 'Algeria is on PayPal’s worldwide list, and the terms tie opening an account to that list. For receiving money, they say that it varies by country and must be checked in the account. Algeria is not in the table of PayPal Payouts, the bulk payment service for businesses.'],
      ['Is Stripe available in Algeria?', 'Not for opening a business account and taking payments: Algeria is not in the list of supported countries, read on 28 December 2026. It is, however, in the list of recipients for Stripe Global Payouts, which businesses in the United States and the United Kingdom use to pay somebody.'],
      ['Does Wise work in Algeria?', 'Wise describes sending money from the United Kingdom to Algeria, received in dinars. Algeria is not in the list of countries where a resident can hold money in a Wise account, nor in the card list.'],
      ['What about Payoneer, Revolut or Skrill?', 'We could not read an official list: the Payoneer and Revolut sites refuse automated reading, and Skrill’s page points to its sign-up form. Open their page yourself.'],
      ['How can I sell software abroad and be paid in Algeria?', `${join(st('named', 'mor'), 'and')} name Algeria among the countries where a seller can be paid. Paddle does not exclude it, without naming it. Lemon Squeezy no longer accepts new sign-ups and shuts down on 31 March 2027. First ask your bank how the money arrives.`],
      ['Can I publish and sell an app on Google Play from Algeria?', 'Google’s table ticks Algeria for registration as a developer and as a merchant, with the dollar as default currency. Google still decides whether each account is accepted.'],
      ['Is the App Store open in Algeria?', 'Yes for users, and an app’s page can be in English, Arabic and French there. For developer enrolment, we found no country list: the page only says that it may not be supported in certain regions.'],
      ['Are ChatGPT, Claude and Gemini available in Algeria?', 'Yes according to their official lists: ChatGPT, Claude and Gemini name Algeria, and so do their APIs, for connecting a model to software. These pages do not say which cards can be used to pay.'],
      ['Do Apple Pay, Google Wallet and Google Pay work in Algeria?', 'Algeria is in neither the Apple Pay list nor the Google Wallet list. Google Pay names it for paying online or in a participating app, not in shops.'],
      ['Can I use AWS, Azure or Google Cloud from Algeria?', 'AWS and Azure name Algeria for accounts, Azure with billing in dollars. Google Cloud says it is available in most countries, without naming it. No AWS region is named in Algeria; Cloudflare names four cities of its network there.'],
      ['Can I earn money with YouTube and AdSense in Algeria?', 'YouTube names Algeria in the list of its partner programme, and AdSense shows check and wire transfer. The channel or site must meet the conditions of the programme.'],
      ['How do I take payments from customers in Algeria inside an app?', 'With CIB and Edahabia cards, through an Algerian payment provider, and with cash on delivery. Our page on online payment solutions gives the verified list.'],
      ['How do I build software that does not depend on a single service?', 'Keep your orders, your customers and your access rights in your own database. Put each outside service behind a small separate layer, so that it can be replaced. And test the whole path, up to the money received, before building around it.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Online payment solutions in Algeria', '/solutions-paiement-en-ligne-algerie/'], ['Launching a SaaS in Algeria', SAAS], ['Selling digital products', '/plateformes-produits-numeriques-algerie/'], ['Creating an Android app', ANDROID], ['Creating an iPhone app', IPHONE], ['Creating an AI agent', AGENT], ['SMS APIs in Algeria', '/api-sms-algerie/'], ['Web hosts', '/hebergeurs-web-algerie/'], ['What Symloop builds', '/services/software-engineering/'], ['Write to us', '/contact/']],
  },
  ar: {
    title: `باي بال وStripe وGoogle Play وChatGPT في الجزائر (2027): ما تقوله الصفحات الرسمية لـ ${M} خدمة`,
    seoTitle: `باي بال وStripe وGoogle Play في الجزائر 2027: ${M} خدمة`,
    seoDescription: `باي بال وStripe وWise وGoogle Play وChatGPT في الجزائر: ${M} خدمة تحققنا منها في صفحاتها الرسمية. الجزائر مذكورة أو غير مشمولة أو جواب جزئي.`,
    keywords: 'باي بال الجزائر, هل باي بال يعمل في الجزائر, حساب باي بال في الجزائر, سترايب الجزائر, Stripe الجزائر, وايز الجزائر, Google Play الجزائر, Apple Pay الجزائر, ChatGPT الجزائر, الربح من يوتيوب في الجزائر',
    colCompany: 'الخدمة', colDoes: 'الجواب', colFact: 'ما تقوله الصفحة الرسمية', countLabel: 'مدخلاً (بما فيها Symloop)', groupTitle: 'حسب الاستعمال وحسب الجواب',
    lead: `باي بال تذكر الجزائر في قائمتها العالمية؛ أما Stripe فلا تذكرها ضمن البلدان التي تستطيع فيها شركة تحصيل المدفوعات. وتذكرها Google Play لتسجيل المطورين والتجار، وتذكرها ChatGPT وClaude وGemini كبلد مدعوم. ومن ${M} خدمة قرأناها يوم 28 ديسمبر 2026، تذكر ${NAMED} خدمة الجزائر للاستعمال الموصوف، ولا تجيب ${PARTIAL} خدمات إلا جزئياً، ولا تشملها ${ABSENT} خدمات.`,
    byService: [[`الجزائر مذكورة (${NAMED})`, 's_named'], [`جواب جزئي (${PARTIAL})`, 's_partial'], [`الجزائر غير مشمولة (${ABSENT})`, 's_absent']],
    method: [
      'فتحنا كل صفحة رسمية يوم 28 ديسمبر 2026، دون حساب، وبنسختها الإنجليزية في الغالب، ثم أعدنا قراءة السطر أو القائمة التي تخص الجزائر. ورابط كل سطر يقود إلى الصفحة المقروءة.',
      'الشراء والبيع واستلام المال والنشر والاستعمال أسئلة مختلفة. وكل سطر يجيب عن سؤاله وحده: فقد تدفع شركة لشخص في الجزائر عبر خدمة لا تستطيع شركة جزائرية أن تفتح فيها حساباً.',
      'لم تُستعمل المنتديات والمدونات والفيديوهات إلا للعثور على أسماء الخدمات. ولا شيء منها دليل هنا.',
    ],
    limits: [
      'ذكر الجزائر لا يضمن قبول الحساب، ولا أن بطاقة صادرة في الجزائر ستعمل. لم نفتح أي حساب ولم ندفع شيئاً.',
      `لم نتمكن من قراءة قائمة لدى ${joinAr(NOT_READ.closed)}: صفحة ترفض القراءة الآلية، أو فيها خطأ، أو يبنيها برنامج. ولم نجد قائمة بلدان منشورة لدى ${joinAr(NOT_READ.silent)}. وهذا لا يعني أنها غير متوفرة.`,
      'هذه القوائم تتغير، أحياناً دون إعلان، وبعض الصفحات تتكيف مع بلد الزائر. أعيدوا قراءة الصفحة الرسمية قبل القرار.',
      'لا تعطي هذه الصفحة أسعاراً ولا استشارة قانونية أو جبائية أو بنكية، ولا طريقة لتجاوز أي قيد. ولاستلام المال من الخارج، اسألوا بنككم ومختصاً عن القواعد.',
    ],
    fixTitle: 'تصحيح سطر أو اقتراح خدمة', fix: 'تغيرت قائمة أو تنقص خدمة؟ راسلونا مع رابط الصفحة الرسمية:',
    faq: [
      ['هل باي بال يعمل في الجزائر؟', 'الجزائر موجودة في القائمة العالمية لباي بال، والشروط تربط فتح الحساب بهذه القائمة. أما استقبال المال فتقول الشروط إنه يختلف حسب البلد ويجب التحقق منه داخل الحساب. والجزائر ليست في جدول PayPal Payouts، وهي خدمة الدفعات الجماعية للشركات.'],
      ['هل Stripe متوفر في الجزائر؟', 'ليس لفتح حساب شركة وتحصيل المدفوعات: الجزائر ليست في قائمة البلدان المدعومة التي قرأناها يوم 28 ديسمبر 2026. لكنها في قائمة المستفيدين من Stripe Global Payouts، التي تستعملها شركات في الولايات المتحدة والمملكة المتحدة للدفع لشخص ما.'],
      ['هل يعمل Wise في الجزائر؟', 'تصف Wise إرسال المال من المملكة المتحدة إلى الجزائر واستلامه بالدينار. والجزائر ليست في قائمة البلدان التي يستطيع فيها المقيم الاحتفاظ بالمال في حساب Wise، ولا في قائمة البطاقة.'],
      ['وماذا عن Payoneer وRevolut وSkrill؟', 'لم نتمكن من قراءة قائمة رسمية: موقعا Payoneer وRevolut يرفضان القراءة الآلية، وصفحة Skrill تحيل إلى استمارة التسجيل. افتحوا صفحاتها بأنفسكم.'],
      ['كيف أبيع برنامجاً في الخارج وأستلم المال في الجزائر؟', `${joinAr(st('named', 'mor'))} تذكران الجزائر ضمن البلدان التي يمكن أن يُدفع فيها للبائع. ولا تستثنيها Paddle دون أن تذكرها. ولم تعد Lemon Squeezy تقبل تسجيلات جديدة وستُغلق في 31 مارس 2027. اسألوا بنككم أولاً كيف يصل المال.`],
      ['هل يمكن نشر تطبيق وبيعه على Google Play من الجزائر؟', 'يؤشّر جدول Google على الجزائر للتسجيل كمطوّر وكتاجر، والدولار هو العملة الافتراضية. ويبقى قبول كل حساب قراراً يعود إلى Google.'],
      ['هل متجر App Store مفتوح في الجزائر؟', 'نعم للمستخدمين، ويمكن أن تكون صفحة التطبيق فيه بالإنجليزية والعربية والفرنسية. أما لتسجيل المطورين فلم نجد قائمة بلدان: تقول الصفحة فقط إنه قد لا يكون ممكناً في بعض المناطق.'],
      ['هل ChatGPT وClaude وGemini متاحة في الجزائر؟', 'نعم حسب قوائمها الرسمية: تذكر ChatGPT وClaude وGemini الجزائر، وكذلك واجهاتها البرمجية API لربط نموذج ببرنامج. ولا تقول هذه الصفحات أي بطاقات تسمح بالدفع.'],
      ['هل تعمل Apple Pay وGoogle Wallet وGoogle Pay في الجزائر؟', 'الجزائر ليست في قائمة Apple Pay ولا في قائمة Google Wallet. وتذكرها Google Pay للدفع عبر الإنترنت أو داخل تطبيق مشارك، لا في المتاجر.'],
      ['هل يمكن استعمال AWS أو Azure أو Google Cloud من الجزائر؟', 'تذكر AWS وAzure الجزائر للحسابات، والفوترة لدى Azure بالدولار. وتقول Google Cloud إنها متوفرة في معظم البلدان دون أن تسميها. ولا تُذكر أي منطقة AWS في الجزائر؛ وتذكر Cloudflare أربع مدن من شبكتها فيها.'],
      ['هل يمكن الربح من يوتيوب وAdSense في الجزائر؟', 'تذكر يوتيوب الجزائر في قائمة برنامج الشركاء، ويذكر AdSense الشيك والتحويل البنكي. ويجب أن تستوفي القناة أو الموقع شروط البرنامج.'],
      ['كيف أحصّل المدفوعات من زبائن في الجزائر داخل تطبيق؟', 'ببطاقتي CIB والذهبية عبر مزوّد دفع جزائري، وبالدفع عند الاستلام. وتعطي صفحتنا عن حلول الدفع الإلكتروني القائمة الموثقة.'],
      ['كيف أبني برنامجاً لا يعتمد على خدمة واحدة؟', 'احتفظوا بالطلبيات والزبائن وحقوق الدخول في قاعدة بياناتكم. وضعوا كل خدمة خارجية خلف طبقة صغيرة مستقلة حتى يمكن تبديلها. وجرّبوا المسار كاملاً، إلى غاية وصول المال، قبل البناء حوله.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['حلول الدفع الإلكتروني في الجزائر', '/solutions-paiement-en-ligne-algerie/'], ['إطلاق SaaS في الجزائر', SAAS], ['بيع المنتجات الرقمية', '/plateformes-produits-numeriques-algerie/'], ['إنشاء تطبيق أندرويد', ANDROID], ['إنشاء تطبيق آيفون', IPHONE], ['إنشاء وكيل ذكاء اصطناعي', AGENT], ['واجهات SMS في الجزائر', '/api-sms-algerie/'], ['شركات الاستضافة', '/hebergeurs-web-algerie/'], ['ما تبنيه Symloop', '/services/software-engineering/'], ['راسلونا', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="paypal-stripe-google-play-chatgpt-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={STATUS} selectionNote={SELECTION} orderNote={ORDER} groups={['focus']} hideFounded hideCity wrapNames itemType="Service" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
