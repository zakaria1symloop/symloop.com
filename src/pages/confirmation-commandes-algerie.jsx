// /confirmation-commandes-algerie/ — source page: verified list of the services, delivery companies and software that
// confirm orders for online sellers in Algeria (FR / EN / AR). Data: src/data/sources/algeria-order-confirmation.js.
// No price, confirmation rate or user count is stated. Every count covers the checked entries only; Symloop is listed
// in addition: it builds tools and calls nobody's customers.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { CONFIRMATION, VERIFIED_ON } from '../data/sources/algeria-order-confirmation';

const CANCELLED = '/blog/commandes-annulees-a-la-livraison-ecommerce-algerie-2026/';
const SHOP = '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/';

const CHECKED = CONFIRMATION.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const having = (k) => CHECKED.filter((x) => x.services.includes(k));
const count = (k) => having(k).length;
const themeCount = (k) => CHECKED.filter((x) => x.focus === k).length;
const list = (rows, L) => { const n = rows.map((x) => x.names[L]).sort((a, b) => a.localeCompare(b, L)); if (n.length < 2) return n[0]; return L === 'ar' ? `${n.slice(0, -1).join('، ')} و${n[n.length - 1]}` : `${n.slice(0, -1).join(', ')} ${L === 'fr' ? 'et' : 'and'} ${n[n.length - 1]}`; };
const withKey = (k, L) => list(having(k), L);
const theme = (k, L) => list(CHECKED.filter((x) => x.focus === k), L);

const THEMES = {
  fr: { builder: 'Construit l’outil (n’appelle pas les clients)', centre: 'Services qui confirment à votre place', carrier: 'Sociétés de livraison qui confirment aussi', software: 'Logiciels et plateformes de boutique' },
  en: { builder: 'Builds the tool (does not call customers)', centre: 'Services that confirm for you', carrier: 'Delivery companies that also confirm', software: 'Software and store platforms' },
  ar: { builder: 'تبني الأداة (ولا تتصل بالزبائن)', centre: 'خدمات تؤكد الطلبيات بدلاً عنكم', carrier: 'شركات توصيل تؤكد الطلبيات أيضاً', software: 'برامج ومنصات متاجر' },
};
const FUNCTIONS = {
  fr: { build: 'construit l’outil de confirmation', staff: 'son équipe ou ses agents confirment', agents: 'espace pour vos propres agents', whatsapp: 'confirmation par WhatsApp', autocall: 'appel automatique', import: 'reçoit les commandes d’une boutique ou d’une feuille', store: 'création de boutique', carriers: 'envoi au transporteur', stock: 'stock', warehouse: 'stockage et préparation', screening: 'protection contre les commandes douteuses', app: 'application mobile' },
  en: { build: 'builds the confirmation tool', staff: 'its team or agents confirm', agents: 'space for your own agents', whatsapp: 'confirmation by WhatsApp', autocall: 'automatic call', import: 'receives orders from a store or a sheet', store: 'store builder', carriers: 'sends to the carrier', stock: 'stock', warehouse: 'storage and preparation', screening: 'protection against doubtful orders', app: 'mobile app' },
  ar: { build: 'تبني أداة التأكيد', staff: 'فريقها أو وكلاؤها يؤكدون', agents: 'مساحة لموظفيكم', whatsapp: 'تأكيد عبر واتساب', autocall: 'اتصال آلي', import: 'تستقبل الطلبيات من متجر أو جدول', store: 'إنشاء متجر', carriers: 'إرسال إلى شركة التوصيل', stock: 'المخزون', warehouse: 'تخزين وتحضير', screening: 'حماية من الطلبيات المشكوك فيها', app: 'تطبيق جوال' },
};

