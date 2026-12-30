// /logiciels-gestion-magasin-algerie/ — source page: verified list of software to run a shop other than a
// food shop in Algeria (FR / EN / AR). Data: src/data/sources/algeria-shop-software.js.
// Every count covers only the software checked against the criteria; Symloop is listed in addition and
// not counted. No prices. Food shops have their own page: /logiciels-superette-algerie/.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { SHOP_SOFTWARE, VERIFIED_ON } from '../data/sources/algeria-shop-software';

const CLOTHES = '/blog/logiciel-boutique-pret-a-porter-magasin-de-vetements-algerie-2027-stock-par-taille-et-couleur-echanges-mise-de-cote-instagram-fin-de-saison/';
const PARTS = '/blog/logiciel-pieces-auto-algerie-2027-magasin-pieces-detachees-recherche-par-vehicule-references-equivalentes-emplacements-demandes-non-servies/';
const HARDWARE = '/blog/logiciel-quincaillerie-materiaux-de-construction-algerie-2027-caisse-stock-unites-multiples-credit-artisans-marchandise-payee-non-enlevee/';
const OPTICS = '/blog/logiciel-opticien-algerie-2027-ordonnances-montures-verres-commandes-atelier-relances/';
const JEWEL = '/blog/logiciel-bijouterie-algerie-2027-prix-au-gramme-du-jour-etiquette-par-piece-reprise-de-vieil-or-reparations-acomptes-inventaire-au-poids/';
const BOOKS = '/blog/logiciel-librairie-papeterie-algerie-2027-rentree-scolaire-listes-de-fournitures-en-kits-manuels-commandes-clients-invendus-stock-par-saison/';

const CHECKED = SHOP_SOFTWARE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (...keys) => names(CHECKED.filter((x) => keys.every((k) => x.services.includes(k))));
const trade = (...keys) => names(CHECKED.filter((x) => keys.some((k) => (x.trades || []).includes(k))));
const both = (t, s) => names(CHECKED.filter((x) => (x.trades || []).includes(t) && x.services.includes(s)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const where = (key) => names(CHECKED.filter((x) => x.data === key));
const offer = (key) => names(CHECKED.filter((x) => x.offer === key));
const ARABIC = names(CHECKED.filter((x) => x.arabic));
const GENERAL = kind('general').length;

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', several: 'Plusieurs types de magasins cités', clothing: 'Vêtements et chaussures', hardware: 'Quincaillerie, matériaux et pièces auto', phones: 'Magasins et ateliers de téléphones', optics: 'Opticiens', general: 'Magasins en général' },
  en: { builder: 'Custom-built', several: 'Several kinds of shop named', clothing: 'Clothing and shoes', hardware: 'Hardware, building materials and car parts', phones: 'Phone shops and repair workshops', optics: 'Opticians', general: 'Shops in general' },
  ar: { builder: 'على المقاس', several: 'عدة أنواع من المحلات مذكورة', clothing: 'الملابس والأحذية', hardware: 'الخردوات ومواد البناء وقطع الغيار', phones: 'محلات الهواتف وورشات تصليحها', optics: 'محلات النظارات', general: 'المحلات عموماً' },
};
const FEATURE_LABELS = {
  fr: { custom: 'caisse, stock, plusieurs magasins et boutique en ligne construits selon votre façon de vendre', till: 'caisse ou vente au comptoir', barcode: 'code-barres', labels: 'étiquettes', stock: 'stock', variants: 'tailles ou couleurs', serial: 'IMEI ou numéros de série', units: 'plusieurs unités', equivalents: 'références équivalentes', credit: 'crédit client', purchases: 'achats et fournisseurs', returns: 'retours ou échanges', shops: 'plusieurs magasins', offline: 'sans Internet', mobile: 'application mobile', online: 'lien avec une boutique en ligne' },
  en: { custom: 'till, stock, several shops and online shop built around the way you sell', till: 'till or counter sale', barcode: 'barcode', labels: 'labels', stock: 'stock', variants: 'sizes or colours', serial: 'IMEI or serial numbers', units: 'several units', equivalents: 'equivalent references', credit: 'customer credit', purchases: 'purchases and suppliers', returns: 'returns or exchanges', shops: 'several shops', offline: 'without the internet', mobile: 'mobile application', online: 'link with an online shop' },
  ar: { custom: 'نقطة البيع والمخزون وعدة محلات ومتجر إلكتروني حسب طريقة بيعكم', till: 'نقطة البيع', barcode: 'الباركود', labels: 'الملصقات', stock: 'المخزون', variants: 'المقاسات أو الألوان', serial: 'IMEI أو الأرقام التسلسلية', units: 'عدة وحدات', equivalents: 'المراجع المكافئة', credit: 'ديون الزبائن', purchases: 'المشتريات والموردون', returns: 'الإرجاع أو الاستبدال', shops: 'عدة محلات', offline: 'بلا إنترنت', mobile: 'تطبيق للهاتف', online: 'ربط مع متجر إلكتروني' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} logiciels qui remplissent trois conditions le 25 décembre 2026 : le site de l’éditeur s’ouvre en connexion sécurisée et présente le produit ; la page lue cite un type de magasin non alimentaire, ou les magasins en général, et décrit au moins deux fonctions du travail d’un magasin ; un lien avec l’Algérie est écrit. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} products that meet three conditions on 25 December 2026: the publisher’s site loads over a secure connection and presents the product; the page read names a kind of non-food shop, or shops in general, and describes at least two functions of shop work; a link to Algeria is written. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} برنامجاً تستوفي ثلاثة شروط في 25 ديسمبر 2026: موقع الناشر يُفتح باتصال آمن ويعرض المنتج؛ والصفحة المقروءة تذكر نوعاً من المحلات غير الغذائية، أو المحلات عموماً، وتصف وظيفتين على الأقل من عمل المحل؛ وصلة بالجزائر مكتوبة. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};
