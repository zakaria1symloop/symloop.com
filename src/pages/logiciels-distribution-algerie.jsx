// /logiciels-distribution-algerie/ — source page: verified list of distribution and field-sales
// software offered in Algeria (FR / EN / AR). Data: src/data/sources/algeria-distribution-software.js.
// Every count covers only the software checked against the criteria; Symloop is listed in addition and
// not counted. No prices, no tax or legal rule.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { DISTRIBUTION_SOFTWARE, VERIFIED_ON } from '../data/sources/algeria-distribution-software';

const PRESALE = '/blog/prevente-commerciaux-terrain-distributeur-algerie-2027-application-tournee-commande-recouvrement/';
const PORTAL = '/blog/portail-de-commande-b2b-grossiste-algerie-2027-detaillants-commandent-eux-memes-prix-credit-heure-limite/';
const CHECKED = DISTRIBUTION_SOFTWARE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const ALL = names(CHECKED);

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', field: 'Fait pour la distribution', suite: 'Logiciel de gestion avec un module ou une page distribution' },
  en: { builder: 'Custom-built', field: 'Made for distribution', suite: 'Management software with a distribution module or page' },
  ar: { builder: 'على المقاس', field: 'مخصص للتوزيع', suite: 'برنامج تسيير له وحدة أو صفحة للتوزيع' },
};
const FEATURE_LABELS = {
  fr: { custom: 'tournées, commandes, stock du camion et encaissements selon votre façon de travailler', rounds: 'tournées', presale: 'prévente', van: 'vente en camion', load: 'chargement et stock du camion', gps: 'position GPS', credit: 'crédit ou solde du client', collect: 'encaissement', returns: 'retours', empties: 'emballages consignés', prices: 'prix par client ou catégorie', targets: 'objectifs ou commissions', depots: 'plusieurs dépôts', batch: 'lots ou péremption', print: 'impression sur place', offline: 'fonctionne hors ligne', b2b: 'commande par le client', erp: 'lien avec la gestion ou la comptabilité', arabic: 'en arabe', android: 'Android', ios: 'iPhone', windows: 'Windows' },
  en: { custom: 'rounds, orders, truck stock and collections built around the way you work', rounds: 'rounds', presale: 'pre-sales', van: 'van sales', load: 'loading and truck stock', gps: 'GPS position', credit: 'customer credit or balance', collect: 'collection', returns: 'returns', empties: 'returnable packaging', prices: 'prices per customer or category', targets: 'targets or commissions', depots: 'several depots', batch: 'batches or expiry', print: 'printing on the spot', offline: 'works offline', b2b: 'ordering by the customer', erp: 'link with management or accounting', arabic: 'in Arabic', android: 'Android', ios: 'iPhone', windows: 'Windows' },
  ar: { custom: 'الجولات والطلبيات ومخزون الشاحنة والقبض حسب طريقة عملكم', rounds: 'الجولات', presale: 'البيع المسبق', van: 'البيع من الشاحنة', load: 'التحميل ومخزون الشاحنة', gps: 'الموقع عبر GPS', credit: 'ائتمان الزبون أو رصيده', collect: 'القبض', returns: 'المرتجعات', empties: 'العبوات المسترجعة', prices: 'أسعار حسب الزبون أو الفئة', targets: 'الأهداف أو العمولات', depots: 'عدة مستودعات', batch: 'الدفعات أو الصلاحية', print: 'الطباعة في المكان', offline: 'يعمل دون اتصال', b2b: 'طلب من الزبون نفسه', erp: 'ربط بالتسيير أو المحاسبة', arabic: 'بالعربية', android: 'Android', ios: 'iPhone', windows: 'Windows' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} logiciels qui remplissent trois conditions le 24 décembre 2026 : le site s’ouvre ; une page visible s’adresse aux distributeurs, aux grossistes ou aux vendeurs en tournée et nomme au moins deux fonctions propres à ce travail ; l’éditeur affiche un lien avec l’Algérie, soit une adresse ou un numéro, soit un logiciel présenté comme fait pour l’Algérie. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} products that meet three conditions on 24 December 2026: the site loads; a visible page addresses distributors, wholesalers or sellers on rounds and names at least two functions specific to that work; the publisher states a link to Algeria, either an address or phone number, or software presented as made for Algeria. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} برنامجاً تستوفي ثلاثة شروط في 24 ديسمبر 2026: الموقع يُفتح؛ وصفحة ظاهرة تتوجه إلى الموزعين أو تجار الجملة أو البائعين في الجولات وتذكر وظيفتين على الأقل خاصتين بهذا العمل؛ والناشر يذكر صلة بالجزائر: عنواناً أو رقم هاتف، أو برنامجاً مقدَّماً على أنه مصمم للجزائر. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Logiciels de distribution en Algérie 2027 : liste vérifiée de ${TOTAL} logiciels de prévente et de vente en camion`,
    seoTitle: `Logiciel de distribution Algérie 2027 : ${TOTAL} logiciels vérifiés`,
    seoDescription: `Logiciels de distribution en Algérie en 2027 : ${TOTAL} logiciels vérifiés pour distributeurs et grossistes, avec les fonctions annoncées (tournées, prévente, vente en camion, crédit client, hors ligne). Vérifié le 24 décembre 2026.`,
    keywords: 'logiciel distribution algérie, logiciel de distribution, logiciel distributeur algérie, logiciel grossiste algérie, logiciel prévente algérie, logiciel vente en camion, logiciel force de vente algérie, برنامج مندوب المبيعات',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels de distribution proposés en Algérie : ${join(ALL, 'et')}. Tous annoncent l’encaissement des clients. Le tableau montre ce qui les distingue, de la prévente au stock du camion ; Symloop, qui publie cette page, y figure en plus et n’est pas comptée, les autres suivent par ordre alphabétique.`,
    byService: [['Tournées et ordre de passage', 'rounds'], ['Prévente', 'presale'], ['Vente en camion', 'van'], ['Chargement et stock du camion', 'load'], ['Position GPS des visites ou des équipes', 'gps'], ['Crédit ou solde du client', 'credit'], ['Retours', 'returns'], ['Emballages consignés', 'empties'], ['Prix par client ou par catégorie', 'prices'], ['Objectifs ou commissions des vendeurs', 'targets'], ['Plusieurs dépôts', 'depots'], ['Lots ou dates de péremption', 'batch'], ['Impression sur place', 'print'], ['Fonctionne hors ligne', 'offline'], ['Commande passée par le client lui-même', 'b2b'], ['Lien avec un logiciel de gestion ou la comptabilité', 'erp'], ['Utilisable en arabe', 'arabic'], ['Android', 'android'], ['iPhone', 'ios'], ['Windows', 'windows']],
    method: [
      'Nous avons cherché en français, en arabe et en anglais avec des mots simples : « logiciel distribution Algérie », « logiciel grossiste Algérie », « application prévente Algérie », « logiciel force de vente Algérie », « برنامج مندوب المبيعات الجزائر ». Nous avons ensuite lu la page de chaque logiciel le 24 décembre 2026.',
      'Un logiciel de gestion qui cite seulement la distribution dans une liste de métiers n’est pas retenu. Les plateformes de livraison de colis, les logiciels de visite médicale et les logiciels étrangers sans lien affiché avec l’Algérie ne figurent pas ici.',
      'Nous ne reprenons aucun prix, aucun nombre de clients, aucun témoignage, aucun gain promis et aucun nom de personne. Le lien de chaque nom mène à la page lue.',
      'La liste ne classe personne : nous n’avons ni noté ni comparé ces logiciels.',
    ],
    limits: [
      'Nous n’avons installé aucun de ces logiciels : ce qui est indiqué est ce que chaque site annonce. Pendant l’essai, faites une vraie journée : un chargement, un client qui paie la moitié, un retour, une rue sans réseau et le comptage du soir.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister.',
      '« Position GPS » recouvre des choses différentes : une carte des clients, le suivi du camion, ou la preuve que le vendeur était devant le magasin. Faites-le montrer.',
      'Les logiciels sans site d’éditeur, vus seulement sur une boutique d’applications ou dans des petites annonces, ne figurent pas ici.',
      'Cette page n’explique aucune règle de facturation, d’impôt ou de suivi des salariés : posez ces questions à votre comptable ou à votre conseil.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de distribution en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} logiciels vérifiés avec ce que chaque site annonce. Le bon choix dépend de votre façon de vendre (commande la veille ou vente depuis le camion), du nombre de vendeurs, du crédit que vous accordez et du logiciel que votre bureau utilise déjà.`],
      ['Quelle différence entre prévente et vente en camion ?', 'En prévente, le vendeur prend la commande et un livreur l’apporte plus tard : le camion part avec des commandes préparées. En vente en camion, le vendeur vend ce qu’il a à bord et facture sur place : le stock du camion doit être juste à toute heure. Beaucoup de distributeurs font les deux.'],
      ['Quels logiciels gèrent la prévente ?', `${join(has('presale'), 'et')} annoncent la prévente ou la commande prise chez le client. Vérifiez que le vendeur voit le stock réel du dépôt et les prix du client avant de promettre une livraison.`],
      ['Quels logiciels gèrent la vente en camion ?', `${join(has('van'), 'et')} annoncent la vente depuis le camion. Demandez à voir le bon de chargement du matin, le comptage du soir et ce qui se passe quand il manque un carton.`],
      ['Quels logiciels sont faits seulement pour la distribution ?', `${join(kind('field'), 'et')} sont présentés comme des outils de distribution ou de force de vente. ${join(kind('suite'), 'et')} sont des logiciels de gestion plus larges, avec un module ou une page pour les distributeurs.`],
      ['Quels logiciels fonctionnent sans Internet ?', `${join(has('offline'), 'et')} annoncent un fonctionnement hors ligne. Essayez-le vous-même : coupez les données du téléphone, faites trois ventes, puis regardez ce qui arrive au bureau quand le réseau revient.`],
      ['Quels logiciels limitent le crédit des clients ?', `Selon les pages lues, DippoSoft Pro, DirectWay, DropDz Distribution, Insidjam, Pro Distribution SFA, Sahilly POS, Silwane Mobile, Tawzi3 et WahSoft ERP annoncent un plafond de crédit ou un solde maximal par client. Demandez ce qui se passe au dépassement : une alerte, un blocage ou l’accord d’un responsable.`],
      ['Quels logiciels suivent les emballages consignés ?', `${join(has('empties'), 'et')} annoncent un suivi des emballages consignés ou des caisses. DropDz Distribution indique qu’un emballage peut être suivi comme un article, sans promettre un compte par client. Pour les boissons, c’est la première question à poser.`],
      ['Quels logiciels gèrent les dates de péremption ou les lots ?', `${join(has('batch'), 'et')} annoncent les lots ou les dates de péremption. Faites montrer la recherche inverse : à partir d’un lot, la liste des clients qui l’ont reçu.`],
      ['Les clients peuvent-ils commander eux-mêmes ?', `Parmi les pages lues, ${join(has('b2b'), 'et')} décrit une application où les clients du distributeur passent commande. C’est un projet à part quand vous avez des centaines de détaillants : prix de chacun, crédit et heure limite de commande.`],
      ['Existe-t-il un logiciel de distribution en arabe ?', `${join(has('arabic'), 'et')} annoncent un logiciel utilisable en arabe. D’autres ont un site en arabe : demandez si l’application du vendeur l’est aussi, avec les noms des articles et des clients.`],
      ['Quel téléphone faut-il pour les vendeurs ?', `La plupart des logiciels vérifiés annoncent Android. ${join(has('ios'), 'et')} annoncent aussi l’iPhone. Avant d’acheter des appareils, testez sur les téléphones que vos vendeurs ont déjà, avec l’imprimante prévue.`],
      ['Y a-t-il un logiciel de distribution gratuit ?', 'Plusieurs éditeurs annoncent un essai ou une démonstration, ce qui n’est pas la même chose qu’un logiciel gratuit. Nous n’affichons aucun prix. Avant de commencer, demandez comment vous récupérez vos clients, vos soldes et vos ventes si vous arrêtez.'],
      ['Logiciel de distribution prêt à l’emploi ou sur mesure ?', 'Avec quelques camions et des règles simples, un logiciel prêt à l’emploi suffit en général. Le sur-mesure se justifie quand vos prix, vos crédits ou vos emballages suivent des règles que personne d’autre n’a, ou quand il faut relier plusieurs sociétés et dépôts. Symloop construit ces logiciels, avec un périmètre écrit avant de commencer et le code à votre nom.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Prévente et commerciaux terrain : tournée, commande et recouvrement (guide)', PRESALE], ['Portail de commande pour grossiste : les détaillants commandent eux-mêmes (guide)', PORTAL], ['Logiciels de gestion de stock en Algérie', '/logiciels-gestion-de-stock-algerie/'], ['Logiciels de gestion commerciale en Algérie', '/logiciels-gestion-commerciale-algerie/'], ['Suivi GPS de véhicules en Algérie', '/suivi-gps-vehicules-algerie/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Distribution software in Algeria 2027: a verified list of ${TOTAL} pre-sales and van-sales products`,
    seoTitle: `Distribution software Algeria 2027: ${TOTAL} verified products`,
    seoDescription: `Distribution software in Algeria in 2027: ${TOTAL} verified products for distributors and wholesalers, with the functions each states (rounds, pre-sales, van sales, customer credit, offline). Verified on 24 December 2026.`,
    keywords: 'distribution software algeria, distributor software algeria, wholesale software algeria, van sales software algeria, pre-sales app algeria, field sales software algeria, sfa algeria',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} distribution software products offered in Algeria: ${join(ALL, 'and')}. All of them state collection of customer payments. The table shows what sets them apart, from pre-sales to truck stock; Symloop, which publishes this page, is listed in addition and not counted, and the others follow in alphabetical order.`,
    byService: [['Rounds and visit order', 'rounds'], ['Pre-sales', 'presale'], ['Van sales', 'van'], ['Loading and truck stock', 'load'], ['GPS position of visits or teams', 'gps'], ['Customer credit or balance', 'credit'], ['Returns', 'returns'], ['Returnable packaging', 'empties'], ['Prices per customer or category', 'prices'], ['Seller targets or commissions', 'targets'], ['Several depots', 'depots'], ['Batches or expiry dates', 'batch'], ['Printing on the spot', 'print'], ['Works offline', 'offline'], ['Orders placed by the customer', 'b2b'], ['Link with management software or accounting', 'erp'], ['Usable in Arabic', 'arabic'], ['Android', 'android'], ['iPhone', 'ios'], ['Windows', 'windows']],
    method: [
      'We searched in French, Arabic and English with simple words such as “logiciel distribution Algérie”, “logiciel grossiste Algérie”, “application prévente Algérie”, “برنامج مندوب المبيعات الجزائر” and “van sales Algeria”. We then read each product’s page on 24 December 2026.',
      'Management software that only names distribution in a list of trades is not kept. Parcel-delivery platforms, medical-representative software and foreign software with no stated link to Algeria are not here.',
      'We report no prices, no customer counts, no testimonials, no promised gains and no person’s name. Each name links to the page read.',
      'The list ranks nobody: we have neither scored nor compared these products.',
    ],
    limits: [
      'We installed none of these products: what is shown is what each site states. During the trial, run a real day: a loading, a customer who pays half, a return, a street with no network and the evening count.',
      'A function missing from the table was not written on the pages read; it may still exist.',
      '“GPS position” covers different things: a map of customers, tracking of the truck, or proof that the seller stood in front of the shop. Ask to see it.',
      'Software with no publisher’s site, seen only in an app store or in classified ads, is not here.',
      'This page explains no rule on invoicing, tax or staff tracking: put those questions to your accountant or adviser.',
    ],
    fix: 'Something is wrong, or your software is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best distribution software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified products with what each site states. The right choice depends on the way you sell (order the day before or sale from the truck), the number of sellers, the credit you grant and the software your office already uses.`],
      ['What is the difference between pre-sales and van sales?', 'In pre-sales, the seller takes the order and a driver brings it later: the truck leaves with prepared orders. In van sales, the seller sells what is on board and invoices on the spot: the truck’s stock must be right at any time. Many distributors do both.'],
      ['Which products handle pre-sales?', `${join(has('presale'), 'and')} state pre-sales or orders taken at the customer’s. Check that the seller sees the depot’s real stock and the customer’s prices before promising a delivery.`],
      ['Which products handle van sales?', `${join(has('van'), 'and')} state sales from the truck. Ask to see the morning loading slip, the evening count and what happens when a carton is missing.`],
      ['Which products are made only for distribution?', `${join(kind('field'), 'and')} are presented as distribution or sales-force tools. ${join(kind('suite'), 'and')} are wider management software with a module or a page for distributors.`],
      ['Which products work without internet?', `${join(has('offline'), 'and')} state offline use. Try it yourself: switch off the phone’s data, make three sales, then look at what reaches the office when the network returns.`],
      ['Which products limit customer credit?', 'According to the pages read, DippoSoft Pro, DirectWay, DropDz Distribution, Insidjam, Pro Distribution SFA, Sahilly POS, Silwane Mobile, Tawzi3 and WahSoft ERP state a credit limit or a maximum balance per customer. Ask what happens above the limit: an alert, a block or a manager’s approval.'],
      ['Which products track returnable packaging?', `${join(has('empties'), 'and')} state tracking of returnable packaging or crates. DropDz Distribution says packaging can be followed as an item, without promising an account per customer. For drinks, this is the first question to ask.`],
      ['Which products handle expiry dates or batches?', `${join(has('batch'), 'and')} state batches or expiry dates. Ask to see the reverse search: from one batch, the list of customers who received it.`],
      ['Can customers place orders themselves?', `Among the pages read, ${join(has('b2b'), 'and')} describes an application where the distributor’s customers place orders. It is a project of its own when you have hundreds of retailers: each one’s prices, credit and a cut-off time for orders.`],
      ['Is there distribution software in Arabic?', `${join(has('arabic'), 'and')} state software usable in Arabic. Others have a website in Arabic: ask whether the seller’s application is too, with the names of items and customers.`],
      ['Which phone do the sellers need?', `Most of the verified products state Android. ${join(has('ios'), 'and')} also state iPhone. Before buying devices, test on the phones your sellers already have, with the printer you plan to use.`],
      ['Is there free distribution software?', 'Several publishers state a trial or a demo, which is not the same as free software. We show no price. Before starting, ask how you get your customers, balances and sales back if you stop.'],
      ['Ready-made or custom distribution software?', 'With a few trucks and simple rules, ready-made software is usually enough. Custom work is justified when your prices, credit or packaging follow rules nobody else has, or when several companies and depots must be connected. Symloop builds this software, with a written scope before starting and the code in your name.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page describing your software. Listing is free.'],
    ],
    related: [['Pre-sales and field sales: rounds, orders and collection (guide)', PRESALE], ['Ordering portal for a wholesaler: retailers order by themselves (guide)', PORTAL], ['Stock management software in Algeria', '/logiciels-gestion-de-stock-algerie/'], ['Commercial management software in Algeria', '/logiciels-gestion-commerciale-algerie/'], ['Vehicle GPS tracking in Algeria', '/suivi-gps-vehicules-algerie/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برامج التوزيع في الجزائر 2027: قائمة موثقة من ${TOTAL} برنامجاً للبيع المسبق والبيع من الشاحنة`,
    seoTitle: `برنامج توزيع ومندوبي مبيعات في الجزائر 2027: ${TOTAL} برنامجاً موثقاً`,
    seoDescription: `برامج التوزيع في الجزائر سنة 2027: ${TOTAL} برنامجاً موثقاً للموزعين وتجار الجملة مع الوظائف المعلنة (الجولات، البيع المسبق، البيع من الشاحنة، ائتمان الزبون، دون اتصال). تم التحقق في 24 ديسمبر 2026.`,
    keywords: 'برنامج مندوب المبيعات, برنامج المندوبين, برنامج توزيع الجزائر, برنامج الموزعين, برنامج تجارة الجملة الجزائر, برنامج البيع من الشاحنة',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برنامجاً للتوزيع ومندوبي المبيعات معروضة في الجزائر: ${joinAr(ALL)}. وتعلن كلها قبض أموال الزبائن. ويبيّن الجدول ما يميّز بعضها عن بعض، من البيع المسبق إلى مخزون الشاحنة؛ وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة، والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['الجولات وترتيب المرور', 'rounds'], ['البيع المسبق', 'presale'], ['البيع من الشاحنة', 'van'], ['التحميل ومخزون الشاحنة', 'load'], ['موقع الزيارات أو الفرق عبر GPS', 'gps'], ['ائتمان الزبون أو رصيده', 'credit'], ['المرتجعات', 'returns'], ['العبوات المسترجعة', 'empties'], ['أسعار حسب الزبون أو الفئة', 'prices'], ['أهداف البائعين أو عمولاتهم', 'targets'], ['عدة مستودعات', 'depots'], ['الدفعات أو تواريخ الصلاحية', 'batch'], ['الطباعة في المكان', 'print'], ['يعمل دون اتصال', 'offline'], ['طلبيات يسجلها الزبون نفسه', 'b2b'], ['ربط ببرنامج تسيير أو بالمحاسبة', 'erp'], ['يُستعمل بالعربية', 'arabic'], ['Android', 'android'], ['iPhone', 'ios'], ['Windows', 'windows']],
    method: [
      'بحثنا بالفرنسية والعربية والإنجليزية بكلمات بسيطة مثل «برنامج مندوب المبيعات الجزائر» و«برنامج التوزيع الجزائر» و«logiciel distribution Algérie» و«application prévente Algérie». ثم قرأنا صفحة كل برنامج في 24 ديسمبر 2026.',
      'برنامج التسيير الذي يكتفي بذكر التوزيع ضمن قائمة مهن لا يُدرج. ومنصات توصيل الطرود، وبرامج المندوبين الطبيين، والبرامج الأجنبية التي لا تذكر صلة بالجزائر غير مذكورة هنا.',
      'لا ننقل أي سعر، ولا عدد زبائن، ولا شهادات، ولا أرباحاً موعودة، ولا اسم أي شخص. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
      'القائمة لا تصنّف أحداً: لم ننقّط هذه البرامج ولم نقارن بينها.',
    ],
    limits: [
      'لم نثبّت أياً من هذه البرامج: المذكور هو ما يعلنه كل موقع. أثناء التجربة، جرّبوا يوماً حقيقياً: تحميل، وزبون يدفع النصف، ومرتجع، وشارع بلا شبكة، وجرد المساء.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة.',
      'عبارة «الموقع عبر GPS» تشمل أشياء مختلفة: خريطة الزبائن، أو تتبع الشاحنة، أو إثبات أن البائع كان أمام المحل. اطلبوا رؤية ذلك.',
      'البرامج التي ليس لناشرها موقع، ولا تظهر إلا في متجر تطبيقات أو في الإعلانات المبوّبة، غير مذكورة هنا.',
      'لا تشرح هذه الصفحة أي قاعدة تخص الفوترة أو الضرائب أو تتبع العمال: اطرحوا هذه الأسئلة على محاسبكم أو مستشاركم.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج توزيع في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} برنامجاً موثقاً مع ما يعلنه كل موقع. والاختيار الصحيح يتوقف على طريقة بيعكم (طلبية في اليوم السابق أو بيع من الشاحنة)، وعدد البائعين، والائتمان الذي تمنحونه، والبرنامج الذي يستعمله مكتبكم.`],
      ['ما الفرق بين البيع المسبق والبيع من الشاحنة؟', 'في البيع المسبق يأخذ المندوب الطلبية ثم يوصلها سائق لاحقاً: تنطلق الشاحنة بطلبيات محضّرة. وفي البيع من الشاحنة يبيع المندوب ما على متنها ويصدر الفاتورة في المكان: يجب أن يكون مخزون الشاحنة صحيحاً في كل ساعة. وكثير من الموزعين يجمعون بين الطريقتين.'],
      ['ما هي البرامج التي تدير البيع المسبق؟', `تعلن البرامج التالية البيع المسبق أو أخذ الطلبية لدى الزبون: ${joinAr(has('presale'))}. تحققوا من أن المندوب يرى مخزون المستودع الحقيقي وأسعار الزبون قبل أن يعد بالتوصيل.`],
      ['ما هي البرامج التي تدير البيع من الشاحنة؟', `تعلن البرامج التالية البيع من الشاحنة: ${joinAr(has('van'))}. اطلبوا رؤية وصل التحميل الصباحي، وجرد المساء، وما يحدث عندما تنقص كرتونة.`],
      ['ما هي البرامج المخصصة للتوزيع وحده؟', `تُقدَّم البرامج التالية كأدوات توزيع أو قوة بيع: ${joinAr(kind('field'))}. أما برامج التسيير الأوسع التي لها وحدة أو صفحة للموزعين فهي: ${joinAr(kind('suite'))}.`],
      ['ما هي البرامج التي تعمل دون إنترنت؟', `تعلن البرامج التالية العمل دون اتصال: ${joinAr(has('offline'))}. جرّبوا ذلك بأنفسكم: أوقفوا بيانات الهاتف، وسجّلوا ثلاث مبيعات، ثم انظروا ما يصل إلى المكتب عند عودة الشبكة.`],
      ['ما هي البرامج التي تحدّ من ائتمان الزبائن؟', 'حسب الصفحات المقروءة، تعلن البرامج التالية سقف ائتمان أو رصيداً أقصى لكل زبون: DippoSoft Pro، DirectWay، DropDz Distribution، Insidjam، Pro Distribution SFA، Sahilly POS، Silwane Mobile، Tawzi3 وWahSoft ERP. اسألوا عمّا يحدث عند تجاوزه: تنبيه، أو منع، أو موافقة مسؤول.'],
      ['ما هي البرامج التي تتابع العبوات المسترجعة؟', `يعلن ${joinAr(has('empties'))} متابعة العبوات المسترجعة أو الصناديق. ويذكر DropDz Distribution أن العبوة يمكن متابعتها كسلعة، دون وعد بحساب لكل زبون. وفي المشروبات، هذا أول سؤال يُطرح.`],
      ['ما هي البرامج التي تدير تواريخ الصلاحية أو الدفعات؟', `تعلن البرامج التالية الدفعات أو تواريخ الصلاحية: ${joinAr(has('batch'))}. اطلبوا رؤية البحث العكسي: انطلاقاً من دفعة واحدة، قائمة الزبائن الذين استلموها.`],
      ['هل يستطيع الزبائن تسجيل طلبياتهم بأنفسهم؟', `من بين الصفحات المقروءة، يصف ${joinAr(has('b2b'))} تطبيقاً يسجّل فيه زبائن الموزع طلبياتهم. وهو مشروع قائم بذاته عندما يكون لديكم مئات تجار التجزئة: أسعار كل واحد، وائتمانه، وآخر ساعة للطلب.`],
      ['هل يوجد برنامج توزيع بالعربية؟', `تعلن البرامج التالية استعمالاً بالعربية: ${joinAr(has('arabic'))}. ولبرامج أخرى موقع بالعربية: اسألوا هل تطبيق المندوب كذلك، مع أسماء السلع والزبائن.`],
      ['أي هاتف يحتاجه المندوبون؟', `تعلن أغلب البرامج الموثقة نظام Android. ويعلن ${joinAr(has('ios'))} أيضاً iPhone. وقبل شراء الأجهزة، جرّبوا على الهواتف التي يملكها المندوبون، مع الطابعة المقررة.`],
      ['هل يوجد برنامج مندوب مبيعات مجاني؟', 'يعلن عدة ناشرين تجربة أو عرضاً توضيحياً، وهذا ليس برنامجاً مجانياً. لا نعرض أي سعر. وقبل البدء، اسألوا كيف تسترجعون زبائنكم وأرصدتهم ومبيعاتكم إذا توقفتم.'],
      ['برنامج توزيع جاهز أم على المقاس؟', 'مع بضع شاحنات وقواعد بسيطة، يكفي عادةً برنامج جاهز. والعمل على المقاس مبرَّر عندما تتبع أسعاركم أو ائتمانكم أو عبواتكم قواعد لا يملكها غيركم، أو عندما يجب ربط عدة شركات ومستودعات. تبني Symloop هذه البرمجيات، بنطاق مكتوب قبل البدء والكود باسمكم.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['البيع المسبق ومندوبو الميدان: الجولة والطلبية والتحصيل (دليل)', PRESALE], ['بوابة طلبيات لتاجر الجملة: تجار التجزئة يطلبون بأنفسهم (دليل)', PORTAL], ['برامج تسيير المخزون في الجزائر', '/logiciels-gestion-de-stock-algerie/'], ['برامج التسيير التجاري في الجزائر', '/logiciels-gestion-commerciale-algerie/'], ['تتبع المركبات عبر GPS في الجزائر', '/suivi-gps-vehicules-algerie/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['التقنية في الجزائر: كل قوائمنا', '/tech-algerie/'], ['لنتحدث عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-distribution-algerie" content={CONTENT} items={DISTRIBUTION_SOFTWARE} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