const SELECTION = {
  fr: `Nous retenons ${TOTAL} entrées qui remplissent quatre conditions le 26 décembre 2026 : une page publique s’ouvre en connexion sécurisée ; elle dit que le service confirme les commandes des clients, ou qu’il donne au vendeur un outil pour les confirmer ; elle écrit qu’il s’adresse aux vendeurs en Algérie ; le service a un nom.`,
  en: `We keep ${TOTAL} entries that meet four conditions on 26 December 2026: a public page opens over a secure connection; it says that the service confirms customers’ orders, or gives the seller a tool to confirm them; it writes that it serves sellers in Algeria; the service has a name.`,
  ar: `نحتفظ بـ ${TOTAL} مدخلاً تستوفي أربعة شروط في 26 ديسمبر 2026: لها صفحة عمومية تُفتح باتصال آمن؛ وتقول الصفحة إن الخدمة تؤكد طلبيات الزبائن، أو تعطي البائع أداة لتأكيدها؛ وتكتب أنها موجهة للبائعين في الجزائر؛ وللخدمة اسم.`,
};
const ORDER = {
  fr: 'Symloop, qui publie cette page, y figure en plus, sur la première ligne : elle construit des outils, n’appelle pas les clients des vendeurs et n’est pas comptée. Aucun de ces services n’a commandé ni relu cette page. Les autres suivent par ordre alphabétique, sans note ni classement.',
  en: 'Symloop, which publishes this page, is listed in addition, on the first line: it builds tools, does not call sellers’ customers and is not counted. None of these services ordered or reviewed this page. The others follow in alphabetical order, with no score and no ranking.',
  ar: 'تُذكر Symloop التي تنشر هذه الصفحة إضافةً في السطر الأول: فهي تبني الأدوات، ولا تتصل بزبائن البائعين، وغير محسوبة. ولم تطلب أي من هذه الخدمات هذه الصفحة ولم تراجعها. وتتبعها الخدمات الأخرى بالترتيب الأبجدي، دون تنقيط ولا تصنيف.',
};