const FUNCTIONS = ['till', 'variants', 'serial', 'units', 'equivalents', 'labels', 'credit', 'returns', 'shops', 'offline', 'mobile', 'online'];

const CONTENT = {
  fr: {
    title: `Logiciel de gestion de magasin en Algérie 2027 : liste vérifiée de ${TOTAL} logiciels (vêtements, téléphones, quincaillerie, pièces auto)`,
    seoTitle: `Logiciel gestion magasin Algérie 2027 : ${TOTAL} logiciels vérifiés`,
    seoDescription: `Logiciels de gestion de magasin en Algérie : ${TOTAL} logiciels vérifiés pour vêtements, téléphones, quincaillerie, pièces auto, optique. Caisse, tailles, IMEI, crédit.`,
    keywords: 'logiciel gestion magasin algérie, logiciel gestion magasin, logiciel gestion boutique, logiciel magasin vêtement algérie, logiciel magasin téléphone, logiciel quincaillerie algérie, logiciel pièces auto algérie, برنامج تسيير محل تجاري',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels pour gérer un magasin en Algérie, hors alimentation : ${trade('clothing').length} citent les vêtements, ${trade('phones').length} les téléphones, ${trade('hardware', 'materials').length} la quincaillerie ou les matériaux, ${trade('parts').length} les pièces auto, et ${GENERAL} se présentent pour les magasins en général. Partez de ce que vous vendez : un magasin de vêtements a besoin des tailles et des couleurs, un magasin de téléphones de l’IMEI, une quincaillerie de la vente au mètre et au kilo. Symloop, qui publie cette page, y figure en plus et n’est pas comptée ; les autres suivent par ordre alphabétique.`,
    byService: FUNCTIONS.map((k) => [{ till: 'Caisse ou vente au comptoir', variants: 'Tailles ou couleurs', serial: 'IMEI ou numéros de série', units: 'Vente dans plusieurs unités (pièce, carton, mètre, kilo)', equivalents: 'Références équivalentes', labels: 'Impression d’étiquettes', credit: 'Crédit et dettes des clients', returns: 'Retours ou échanges', shops: 'Plusieurs magasins', offline: 'Travail sans Internet', mobile: 'Application mobile', online: 'Lien avec une boutique en ligne' }[k], k]),
    method: [
      'Nous avons cherché en arabe et en français, sur le web et dans les magasins d’applications, avec des mots simples : « برنامج تسيير محل تجاري », « logiciel gestion magasin », « logiciel gestion boutique », puis métier par métier. Nous avons ensuite lu le site de chaque produit le 25 décembre 2026.',
      'Ne sont pas retenus : les logiciels réservés aux supérettes, aux restaurants ou aux pharmacies, qui ont leurs propres listes ; les applications présentes dans un magasin d’applications sans site de leur éditeur ; les pages dont nous n’avons pu lire que le titre ou la description ; les sites qui ne se sont pas ouverts ; les agences, les places de marché et les programmes publiés seulement sous forme de code.',
      'Une fonction annoncée « bientôt » n’est pas cochée. Une fonction est cochée quand le site l’écrit, pas quand elle semble évidente.',
      'Nous ne reprenons aucun prix, aucune note, aucun nombre de clients et aucun nom de personne. La liste ne classe personne.',
    ],
    limits: [
      'Nous n’avons installé aucun de ces logiciels : le tableau reprend ce que chaque site annonce.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister. Demandez une démonstration sur vos propres articles.',
      'Un même éditeur peut avoir un produit par métier. Une fonction peut dépendre de la version ou de la formule choisie : faites préciser laquelle.',
      'Certains sites sont anciens ou incomplets ; nous le signalons quand la page le montre. Vérifiez qu’une personne répond avant de saisir votre stock.',
      'Cette page ne dit pas si un logiciel ou ses factures respectent une règle particulière : demandez-le à l’éditeur et à votre comptable.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de gestion de magasin en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} logiciels vérifiés. Choisissez d’abord ceux qui citent votre type de magasin, puis essayez-en deux avec vingt de vos articles les plus difficiles : une taille épuisée, un retour, une vente à crédit.`],
      ['Quel logiciel pour un magasin de vêtements ou de chaussures ?', `Citent les vêtements ou les chaussures : ${join(trade('clothing', 'shoes'), 'et')}. Parmi eux, annoncent les tailles ou les couleurs : ${join(both('clothing', 'variants'), 'et')}.`],
      ['Quel logiciel pour un magasin de téléphones ?', `Citent les téléphones : ${join(trade('phones'), 'et')}. Parmi eux, annoncent le suivi par IMEI ou numéro de série : ${join(both('phones', 'serial'), 'et')}.`],
      ['Quel logiciel pour une quincaillerie ou des matériaux de construction ?', `Citent la quincaillerie ou les matériaux : ${join(trade('hardware', 'materials'), 'et')}. Vérifiez la vente au mètre, au kilo et au sac d’un même article, et la marchandise payée mais pas encore enlevée.`],
      ['Quel logiciel pour un magasin de pièces auto ?', `Citent les pièces auto : ${join(trade('parts'), 'et')}. Annoncent des références équivalentes : ${join(has('equivalents'), 'et')}.`],
      ['Quel logiciel pour une parfumerie, une librairie ou l’électroménager ?', `Cosmétique ou parfumerie : ${join(trade('cosmetics'), 'et')}. Librairie ou papeterie : ${join(trade('stationery'), 'et')}. Électroménager : ${join(trade('appliances'), 'et')}.`],
      ['Quel logiciel pour un opticien ou une bijouterie ?', `Optique : ${join(trade('optics'), 'et')}. Bijouterie : ${join(trade('jewellery'), 'et')}.`],
      ['Quels logiciels fonctionnent sans Internet ?', `${has('offline').length} logiciels de la liste l’annoncent : ${join(has('offline'), 'et')}. Pendant l’essai, coupez le réseau, vendez trois articles, puis remettez-le et comparez le stock.`],
      ['Quels logiciels gèrent le crédit des clients ?', `${has('credit').length} logiciels citent le crédit ou les dettes des clients. Demandez à voir le relevé d’un client après deux achats et un versement partiel.`],
      ['Quels logiciels gèrent plusieurs magasins ?', `L’annoncent : ${join(has('shops'), 'et')}. Demandez si un transfert reste visible tant que le deuxième magasin n’a pas confirmé la réception.`],
      ['Quels logiciels relient le magasin et une boutique en ligne ?', `L’annoncent : ${join(has('online'), 'et')}. Vérifiez qu’un article vendu au comptoir disparaît du site, et l’inverse.`],
      ['Existe-t-il un logiciel de gestion de magasin en arabe ?', `Oui. Ces logiciels écrivent que leur interface existe en arabe : ${join(ARABIC, 'et')}. D’autres ont une page en arabe sans préciser la langue du logiciel.`],
      ['Y a-t-il un logiciel de gestion de magasin gratuit ?', `Annoncent une version gratuite : ${join(offer('free'), 'et')}. Un essai ou une démonstration est annoncé par ${offer('trial').length} autres. Nous n’affichons aucun prix : demandez ce que la version gratuite ne fait pas, et comment exporter vos articles et vos dettes clients si vous partez.`],
      ['Où sont gardées les données du magasin ?', `${where('pc').length} logiciels écrivent que les données restent sur l’appareil du magasin. ${join(where('algeria'), 'et')} annonce un hébergement en Algérie. ${join(where('choice'), 'et')} laisse le choix entre son cloud et votre serveur. Quand tout est sur un seul ordinateur, demandez comment se fait la copie de secours et testez-la.`],
      ['Et pour une supérette ou une alimentation générale ?', 'Nous avons une liste séparée des logiciels pour supérettes, avec la balance et les dates d’expiration. Le lien est en bas de cette page.'],
      ['Logiciel prêt à l’emploi ou sur mesure pour un magasin ?', 'Pour un magasin seul, commencez par essayer un logiciel de cette liste. Le sur-mesure se justifie quand plusieurs magasins, un dépôt et un site de vente partagent le même stock, quand votre façon de vendre n’existe dans aucun produit, ou quand vous créez vous-même un logiciel pour les commerçants. Symloop construit ces logiciels, avec un périmètre écrit avant de commencer et le code à votre nom.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Magasin de vêtements : tailles, couleurs, échanges et fin de saison (guide)', CLOTHES], ['Quincaillerie et matériaux : unités, crédit et marchandise non enlevée (guide)', HARDWARE], ['Magasin de pièces auto : véhicule et références équivalentes (guide)', PARTS], ['Opticien (guide)', OPTICS], ['Bijouterie (guide)', JEWEL], ['Librairie et papeterie (guide)', BOOKS], ['Logiciels pour supérette', '/logiciels-superette-algerie/'], ['Logiciels de gestion de stock et de caisse', '/logiciels-gestion-de-stock-algerie/'], ['Logiciels de gestion commerciale', '/logiciels-gestion-commerciale-algerie/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Shop management software in Algeria 2027: a verified list of ${TOTAL} products (clothing, phones, hardware, car parts)`,
    seoTitle: `Shop management software Algeria 2027: ${TOTAL} verified products`,
    seoDescription: `Shop management software in Algeria in 2027: ${TOTAL} verified products for clothing, phones, hardware, car parts and optics. Till, sizes, IMEI, customer credit.`,
    keywords: 'shop management software algeria, retail software algeria, store management software algeria, clothing shop software algeria, phone shop software algeria, hardware store software algeria, car parts software algeria, pos software algeria',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} software products to run a shop in Algeria, food shops excluded: ${trade('clothing').length} name clothing, ${trade('phones').length} phones, ${trade('hardware', 'materials').length} hardware or building materials, ${trade('parts').length} car parts, and ${GENERAL} are presented for shops in general. Start from what you sell: a clothing shop needs sizes and colours, a phone shop needs the IMEI, a hardware store needs sale by the metre and by the kilo. Symloop, which publishes this page, is listed in addition and not counted; the others follow in alphabetical order.`,
    byService: FUNCTIONS.map((k) => [{ till: 'Till or counter sale', variants: 'Sizes or colours', serial: 'IMEI or serial numbers', units: 'Sale in several units (piece, box, metre, kilo)', equivalents: 'Equivalent references', labels: 'Label printing', credit: 'Customer credit and debts', returns: 'Returns or exchanges', shops: 'Several shops', offline: 'Work without the internet', mobile: 'Mobile application', online: 'Link with an online shop' }[k], k]),
    method: [
      'We searched in Arabic and in French, on the web and in application stores, with simple words: “برنامج تسيير محل تجاري”, “logiciel gestion magasin”, “logiciel gestion boutique”, then trade by trade. We then read each product’s site on 25 December 2026.',
      'Not kept: software only for superettes, restaurants or pharmacies, which have their own lists; applications listed in an application store with no site of their publisher; pages where we could read only the title or the description; sites that did not load; agencies, marketplaces and programs published only as code.',
      'A function announced as coming soon is not ticked. A function is ticked when the site writes it, not when it seems obvious.',
      'We report no price, no rating, no number of customers and no person’s name. The list ranks nobody.',
    ],
    limits: [
      'We installed none of these products: the table reports what each site states.',
      'A function missing from the table was not written on the pages read; it may exist. Ask for a demonstration on your own articles.',
      'One publisher may have one product per trade. A function may depend on the version or plan chosen: ask which one.',
      'Some sites are old or incomplete; we say so when the page shows it. Check that somebody answers before you enter your stock.',
      'This page does not say whether a product or its invoices comply with a given rule: ask the publisher and your accountant.',
    ],
    fix: 'Is something wrong, or is your software missing? Write to us with the link to the page that describes it and we will correct it:',
    faq: [
      ['What is the best shop management software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified products. First keep those that name your kind of shop, then try two of them with twenty of your most difficult articles: a size out of stock, a return, a sale on credit.`],
      ['Which software for a clothing or shoe shop?', `These name clothing or shoes: ${join(trade('clothing', 'shoes'), 'and')}. Among them, these state sizes or colours: ${join(both('clothing', 'variants'), 'and')}.`],
      ['Which software for a phone shop?', `These name phones: ${join(trade('phones'), 'and')}. Among them, these state follow-up by IMEI or serial number: ${join(both('phones', 'serial'), 'and')}.`],
      ['Which software for a hardware store or building materials?', `These name hardware or building materials: ${join(trade('hardware', 'materials'), 'and')}. Check that one article can be sold by the metre, the kilo and the bag, and how goods paid for but not yet collected are followed.`],
      ['Which software for a car parts shop?', `These name car parts: ${join(trade('parts'), 'and')}. These state equivalent references: ${join(has('equivalents'), 'and')}.`],
      ['Which software for perfume, books or home appliances?', `Cosmetics or perfume: ${join(trade('cosmetics'), 'and')}. Books or stationery: ${join(trade('stationery'), 'and')}. Home appliances: ${join(trade('appliances'), 'and')}.`],
      ['Which software for an optician or a jeweller?', `Optics: ${join(trade('optics'), 'and')}. Jewellery: ${join(trade('jewellery'), 'and')}.`],
      ['Which products work without the internet?', `${has('offline').length} products on the list state it: ${join(has('offline'), 'and')}. During the trial, cut the network, sell three articles, then reconnect and compare the stock.`],
      ['Which products handle customer credit?', `${has('credit').length} products name customer credit or debts. Ask to see a customer’s statement after two purchases and one part payment.`],
      ['Which products handle several shops?', `These state it: ${join(has('shops'), 'and')}. Ask whether a transfer stays visible until the second shop has confirmed receipt.`],
      ['Which products link the shop and an online shop?', `These state it: ${join(has('online'), 'and')}. Check that an article sold at the counter disappears from the site, and the other way round.`],
      ['Is there shop management software in Arabic?', `Yes. These products write that their interface exists in Arabic: ${join(ARABIC, 'and')}. Others have a page in Arabic without stating the language of the software.`],
      ['Is there free shop management software?', `These announce a free version: ${join(offer('free'), 'and')}. A trial or demo is announced by ${offer('trial').length} others. We show no price: ask what the free version does not do, and how to export your articles and customer debts if you leave.`],
      ['Where is the shop’s data kept?', `${where('pc').length} products write that the data stays on the shop’s own device. ${join(where('algeria'), 'and')} states hosting in Algeria. ${join(where('choice'), 'and')} offers its own cloud or your server. When everything is on one computer, ask how the backup is made and test it.`],
      ['What about a superette or grocery?', 'We have a separate list of software for superettes, with scales and expiry dates. The link is at the bottom of this page.'],
      ['Ready-made or custom software for a shop?', 'For a single shop, start by trying a product on this list. Custom software is justified when several shops, a warehouse and a sales site share the same stock, when no product matches the way you sell, or when you are creating software for shopkeepers yourself. Symloop builds this software, with a written scope before starting and the code in your name.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page that describes your software. Listing is free.'],
    ],
    related: [['Clothing shop: sizes, colours, exchanges and end of season (guide)', CLOTHES], ['Hardware and building materials: units, credit and goods not collected (guide)', HARDWARE], ['Car parts shop: vehicle and equivalent references (guide)', PARTS], ['Optician (guide)', OPTICS], ['Jeweller (guide)', JEWEL], ['Books and stationery (guide)', BOOKS], ['Software for superettes', '/logiciels-superette-algerie/'], ['Stock and till software', '/logiciels-gestion-de-stock-algerie/'], ['Commercial management software', '/logiciels-gestion-commerciale-algerie/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برنامج تسيير محل تجاري في الجزائر 2027: قائمة موثقة من ${TOTAL} برنامجاً (الملابس، الهواتف، الخردوات، قطع الغيار)`,
    seoTitle: `برنامج تسيير محل تجاري في الجزائر 2027: ${TOTAL} برنامجاً موثقاً`,
    seoDescription: `برامج تسيير المحلات التجارية في الجزائر سنة 2027: ${TOTAL} برنامجاً موثقاً لمحلات الملابس والهواتف والخردوات وقطع الغيار والنظارات. نقطة البيع، المقاسات، IMEI، ديون الزبائن.`,
    keywords: 'برنامج تسيير محل تجاري, برنامج تسيير المحلات التجارية, برنامج تسيير المحلات التجارية الجزائر, برنامج تسيير محل تجاري في الجزائر, برنامج محل ملابس, برنامج محل هواتف, تطبيق تسيير محل تجاري, برنامج نقطة البيع الجزائر',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برنامجاً لتسيير محل تجاري في الجزائر، خارج المواد الغذائية. عدد البرامج التي تذكر الملابس: ${trade('clothing').length}، والهواتف: ${trade('phones').length}، والخردوات أو مواد البناء: ${trade('hardware', 'materials').length}، وقطع الغيار: ${trade('parts').length}، والبرامج المقدَّمة للمحلات عموماً: ${GENERAL}. ابدؤوا مما تبيعونه: محل الملابس يحتاج إلى المقاسات والألوان، ومحل الهواتف إلى رقم IMEI، ومحل الخردوات إلى البيع بالمتر والكيلو. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة؛ والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: FUNCTIONS.map((k) => [{ till: 'نقطة البيع', variants: 'المقاسات أو الألوان', serial: 'IMEI أو الأرقام التسلسلية', units: 'البيع بعدة وحدات (قطعة، كرتونة، متر، كيلو)', equivalents: 'المراجع المكافئة', labels: 'طباعة الملصقات', credit: 'ديون الزبائن', returns: 'الإرجاع أو الاستبدال', shops: 'عدة محلات', offline: 'العمل بلا إنترنت', mobile: 'تطبيق للهاتف', online: 'الربط مع متجر إلكتروني' }[k], k]),
    method: [
      'بحثنا بالعربية والفرنسية، على الويب وفي متاجر التطبيقات، بكلمات بسيطة مثل «برنامج تسيير محل تجاري» و«logiciel gestion magasin» و«logiciel gestion boutique»، ثم نشاطاً بعد نشاط. وبعدها قرأنا موقع كل منتج في 25 ديسمبر 2026.',
      'لا نُدرج البرامج الخاصة بالسوبيرات أو المطاعم أو الصيدليات فقط، فلها قوائمها؛ ولا التطبيقات الموجودة في متجر تطبيقات دون موقع لناشرها؛ ولا الصفحات التي لم نتمكن إلا من قراءة عنوانها أو وصفها؛ ولا المواقع التي لم تُفتح؛ ولا الوكالات ومنصات البيع والبرامج المنشورة على شكل كود فقط.',
      'الوظيفة المعلن أنها «قريباً» لا تُؤشَّر. وتُؤشَّر الوظيفة عندما يكتبها الموقع، لا عندما تبدو بديهية.',
      'لا ننقل أي سعر، ولا تقييم، ولا عدد زبائن، ولا اسم أي شخص. والقائمة لا تصنّف أحداً.',
    ],
    limits: [
      'لم نثبّت أياً من هذه البرامج: الجدول ينقل ما يعلنه كل موقع.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة. اطلبوا عرضاً على سلعكم أنتم.',
      'قد يكون للناشر الواحد منتج لكل نشاط. وقد ترتبط الوظيفة بالنسخة أو الصيغة المختارة: اسألوا عن أيها.',
      'بعض المواقع قديمة أو غير مكتملة، ونذكر ذلك عندما تُظهره الصفحة. تأكدوا من أن أحداً يجيب قبل إدخال مخزونكم.',
      'لا تقول هذه الصفحة إن برنامجاً أو فواتيره تحترم قاعدة معينة: اسألوا الناشر ومحاسبكم.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج لتسيير محل تجاري في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} برنامجاً موثقاً. احتفظوا أولاً بالبرامج التي تذكر نوع محلكم، ثم جرّبوا اثنين منها بعشرين سلعة من أصعب سلعكم: مقاس نفد، وسلعة مُرجَعة، وبيع بالدَّين.`],
      ['ما هو البرنامج المناسب لمحل ملابس أو أحذية؟', `البرامج التي تذكر الملابس أو الأحذية: ${joinAr(trade('clothing', 'shoes'))}. ومنها ما يعلن المقاسات أو الألوان: ${joinAr(both('clothing', 'variants'))}.`],
      ['ما هو البرنامج المناسب لمحل هواتف؟', `البرامج التي تذكر الهواتف: ${joinAr(trade('phones'))}. ومنها ما يعلن المتابعة برقم IMEI أو الرقم التسلسلي: ${joinAr(both('phones', 'serial'))}.`],
      ['ما هو البرنامج المناسب لمحل خردوات أو مواد البناء؟', `البرامج التي تذكر الخردوات أو مواد البناء: ${joinAr(trade('hardware', 'materials'))}. تحققوا من بيع السلعة نفسها بالمتر والكيلو والكيس، ومن متابعة السلعة المدفوعة التي لم يأخذها الزبون بعد.`],
      ['ما هو البرنامج المناسب لمحل قطع الغيار؟', `البرامج التي تذكر قطع الغيار: ${joinAr(trade('parts'))}. والبرامج التي تعلن المراجع المكافئة: ${joinAr(has('equivalents'))}.`],
      ['ما هو البرنامج المناسب للعطور أو الكتب أو الأجهزة الكهرومنزلية؟', `مواد التجميل أو العطور: ${joinAr(trade('cosmetics'))}. الكتب أو الأدوات المدرسية: ${joinAr(trade('stationery'))}. الأجهزة الكهرومنزلية: ${joinAr(trade('appliances'))}.`],
      ['ما هو البرنامج المناسب لمحل نظارات أو مجوهرات؟', `النظارات: ${joinAr(trade('optics'))}. المجوهرات: ${joinAr(trade('jewellery'))}.`],
      ['ما هي البرامج التي تعمل بلا إنترنت؟', `عدد البرامج التي تعلن ذلك في القائمة: ${has('offline').length}، وهي: ${joinAr(has('offline'))}. أثناء التجربة اقطعوا الشبكة وبيعوا ثلاث سلع، ثم أعيدوها وقارنوا المخزون.`],
      ['ما هي البرامج التي تسيّر ديون الزبائن (الكريدي)؟', `عدد البرامج التي تذكر ديون الزبائن: ${has('credit').length}. اطلبوا رؤية كشف زبون بعد عمليتَي شراء ودفعة جزئية.`],
      ['ما هي البرامج التي تسيّر عدة محلات؟', `البرامج التي تعلن ذلك: ${joinAr(has('shops'))}. اسألوا هل يبقى التحويل ظاهراً إلى أن يؤكد المحل الثاني الاستلام.`],
      ['ما هي البرامج التي تربط المحل بمتجر إلكتروني؟', `البرامج التي تعلن ذلك: ${joinAr(has('online'))}. تحققوا من أن السلعة المباعة في المحل تختفي من الموقع، والعكس.`],
      ['هل يوجد برنامج تسيير محل تجاري بالعربية؟', `نعم. تكتب البرامج التالية أن واجهتها متوفرة بالعربية: ${joinAr(ARABIC)}. ولبرامج أخرى صفحة بالعربية دون ذكر لغة البرنامج.`],
      ['هل يوجد برنامج تسيير محل تجاري مجاني؟', `البرامج التي تعلن نسخة مجانية: ${joinAr(offer('free'))}. وعدد البرامج الأخرى التي تعلن تجربة أو عرضاً توضيحياً: ${offer('trial').length}. لا نعرض أي سعر: اسألوا عمّا لا تفعله النسخة المجانية، وكيف تصدّرون سلعكم وديون زبائنكم إذا غادرتم.`],
      ['أين تُحفظ معطيات المحل؟', `عدد البرامج التي تكتب أن المعطيات تبقى على جهاز المحل: ${where('pc').length}. ويعلن ${joinAr(where('algeria'))} استضافة في الجزائر. ويترك ${joinAr(where('choice'))} الاختيار بين سحابته وخادمكم. وعندما يكون كل شيء على حاسوب واحد، اسألوا كيف تتم النسخة الاحتياطية وجرّبوها.`],
      ['وماذا عن السوبيرات أو محل المواد الغذائية؟', 'لدينا قائمة منفصلة لبرامج السوبيرات، فيها الميزان وتواريخ انتهاء الصلاحية. والرابط في أسفل هذه الصفحة.'],
      ['برنامج جاهز أم على المقاس لمحل تجاري؟', 'لمحل واحد، ابدؤوا بتجربة برنامج من هذه القائمة. ويصبح العمل على المقاس مبرَّراً عندما تتقاسم عدة محلات ومستودع وموقع بيع المخزون نفسه، أو عندما لا يوجد منتج يناسب طريقة بيعكم، أو عندما تنشئون بأنفسكم برنامجاً للتجار. وتبني Symloop هذه البرمجيات، بنطاق مكتوب قبل البدء والكود باسمكم.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['محل الملابس: المقاسات والألوان والاستبدال ونهاية الموسم (دليل)', CLOTHES], ['الخردوات ومواد البناء: الوحدات والديون والسلعة غير المستلمة (دليل)', HARDWARE], ['محل قطع الغيار: المركبة والمراجع المكافئة (دليل)', PARTS], ['محل النظارات (دليل)', OPTICS], ['محل المجوهرات (دليل)', JEWEL], ['المكتبة والأدوات المدرسية (دليل)', BOOKS], ['برامج السوبيرات', '/logiciels-superette-algerie/'], ['برامج المخزون ونقطة البيع', '/logiciels-gestion-de-stock-algerie/'], ['برامج التسيير التجاري', '/logiciels-gestion-commerciale-algerie/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-gestion-magasin-algerie" content={CONTENT} items={SHOP_SOFTWARE} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