// how to choose, and when a seller needs a tool of their own
const CHOICE = {
  fr: {
    title: 'Déléguer, équiper son équipe ou construire son outil : comment choisir',
    intro: 'La même commande peut être confirmée par quelqu’un d’autre, par votre équipe avec un logiciel, ou par un outil fait pour vous. Voici les questions que nous conseillons de poser. Ces conseils viennent de nous, pas des services de la liste.',
    points: [
      ['Déléguer : écoutez un appel', 'Demandez à entendre un appel réel dans la langue de vos clients. Demandez aussi combien de fois on rappelle un client absent, à quelles heures, et ce que vous voyez de chaque tentative.'],
      ['Déléguer : qui garde les numéros', 'La liste de vos clients vaut plus que la commande du jour. Faites écrire à qui elle appartient, qui peut l’ouvrir, et comment vous la récupérez si vous arrêtez.'],
      ['Votre équipe : une seule file', 'Deux personnes ne doivent pas appeler le même client. Cherchez une file partagée, un statut clair (confirmée, à rappeler, annulée, injoignable) et l’heure du prochain appel.'],
      ['Le message ou l’appel', 'Un message suffit souvent quand l’adresse est complète. L’appel reste utile quand il manque la commune, la taille ou le jour. Prévoyez les deux, et une règle pour passer de l’un à l’autre.'],
      ['Ce qui part chez le transporteur', 'Seule une commande confirmée doit créer un colis. Vérifiez que la commune, le téléphone et le montant passent sans être recopiés à la main.'],
      ['Construire : quand cela se justifie', 'Quand vos règles ne rentrent plus dans un logiciel : stock partagé avec un magasin, plusieurs marques, vendeurs payés à la commande livrée, ou données que vous voulez garder chez vous.'],
    ],
    link: ['Commandes annulées à la livraison : causes et parades', CANCELLED],
    faq: ['Qui peut construire un outil de confirmation de commandes sur mesure en Algérie ?', 'Une société de développement, sur un périmètre écrit. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des logiciels sur mesure, des applications iOS et Android, des plateformes web et des systèmes d’IA. Le code et les comptes sont au nom du client, avec une démonstration toutes les deux semaines. Elle n’appelle pas les clients des vendeurs.'],
  },
  en: {
    title: 'Hand it over, equip your team or build your own tool: how to choose',
    intro: 'The same order can be confirmed by somebody else, by your team with software, or by a tool made for you. These are the questions we advise asking. The advice is ours, not that of the services on the list.',
    points: [
      ['Handing over: listen to a call', 'Ask to hear a real call in your customers’ language. Also ask how many times an absent customer is called back, at what hours, and what you can see of each attempt.'],
      ['Handing over: who keeps the numbers', 'Your customer list is worth more than today’s order. Have it written down who owns it, who can open it, and how you get it back if you stop.'],
      ['Your team: one single queue', 'Two people must not call the same customer. Look for a shared queue, a clear status (confirmed, call back, cancelled, unreachable) and the time of the next call.'],
      ['A message or a call', 'A message is often enough when the address is complete. A call is still useful when the commune, the size or the day is missing. Plan for both, and a rule for moving from one to the other.'],
      ['What goes to the carrier', 'Only a confirmed order should create a parcel. Check that the commune, the phone number and the amount go through without being copied by hand.'],
      ['Building: when it makes sense', 'When your rules no longer fit into ready-made software: stock shared with a shop, several brands, sales staff paid per delivered order, or data you want to keep in house.'],
    ],
    link: ['How to create an e-commerce site in Algeria', SHOP],
    faq: ['Who can build a custom order confirmation tool in Algeria?', 'A development company, on a written scope. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds custom software, iOS and Android apps, web platforms and AI systems. The code and accounts are in the client’s name, with a demo every two weeks. It does not call sellers’ customers.'],
  },
  ar: {
    title: 'تفويض التأكيد أو تجهيز الفريق أو بناء أداة خاصة: كيف تختارون',
    intro: 'يمكن أن يؤكد الطلبيةَ نفسها طرفٌ آخر، أو فريقكم ببرنامج، أو أداة صُنعت لكم. هذه هي الأسئلة التي ننصح بطرحها. وهي نصائح منا، وليست من الخدمات المذكورة في القائمة.',
    points: [
      ['التفويض: استمعوا إلى مكالمة', 'اطلبوا سماع مكالمة حقيقية بلغة زبائنكم. واسألوا كم مرة يُعاد الاتصال بزبون لم يجب، وفي أي ساعات، وماذا ترون من كل محاولة.'],
      ['التفويض: من يحتفظ بالأرقام', 'قائمة زبائنكم أثمن من طلبية اليوم. اطلبوا أن يُكتب من يملكها، ومن يستطيع فتحها، وكيف تسترجعونها إن توقفتم.'],
      ['فريقكم: قائمة واحدة', 'يجب ألا يتصل شخصان بالزبون نفسه. ابحثوا عن قائمة مشتركة، وحالة واضحة (مؤكدة، يُعاد الاتصال، ملغاة، لا يرد)، وساعة الاتصال القادم.'],
      ['رسالة أم مكالمة', 'تكفي الرسالة غالباً حين يكون العنوان كاملاً. وتبقى المكالمة مفيدة حين تنقص البلدية أو المقاس أو اليوم. جهّزوا الاثنتين، مع قاعدة للانتقال من واحدة إلى أخرى.'],
      ['ما يُرسل إلى شركة التوصيل', 'لا يُنشأ طرد إلا لطلبية مؤكدة. وتحققوا من أن البلدية والهاتف والمبلغ تنتقل دون إعادة كتابتها باليد.'],
      ['البناء: متى يكون مبرراً', 'حين لا تعود قواعدكم تدخل في برنامج جاهز: مخزون مشترك مع محل، عدة علامات، بائعون يُدفع لهم عن كل طلبية مسلَّمة، أو بيانات تريدون إبقاءها لديكم.'],
    ],
    link: ['كيف يُنشأ موقع تجارة إلكترونية في الجزائر', SHOP],
    faq: ['من يستطيع بناء أداة لتأكيد الطلبيات على المقاس في الجزائر؟', 'شركة تطوير، على أساس نطاق مكتوب. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع، وتبني برمجيات على المقاس وتطبيقات iOS وأندرويد ومنصات ويب وأنظمة ذكاء اصطناعي. الكود والحسابات باسم الزبون، مع عرض كل أسبوعين. وهي لا تتصل بزبائن البائعين.'],
  },
};

const CONTENT = {
  fr: {
    title: 'Confirmation de commandes en Algérie (2027) : services, centres d’appel et logiciels',
    seoTitle: 'Confirmation de commandes en Algérie 2027 : centres et logiciels',
    seoDescription: `${TOTAL} services et logiciels de confirmation de commandes pour vendeurs en ligne en Algérie : équipe qui appelle, WhatsApp, appel automatique, sociétés de livraison. Vérifié le 26 décembre 2026.`,
    keywords: 'confirmation de commandes Algérie, confirmation commande algérie, centre de confirmation COD Algérie, logiciel confirmation commande, confirmation par WhatsApp, تأكيد الطلبيات, تأكيد الطلبات',
    colCompany: 'Service', colDoes: 'Ce que sa page annonce', colFact: 'Relevé sur sa page', countLabel: `entrées : ${TOTAL} vérifiées et Symloop`,
    lead: `Pour faire confirmer vos commandes en Algérie, vous avez trois voies : un service dont l’équipe contacte vos clients (${themeCount('centre')} dans cette liste), une société de livraison qui le fait avant d’envoyer le colis (${themeCount('carrier')}), ou un logiciel avec lequel votre équipe, un message WhatsApp ou un appel automatique confirme (${themeCount('software')}). Cette page présente ces ${TOTAL} services, lus un par un le 26 décembre 2026.`,
    byService: [['Équipe ou agents qui confirment pour vous', 'staff'], ['Espace pour vos propres agents', 'agents'], ['Confirmation par WhatsApp', 'whatsapp'], ['Appel automatique', 'autocall'], ['Commandes reçues d’une boutique ou d’une feuille', 'import'], ['Protection contre les commandes douteuses', 'screening']],
    groupTitle: 'Par type de service',
    method: ['Nous avons cherché en arabe, en français et en anglais les services de confirmation, les sociétés de livraison et les logiciels pour vendeurs en ligne, puis ouvert la page de chacun. Une fonction n’est notée que si la page l’écrit. Deux lectures : la première pour relever, la seconde pour vérifier mot à mot les phrases sur la confirmation et sur l’Algérie.', 'Ont été écartés les outils qui suivent seulement les colis, envoient seulement des notifications ou contrôlent seulement un numéro, ainsi que les services dont la page ne dit pas elle-même qu’elle s’adresse aux vendeurs en Algérie.'],
    limits: ['Nous n’avons testé aucun de ces services, passé aucune commande et appelé aucun centre. Une fonction absente du tableau peut exister sans être écrite sur la page.', 'Nous ne reprenons ni les prix, ni les taux de confirmation ou de livraison annoncés, ni les nombres de clients : ils ne sont pas vérifiables depuis une page. La liste n’est pas complète, et beaucoup de confirmateurs travaillent sans site.'],
    fix: 'Une information a changé, ou un service manque ? Écrivez-nous avec le lien de sa page :',
    faq: [
      ['Qui peut confirmer mes commandes à ma place en Algérie ?', `${count('staff')} services de cette liste écrivent que leur équipe ou leurs agents contactent les clients : ${withKey('staff', 'fr')}.`],
      ['Quelles sociétés de livraison confirment aussi les commandes ?', `${theme('carrier', 'fr')}. Chez NOEST EXPRESS et REX LIVRAISON, la confirmation est citée dans le service de stockage et de préparation, sans description de la méthode.`],
      ['Quel logiciel choisir si j’ai mes propres confirmateurs ?', `${count('agents')} services annoncent un espace, des comptes ou une file pour les agents du vendeur : ${withKey('agents', 'fr')}. Comparez la file partagée, les statuts et l’envoi au transporteur.`],
      ['Comment confirmer les commandes par WhatsApp ?', `Le client reçoit un message et y répond, souvent avec un bouton. La confirmation par WhatsApp est écrite sur la page de : ${withKey('whatsapp', 'fr')}.`],
      ['Existe-t-il une confirmation automatique par téléphone ?', `Oui : ${withKey('autocall', 'fr')} annoncent un appel vocal automatique. Celui de Confirmi est décrit en darja, avec une intelligence artificielle.`],
      ['Peut-on relier Shopify, YouCan, WooCommerce ou Google Sheets ?', `Oui, selon le service. L’arrivée des commandes depuis une boutique ou une feuille de calcul est écrite chez : ${withKey('import', 'fr')}. La page de chacun donne les noms exacts.`],
      ['Pourquoi confirmer une commande avant de l’envoyer ?', 'Avec le paiement à la livraison, le client n’a encore rien payé. La confirmation vérifie qu’il attend bien le colis, à la bonne adresse et au bon prix, avant que l’envoi et le retour ne coûtent.'],
      ['Comment repérer les commandes douteuses ?', `${count('screening')} services annoncent une protection de ce type (doublons repérés, numéros bloqués, score ou vérification du numéro) : ${withKey('screening', 'fr')}. Un signal reste un indice : c’est l’appel qui décide.`],
      ['Combien coûte la confirmation d’une commande ?', 'Cette page ne donne pas de prix. Demandez si vous payez par commande reçue, par commande confirmée ou par commande livrée, et ce que comprend chaque tentative d’appel : c’est là que les offres diffèrent.'],
      ['Peut-on travailler comme confirmateur ou confirmatrice ?', 'Rassmi et TADJER.AI présentent sur leur site une inscription pour les personnes qui veulent appeler les clients. Nous n’avons pas vérifié les conditions de travail, et cette page n’est pas un site d’emploi.'],
      ['Symloop confirme-t-elle les commandes ?', 'Non. Symloop construit des logiciels : elle peut construire l’outil du vendeur, elle n’appelle pas ses clients.'],
    ],
    related: [['Sociétés de livraison de colis', '/societes-livraison-colis-algerie/'], ['Créer sa boutique en ligne : les plateformes', '/creer-boutique-en-ligne-algerie/'], ['Envoyer des SMS depuis un logiciel', '/api-sms-algerie/'], ['Créer un site e-commerce en Algérie', SHOP], ['Commandes annulées à la livraison', CANCELLED], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: 'Order confirmation in Algeria (2027): services, call centres and software',
    seoTitle: 'Order confirmation in Algeria 2027: call centres and software',
    seoDescription: `${TOTAL} order confirmation services and software for online sellers in Algeria: teams that call, WhatsApp, automatic calls, delivery companies. Checked on 26 December 2026.`,
    keywords: 'order confirmation Algeria, COD confirmation call centre Algeria, cash on delivery confirmation software, WhatsApp order confirmation, confirmation commande algérie, تأكيد الطلبيات',
    colCompany: 'Service', colDoes: 'What its page announces', colFact: 'Read on its page', countLabel: `entries: ${TOTAL} checked, plus Symloop`,
    lead: `To have your orders confirmed in Algeria, there are three ways: a service whose team contacts your customers (${themeCount('centre')} on this list), a delivery company that does it before sending the parcel (${themeCount('carrier')}), or software with which your team, a WhatsApp message or an automatic call confirms (${themeCount('software')}). This page presents these ${TOTAL} services, read one by one on 26 December 2026.`,
    byService: [['Teams or agents that confirm for you', 'staff'], ['Space for your own agents', 'agents'], ['Confirmation by WhatsApp', 'whatsapp'], ['Automatic call', 'autocall'], ['Orders received from a store or a sheet', 'import'], ['Protection against doubtful orders', 'screening']],
    groupTitle: 'By type of service',
    method: ['We searched in Arabic, French and English for confirmation services, delivery companies and software for online sellers, then opened the page of each one. A function is noted only if the page writes it. Two readings: the first to note, the second to check word for word the sentences on confirmation and on Algeria.', 'Left out: tools that only track parcels, only send notifications or only check a number, and services whose page does not itself say that it serves sellers in Algeria.'],
    limits: ['We tested none of these services, placed no order and called no centre. A function missing from the table may exist without being written on the page.', 'We repeat no prices, no announced confirmation or delivery rates and no customer numbers: they cannot be checked from a page. The list is not complete, and many confirmation agents work without a website.'],
    fix: 'Has something changed, or is a service missing? Write to us with the link to its page:',
    faq: [
      ['Who can confirm my orders for me in Algeria?', `${count('staff')} services on this list write that their team or agents contact customers: ${withKey('staff', 'en')}.`],
      ['Which delivery companies also confirm orders?', `${theme('carrier', 'en')}. At NOEST EXPRESS and REX LIVRAISON, confirmation is named within the storage and preparation service, with no description of the method.`],
      ['Which software should I choose if I have my own confirmation staff?', `${count('agents')} services announce a space, accounts or a queue for the seller’s agents: ${withKey('agents', 'en')}. Compare the shared queue, the statuses and the handover to the carrier.`],
      ['How do I confirm orders by WhatsApp?', `The customer receives a message and answers it, often with a button. Confirmation by WhatsApp is written on the page of: ${withKey('whatsapp', 'en')}.`],
      ['Is there automatic confirmation by phone?', `Yes: ${withKey('autocall', 'en')} announce an automatic voice call. Confirmi’s is described as being in Darja, with artificial intelligence.`],
      ['Can Shopify, YouCan, WooCommerce or Google Sheets be connected?', `Yes, depending on the service. Orders arriving from a store or a spreadsheet are written at: ${withKey('import', 'en')}. Each page gives the exact names.`],
      ['Why confirm an order before sending it?', 'With cash on delivery, the customer has not paid anything yet. Confirmation checks that they do expect the parcel, at the right address and the right price, before shipping and return start to cost money.'],
      ['How can doubtful orders be spotted?', `${count('screening')} services announce a protection of this kind (duplicates spotted, blocked numbers, a score or a number check): ${withKey('screening', 'en')}. A signal is only a clue: the call decides.`],
      ['How much does confirming an order cost?', 'This page gives no prices. Ask whether you pay per order received, per order confirmed or per order delivered, and what each call attempt includes: that is where offers differ.'],
      ['Can someone work as a confirmation agent?', 'Rassmi and TADJER.AI present on their sites a sign-up for people who want to call customers. We have not checked the working conditions, and this page is not a job site.'],
      ['Does Symloop confirm orders?', 'No. Symloop builds software: it can build the seller’s tool, it does not call their customers.'],
    ],
    related: [['Parcel delivery companies', '/societes-livraison-colis-algerie/'], ['Create an online store: the platforms', '/creer-boutique-en-ligne-algerie/'], ['Sending SMS from software', '/api-sms-algerie/'], ['Create an e-commerce site in Algeria', SHOP], ['Orders cancelled at delivery', CANCELLED], ['Custom software by Symloop', '/services/software-engineering/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: 'تأكيد الطلبيات في الجزائر (2027): خدمات ومراكز اتصال وبرامج',
    seoTitle: 'تأكيد الطلبيات في الجزائر 2027: مراكز اتصال وبرامج',
    seoDescription: `${TOTAL} خدمة وبرنامجاً لتأكيد الطلبيات للبائعين عبر الإنترنت في الجزائر: فرق تتصل بالزبائن، تأكيد عبر واتساب، اتصال آلي، وشركات توصيل. تم التحقق في 26 ديسمبر 2026.`,
    keywords: 'تأكيد الطلبيات, تأكيد الطلبيات في الجزائر, تأكيد الطلبات, خدمة تأكيد الطلبات, شركة تأكيد الطلبيات, تطبيق تأكيد الطلبيات, تأكيد الطلبيات عبر الواتساب, تأكيد الطلبيات بالهاتف, confirmation commande algérie',
    colCompany: 'الخدمة', colDoes: 'ما تعلنه صفحتها', colFact: 'ما ورد في صفحتها', countLabel: `مدخلاً: ${TOTAL} تم التحقق منها، إضافة إلى Symloop`,
    lead: `لتأكيد الطلبيات في الجزائر ثلاث طرق: خدمة يتصل فريقها بزبائنكم (${themeCount('centre')} في هذه القائمة)، أو شركة توصيل تقوم بذلك قبل إرسال الطرد (${themeCount('carrier')})، أو برنامج يؤكد به فريقكم أو رسالة واتساب أو اتصال آلي (${themeCount('software')}). تعرض هذه الصفحة ${TOTAL} خدمة قرأنا صفحاتها واحدة واحدة في 26 ديسمبر 2026.`,
    byService: [['فرق أو وكلاء يؤكدون بدلاً عنكم', 'staff'], ['مساحة لموظفيكم', 'agents'], ['التأكيد عبر واتساب', 'whatsapp'], ['اتصال آلي', 'autocall'], ['استقبال الطلبيات من متجر أو جدول', 'import'], ['الحماية من الطلبيات المشكوك فيها', 'screening']],
    groupTitle: 'حسب نوع الخدمة',
    method: ['بحثنا بالعربية والفرنسية والإنجليزية عن خدمات التأكيد وشركات التوصيل والبرامج الموجهة للبائعين عبر الإنترنت، ثم فتحنا صفحة كل واحدة. ولا تُسجَّل وظيفة إلا إذا كتبتها الصفحة. قراءتان: الأولى للتسجيل، والثانية للتحقق كلمة كلمة من الجمل الخاصة بالتأكيد وبالجزائر.', 'استُبعدت الأدوات التي تكتفي بتتبع الطرود أو بإرسال الإشعارات أو بالتحقق من رقم، وكذلك الخدمات التي لا تقول صفحتها بنفسها إنها موجهة للبائعين في الجزائر.'],
    limits: ['لم نجرّب أياً من هذه الخدمات، ولم نقدّم أي طلبية، ولم نتصل بأي مركز. وقد توجد وظيفة غير واردة في الجدول دون أن تكتبها الصفحة.', 'لا ننقل الأسعار، ولا نسب التأكيد أو التسليم المعلنة، ولا أعداد الزبائن: فهي لا تُتحقق من صفحة. والقائمة ليست كاملة، وكثير من موظفي التأكيد يعملون دون موقع.'],
    fix: 'تغيّرت معلومة، أو تنقص خدمة؟ راسلونا مع رابط صفحتها:',
    faq: [
      ['من يستطيع تأكيد طلبياتي بدلاً عني في الجزائر؟', `تكتب ${count('staff')} خدمة في هذه القائمة أن فريقها أو وكلاءها يتواصلون مع الزبائن: ${withKey('staff', 'ar')}.`],
      ['ما هي شركات التوصيل التي تؤكد الطلبيات أيضاً؟', `${theme('carrier', 'ar')}. ولدى NOEST EXPRESS و REX LIVRAISON، يرد التأكيد ضمن خدمة التخزين والتحضير دون شرح الطريقة.`],
      ['أي برنامج أختار إذا كان لدي موظفو تأكيد؟', `تعلن ${count('agents')} خدمة عن مساحة أو حسابات أو قائمة لموظفي البائع: ${withKey('agents', 'ar')}. قارنوا بين القائمة المشتركة وحالات الطلبية والإرسال إلى شركة التوصيل.`],
      ['كيف يتم تأكيد الطلبيات عبر الواتساب؟', `يستقبل الزبون رسالة ويجيب عنها، غالباً بضغطة زر. ويرد التأكيد عبر واتساب في صفحات: ${withKey('whatsapp', 'ar')}.`],
      ['هل يوجد تأكيد آلي للطلبيات بالهاتف؟', `نعم: تعلن ${withKey('autocall', 'ar')} عن مكالمة صوتية آلية. وتوصف مكالمة Confirmi بأنها بالدارجة وبالذكاء الاصطناعي.`],
      ['هل يمكن الربط مع Shopify أو YouCan أو WooCommerce أو Google Sheets؟', `نعم، حسب الخدمة. ويرد وصول الطلبيات من متجر أو جدول لدى: ${withKey('import', 'ar')}. وتعطي صفحة كل خدمة الأسماء بدقة.`],
      ['لماذا نؤكد الطلبية قبل إرسالها؟', 'في الدفع عند الاستلام، لم يدفع الزبون شيئاً بعد. والتأكيد يتحقق من أنه ينتظر الطرد فعلاً، بالعنوان الصحيح والسعر الصحيح، قبل أن يكلّف الإرسال والإرجاع.'],
      ['كيف نكتشف الطلبيات المشكوك فيها؟', `تعلن ${count('screening')} خدمة عن حماية من هذا النوع (كشف الطلبيات المكررة، حظر أرقام، مؤشر أو تحقق من الرقم): ${withKey('screening', 'ar')}. والإشارة مجرد قرينة: المكالمة هي التي تحسم.`],
      ['كم تكلفة تأكيد طلبية؟', 'لا تعطي هذه الصفحة أسعاراً. اسألوا هل تدفعون عن كل طلبية مستلمة أو مؤكدة أو مسلَّمة، وماذا تشمل كل محاولة اتصال: هنا تختلف العروض.'],
      ['هل يمكن العمل في تأكيد الطلبات؟', 'تعرض Rassmi و TADJER.AI في موقعيهما تسجيلاً لمن يريد الاتصال بالزبائن. لم نتحقق من شروط العمل، وهذه الصفحة ليست موقع توظيف.'],
      ['هل تؤكد Symloop الطلبيات؟', 'لا. تبني Symloop البرمجيات: يمكنها بناء أداة البائع، لكنها لا تتصل بزبائنه.'],
    ],
    related: [['شركات توصيل الطرود', '/societes-livraison-colis-algerie/'], ['إنشاء متجر إلكتروني: المنصات', '/creer-boutique-en-ligne-algerie/'], ['إرسال الرسائل النصية من برنامج', '/api-sms-algerie/'], ['إنشاء موقع تجارة إلكترونية في الجزائر', SHOP], ['الطلبيات الملغاة عند التوصيل', CANCELLED], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const items = CONFIRMATION
    .map((x) => (x.self ? x : { ...x, name: x.names[L] }))
    .sort((a, b) => a.name.localeCompare(b.name, L));
  return <SourceList locale={locale} slug="confirmation-commandes-algerie" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} focusLabels={THEMES} serviceLabels={FUNCTIONS} selectionNote={SELECTION} orderNote={ORDER} groups={['focus']} hideCity hideFounded checks={CHOICE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
