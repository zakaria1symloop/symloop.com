// Verified dataset: software to run a shop (other than food shops) offered in Algeria.
//
// Method: each fact below was read on the publisher's own website on the date in VERIFIED_ON; `url` is
// the main page read. Search results were leads only. What a page does not state is left out. Prices,
// ratings, customer numbers and compliance claims are never reported, and no person is named. No ranking.
// To correct or add an entry: contact@symloop.com.
//
// focus:    builder | several (two kinds of non-food shop or more) | clothing | hardware (hardware,
//           building materials, car parts) | phones | optics | general (shops or retail in general)
// trades:   kinds of shop named on the pages read (keys of TRADE_LABELS)
// services: till, barcode, labels (label printing), stock, variants (sizes or colours), serial (serial
//           numbers or IMEI), units (piece, box, metre, kilo), equivalents (equivalent references),
//           credit (customer debts), purchases (suppliers), returns (returns or exchanges), shops
//           (several shops), offline, mobile (phone application), online (link with an online shop)
// runs:     where it runs, only when stated: windows | mac | web | android | iphone
// data:     where the data is kept, only when stated: pc (on the shop's computer or device) |
//           algeria (hosted in Algeria) | choice (publisher's cloud or the customer's server)
// offer:    trial (a trial or demo is announced) | free (a free version is announced)
// dataInExtra: the `extra` sentence already says where the data is kept
// arabic:   the pages say the interface exists in Arabic
// extra:    one more fact read on the page
// Left out: superettes, restaurants and pharmacies only (they have their own lists); applications with a
// store listing but no website of their publisher; pages where only a title or a description could be
// read; sites that did not load; marketplaces, agencies, code published with no product.

export const VERIFIED_ON = '2026-12-25';

export const TRADE_LABELS = {
  fr: { clothing: 'vêtements', shoes: 'chaussures', phones: 'téléphones', computers: 'informatique', electronics: 'électronique', appliances: 'électroménager', furniture: 'meubles', hardware: 'quincaillerie', materials: 'matériaux de construction', parts: 'pièces auto', cosmetics: 'cosmétique ou parfumerie', stationery: 'librairie ou papeterie', toys: 'jouets ou cadeaux', jewellery: 'bijouterie', optics: 'optique', vape: 'vape' },
  en: { clothing: 'clothing', shoes: 'shoes', phones: 'phones', computers: 'computers', electronics: 'electronics', appliances: 'home appliances', furniture: 'furniture', hardware: 'hardware', materials: 'building materials', parts: 'car parts', cosmetics: 'cosmetics or perfume', stationery: 'books or stationery', toys: 'toys or gifts', jewellery: 'jewellery', optics: 'optics', vape: 'vape' },
  ar: { clothing: 'الملابس', shoes: 'الأحذية', phones: 'الهواتف', computers: 'الإعلام الآلي', electronics: 'الإلكترونيات', appliances: 'الأجهزة الكهرومنزلية', furniture: 'الأثاث', hardware: 'الخردوات', materials: 'مواد البناء', parts: 'قطع الغيار', cosmetics: 'مواد التجميل أو العطور', stationery: 'الكتب أو الأدوات المدرسية', toys: 'الألعاب أو الهدايا', jewellery: 'المجوهرات', optics: 'النظارات', vape: 'السجائر الإلكترونية' },
};
const RUNS = { windows: 'Windows', mac: 'Mac', web: { fr: 'navigateur web', en: 'web browser', ar: 'متصفح الويب' }, android: 'Android', iphone: 'iPhone' };
const T = {
  fr: { names: 'Commerces cités : ', general: 'Présenté pour les magasins ou le commerce de détail en général', runs: 'Fonctionne sur : ', sep: ', ', trial: 'Essai ou démonstration annoncé.', free: 'Version gratuite annoncée.', data: { pc: 'Données gardées sur l’appareil du magasin.', algeria: 'Données hébergées en Algérie.', choice: 'Données dans le cloud de l’éditeur ou sur votre serveur.' } },
  en: { names: 'Shops named: ', general: 'Presented for shops or retail in general', runs: 'Runs on: ', sep: ', ', trial: 'A trial or demo is announced.', free: 'A free version is announced.', data: { pc: 'Data kept on the shop’s own device.', algeria: 'Data hosted in Algeria.', choice: 'Data in the publisher’s cloud or on your server.' } },
  ar: { names: 'المحلات المذكورة: ', general: 'مقدَّم للمحلات أو تجارة التجزئة عموماً', runs: 'يعمل على: ', sep: '، ', trial: 'تُعلن تجربة أو عرض توضيحي.', free: 'تُعلن نسخة مجانية.', data: { pc: 'المعطيات محفوظة على جهاز المحل.', algeria: 'المعطيات مستضافة في الجزائر.', choice: 'المعطيات في سحابة الناشر أو على خادمكم.' } },
};
// The note of each row is assembled from the fields above, so that the three languages say the same thing.
const noteOf = (x, L) => {
  const t = T[L];
  const parts = [];
  const trades = (x.trades || []).map((k) => TRADE_LABELS[L][k]);
  if (x.focus === 'general') parts.push(`${t.general}${trades.length ? ` (${trades.join(t.sep)})` : ''}.`);
  else parts.push(`${t.names}${trades.join(t.sep)}.`);
  if (x.extra) parts.push(x.extra[L]);
  if (x.runs) parts.push(`${t.runs}${x.runs.map((k) => (typeof RUNS[k] === 'string' ? RUNS[k] : RUNS[k][L])).join(t.sep)}.`);
  if (x.data && !x.dataInExtra) parts.push(t.data[x.data]);
  if (x.offer) parts.push(t[x.offer]);
  return parts.join(' ');
};

const ROWS = [
  { name: 'AITEE Business', by: 'AITEE Solutions', url: 'https://aitee.host/logiciel-de-caisse/', city: 'ain-defla', focus: 'general', services: ['till', 'barcode', 'stock', 'credit', 'purchases', 'offline'], runs: ['windows'], data: 'pc' },
  { name: 'AlgoStock', by: 'AlgoSynapse', url: 'https://algosynapse.com/algostock/', city: 'setif', focus: 'several', trades: ['clothing', 'phones'], services: ['till', 'barcode', 'stock', 'variants', 'credit', 'purchases', 'offline', 'mobile'], runs: ['windows'], data: 'pc', arabic: true,
    extra: { fr: 'L’application du téléphone se synchronise avec l’ordinateur par le Wi-Fi du magasin.', en: 'The phone application synchronises with the computer over the shop’s Wi-Fi.', ar: 'يتزامن تطبيق الهاتف مع الحاسوب عبر Wi-Fi المحل.' } },
  { name: 'Almawarid', url: 'https://almawarid.app/ar/secteurs/commerce/', city: 'oran', focus: 'several', trades: ['clothing', 'shoes', 'materials', 'hardware', 'parts', 'stationery', 'appliances', 'cosmetics'], services: ['till', 'barcode', 'stock', 'variants', 'equivalents', 'credit', 'purchases', 'mobile'], runs: ['web', 'android', 'windows'], data: 'algeria', offer: 'free',
    extra: { fr: 'Une page par métier, dont une pour les vêtements et une pour la quincaillerie.', en: 'One page per trade, including one for clothing and one for hardware.', ar: 'صفحة لكل نشاط، منها صفحة للملابس وأخرى للخردوات.' } },
  { name: 'Alpha POS', by: 'Alphasoftway', url: 'https://alphasoftway.com/fr/pos', focus: 'general', services: ['till', 'barcode', 'labels', 'stock', 'variants', 'units', 'credit', 'purchases', 'returns', 'shops'], offer: 'trial' },
  { name: 'ARCHICILE', url: 'https://archicile.com/', focus: 'phones', trades: ['phones'], services: ['till', 'barcode', 'labels', 'stock', 'serial', 'credit', 'purchases', 'offline', 'mobile'], runs: ['windows', 'android', 'iphone'], data: 'pc', offer: 'trial', arabic: true,
    extra: { fr: 'Le vendeur peut vendre et recevoir un appareil à réparer depuis son téléphone.', en: 'The seller can sell and take in a device for repair from their phone.', ar: 'يمكن للبائع أن يبيع ويستلم جهازاً للتصليح من هاتفه.' } },
  { name: 'Cherrata-POS', url: 'https://cherrata.com/logiciel/cherrata-pos', city: 'mostaganem', focus: 'several', trades: ['clothing', 'shoes', 'cosmetics', 'stationery', 'computers'], services: ['till', 'barcode', 'labels', 'stock', 'variants', 'credit'], offer: 'trial',
    extra: { fr: 'Un module taille et pointure s’active si nécessaire.', en: 'A clothing-size and shoe-size module is switched on if needed.', ar: 'وحدة للمقاس ورقم الحذاء تُفعَّل عند الحاجة.' } },
  { name: 'CRESCENDO POS', by: 'Crescendo Software', url: 'https://www.crescendo-software.com/produits/', focus: 'clothing', trades: ['clothing', 'vape'], services: ['till', 'barcode', 'stock', 'variants', 'units', 'credit', 'purchases', 'shops'], offer: 'trial',
    extra: { fr: 'Les tailles et couleurs sont dans la formule prévue pour le prêt-à-porter ; « tout autre commerce de détail » est cité aussi.', en: 'Sizes and colours are in the package made for clothing shops; “any other retail trade” is named too.', ar: 'المقاسات والألوان ضمن الصيغة المخصصة للملابس الجاهزة؛ وتُذكر أيضاً «أي تجارة تجزئة أخرى».' } },
  { name: 'DELTA', by: 'MEGATHEQUE', url: 'https://megatheque.net/logiciel-point-de-vente-algerie/', city: 'tizi-ouzou', focus: 'general', services: ['till', 'barcode', 'stock'] },
  { name: 'Dido Gestion Commerciale', by: 'Sindan Solutions', url: 'https://sindansolutions.com/secteurs/negoce-materiaux-construction/', focus: 'hardware', trades: ['materials', 'hardware'], services: ['till', 'stock', 'credit', 'purchases', 'returns'], runs: ['windows'],
    extra: { fr: 'Bons de livraison, lots et transferts entre emplacements.', en: 'Delivery notes, batches and transfers between locations.', ar: 'وصولات التسليم والدفعات والتحويل بين المواقع.' } },
  { name: 'DZBuild POS', by: 'DZBuild', url: 'https://dzbuild.com/fr/pos', focus: 'general', trades: ['jewellery'], services: ['till', 'barcode', 'stock', 'serial', 'credit', 'purchases', 'returns', 'offline', 'online'], runs: ['windows'], data: 'pc', offer: 'free', arabic: true,
    extra: { fr: 'La réparation de téléphones est citée aussi.', en: 'Phone repair is named too.', ar: 'ويُذكر تصليح الهواتف أيضاً.' } },
  { name: 'Elmoumtez Point de vente', by: 'Elmoumtez Informatique', url: 'https://www.elmoumtez.com/', city: 'annaba', focus: 'several', trades: ['clothing', 'cosmetics', 'parts', 'stationery'], services: ['till', 'barcode'] },
  { name: 'Factor Facile', by: 'Devion', url: 'https://devion.cloud/factorfacile', city: 'msila', focus: 'general', services: ['till', 'stock', 'credit', 'purchases', 'returns', 'offline', 'mobile'], runs: ['windows', 'android'], data: 'pc' },
  { name: 'FactSpeed', by: 'Infinity Pubkom', url: 'https://factspeed.com/secteurs/quincaillerie', city: 'oran', focus: 'hardware', trades: ['hardware'], services: ['till', 'barcode', 'stock', 'credit', 'purchases', 'offline'], runs: ['windows', 'mac'], data: 'pc', offer: 'trial',
    extra: { fr: 'Un plafond de crédit se règle dans la fiche de chaque client.', en: 'A credit ceiling is set in each customer’s record.', ar: 'يُضبط سقف الدين في بطاقة كل زبون.' } },
  { name: 'Fonitec', url: 'https://www.fonitec.com/', focus: 'phones', trades: ['phones'], services: ['till', 'barcode', 'stock', 'serial', 'purchases'], offer: 'trial',
    extra: { fr: 'Les téléphones se suivent par IMEI, les accessoires par code-barres.', en: 'Phones are followed by IMEI, accessories by barcode.', ar: 'تُتابَع الهواتف برقم IMEI والإكسسوارات بالباركود.' } },
  { name: 'G-System', url: 'https://gsysteme.com/', city: 'tipaza', focus: 'several', trades: ['clothing', 'shoes', 'cosmetics', 'appliances'], services: ['till', 'barcode', 'labels', 'stock', 'variants', 'serial', 'credit', 'purchases', 'offline'], runs: ['windows'], offer: 'trial',
    extra: { fr: 'Un produit par métier : G-Boutique, G-Cosmetic, G-Home.', en: 'One product per trade: G-Boutique, G-Cosmetic, G-Home.', ar: 'منتج لكل نشاط: G-Boutique وG-Cosmetic وG-Home.' } },
  { name: 'GestiumPRO', by: 'CIRTASOFT', url: 'https://www.cirtasoft.com/secteurs/commerce-detail/', focus: 'several', trades: ['clothing', 'stationery', 'materials', 'hardware'], services: ['till', 'barcode', 'labels', 'stock', 'variants', 'serial', 'units', 'credit', 'purchases', 'shops', 'online'],
    extra: { fr: 'Synchronisation annoncée avec une boutique WooCommerce.', en: 'Synchronisation with a WooCommerce shop is announced.', ar: 'تُعلن المزامنة مع متجر WooCommerce.' } },
  { name: 'GsmSolution Pro', by: 'GHRSOFT', url: 'https://ghrsoft.com/gsmsolution/', focus: 'phones', trades: ['phones'], services: ['till', 'barcode', 'stock', 'serial', 'returns', 'offline'], runs: ['windows'], data: 'pc', offer: 'trial', arabic: true,
    extra: { fr: 'Un retour se fait par IMEI : remise en stock ou en défectueux.', en: 'A return is made by IMEI: back to stock or to faulty items.', ar: 'يتم الإرجاع برقم IMEI: إلى المخزون أو إلى الأجهزة المعيبة.' } },
  { name: 'Infinity POS', by: 'Infinity Software Solutions', url: 'https://infinitydz.online/fr/logiciel-caisse-vetement', city: 'batna', focus: 'several', trades: ['clothing', 'shoes', 'phones', 'appliances', 'hardware', 'materials', 'parts', 'cosmetics', 'stationery'], services: ['till', 'barcode', 'labels', 'stock', 'variants', 'serial', 'units', 'equivalents', 'credit', 'purchases', 'returns', 'shops', 'offline', 'mobile'], runs: ['windows'], data: 'pc',
    extra: { fr: 'Grille des tailles et pointures, et lecture des deux IMEI d’un téléphone double SIM.', en: 'Grid of clothing and shoe sizes, and scanning of both IMEI numbers of a dual-SIM phone.', ar: 'جدول المقاسات وأرقام الأحذية، وقراءة رقمَي IMEI لهاتف بشريحتين.' } },
  { name: 'INNOVA POS', by: 'INNOVA SOFT', url: 'https://www.innova-dz.com/Solutions-point-de-vente.html', city: 'alger', focus: 'several', trades: ['clothing', 'shoes', 'hardware', 'cosmetics', 'toys'], services: ['till', 'barcode', 'labels', 'stock', 'variants'],
    extra: { fr: 'Une version « Fashion » pour les tailles et couleurs. Le bas de la page porte la date de 2018.', en: 'A “Fashion” version for sizes and colours. The foot of the page is dated 2018.', ar: 'نسخة «Fashion» للمقاسات والألوان. ويحمل أسفل الصفحة تاريخ 2018.' } },
  { name: 'ITRI', by: 'GENERAL IT', url: 'https://www.general-it.dz/logiciel-de-gestion-de-magasin-de-vetement/', city: 'alger', focus: 'several', trades: ['clothing', 'shoes', 'hardware', 'parts', 'jewellery'], services: ['stock', 'purchases'],
    extra: { fr: 'Un produit par métier : ITRI Vêtement, Quincaillerie, Pièces détachées, Bijoux.', en: 'One product per trade: ITRI Vêtement (clothing), Quincaillerie (hardware), Pièces détachées (parts), Bijoux (jewellery).', ar: 'منتج لكل نشاط: ITRI للملابس وللخردوات ولقطع الغيار وللمجوهرات.' } },
  { name: 'IZI Shop POS', by: 'IZI Soft', url: 'https://www.izi-soft.com/fr/pos', city: 'alger', focus: 'general', services: ['till', 'barcode', 'stock', 'credit', 'purchases', 'returns', 'shops', 'offline', 'mobile'], runs: ['windows'], data: 'pc', offer: 'trial', arabic: true },
  { name: 'Kassa DZ POS', by: 'LilouSoft', url: 'https://lilousoft.com/kassa-dz-pos', focus: 'several', trades: ['phones', 'clothing'], services: ['till', 'barcode', 'stock', 'serial', 'units', 'credit', 'purchases', 'returns', 'shops', 'offline', 'mobile', 'online'], runs: ['windows', 'mac', 'android', 'iphone'], data: 'pc', offer: 'trial',
    extra: { fr: 'Rachat d’un téléphone avec attestation, et dette de chaque client avec son ancienneté.', en: 'Buying back a phone with a signed statement, and each customer’s debt with its age.', ar: 'شراء هاتف مستعمل مع تصريح، ودَين كل زبون مع مدته.' } },
  { name: 'KIOPOS', by: 'KIO', url: 'https://kio.dz/kiopos', city: 'mostaganem', focus: 'general', services: ['till', 'barcode', 'stock', 'returns', 'shops', 'offline', 'online'], arabic: true,
    extra: { fr: 'Transforme un téléphone ou un ordinateur en caisse.', en: 'Turns a phone or a computer into a till.', ar: 'يحوّل الهاتف أو الحاسوب إلى نقطة بيع.' } },
  { name: 'LogiTools DZ', url: 'https://www.logitools-dz.com/', focus: 'general', trades: ['cosmetics'], services: ['till', 'barcode', 'stock', 'credit', 'purchases', 'offline'], runs: ['web'], offer: 'trial',
    extra: { fr: 'La facture du fournisseur se photographie pour entrer dans le stock.', en: 'The supplier’s invoice is photographed to enter the stock.', ar: 'تُصوَّر فاتورة المورّد لإدخالها في المخزون.' } },
  { name: 'MekaStore', url: 'https://www.mekastore.com/', focus: 'several', trades: ['clothing', 'shoes', 'phones', 'parts', 'cosmetics'], services: ['till', 'barcode', 'stock', 'credit', 'purchases', 'shops', 'offline', 'mobile', 'online'], data: 'pc', dataInExtra: true, offer: 'free', arabic: true,
    extra: { fr: 'Ses éditions locales gardent les données sur l’appareil du magasin.', en: 'Its local editions keep the data on the shop’s own device.', ar: 'إصداراته المحلية تحفظ المعطيات على جهاز المحل.' } },
  { name: 'MnsPOS', url: 'https://posmns.com/', focus: 'several', trades: ['clothing', 'electronics', 'materials'], services: ['till', 'barcode', 'stock', 'offline', 'mobile'], runs: ['android', 'windows'], data: 'pc', offer: 'free', arabic: true,
    extra: { fr: 'Proposé en Algérie, au Maroc et en Tunisie.', en: 'Offered in Algeria, Morocco and Tunisia.', ar: 'معروض في الجزائر والمغرب وتونس.' } },
  { name: 'MOUSSIR26', url: 'https://moussir.com/', focus: 'general', services: ['till', 'barcode', 'stock', 'credit', 'purchases', 'offline', 'mobile'], runs: ['windows', 'android'], data: 'pc', offer: 'trial', arabic: true },
  { name: 'Opticium', by: 'CIRTASOFT', url: 'https://www.cirtasoft.com/secteurs/opticien/', focus: 'optics', trades: ['optics'], services: ['till', 'stock'],
    extra: { fr: 'Montures, verres et ordonnances.', en: 'Frames, lenses and prescriptions.', ar: 'الإطارات والعدسات والوصفات.' } },
  { name: 'OptiOne', url: 'https://optione-dz.com/', focus: 'optics', trades: ['optics'], services: ['till', 'barcode', 'labels', 'stock', 'purchases', 'mobile'], runs: ['windows', 'mac'], data: 'pc', arabic: true },
  { name: 'OptiTech Pro', by: 'OptiTech', url: 'https://www.optitechpro.com/', city: 'constantine', focus: 'optics', trades: ['optics'], services: ['till', 'stock', 'purchases'], data: 'pc', offer: 'trial',
    extra: { fr: 'Ordonnances et atelier. Proposé aussi au Maroc et en Tunisie.', en: 'Prescriptions and workshop. Also offered in Morocco and Tunisia.', ar: 'الوصفات والورشة. ومعروض أيضاً في المغرب وتونس.' } },
  { name: 'PME PRO', by: 'VAST SOFT', url: 'https://pmepro.vastsoftdz.com/', city: 'alger', focus: 'several', trades: ['parts', 'hardware', 'materials', 'phones', 'computers'], services: ['till', 'stock', 'serial', 'credit', 'purchases', 'returns', 'offline', 'mobile'], offer: 'trial',
    extra: { fr: 'L’application pour téléphone est celle de la distribution.', en: 'The phone application is the one for distribution.', ar: 'تطبيق الهاتف مخصص للتوزيع.' } },
  { name: 'POS Nova', by: 'CodesNova', url: 'https://pos.codesnova.com/fr', city: 'tizi-ouzou', focus: 'general', services: ['till', 'barcode', 'labels', 'stock', 'credit', 'shops', 'offline', 'online'], runs: ['windows'], data: 'pc', offer: 'trial', arabic: true,
    extra: { fr: 'Des modules par métier (pièces, quincaillerie, vêtements) sont annoncés « bientôt ».', en: 'Modules by trade (parts, hardware, clothing) are announced as coming soon.', ar: 'وحدات حسب النشاط (قطع الغيار، الخردوات، الملابس) معلنة «قريباً».' } },
  { name: 'ProPOS', by: 'Dif Softs', url: 'https://www.difsofts.com/logiciel-gestion-de-stock-gestion-commerciale-algerie/', focus: 'several', trades: ['computers', 'appliances', 'phones', 'clothing', 'cosmetics'], services: ['till', 'barcode', 'stock', 'purchases'],
    extra: { fr: 'Un seul dépôt. Le bas de la page porte la date de 2022.', en: 'One stockroom only. The foot of the page is dated 2022.', ar: 'مستودع واحد. ويحمل أسفل الصفحة تاريخ 2022.' } },
  { name: 'Protid Retail', by: 'Protid Systems', url: 'https://www.protid.com/logiciels-algerie/pro-erp-en-algerie/erp-chaines-magasins/', focus: 'general', services: ['till', 'stock', 'purchases', 'shops'],
    extra: { fr: 'Fait pour les chaînes de magasins : caisses centralisées et transferts entre magasins.', en: 'Made for chains of shops: tills managed centrally and transfers between shops.', ar: 'مخصص لسلاسل المحلات: صناديق تُدار مركزياً وتحويلات بين المحلات.' } },
  { name: 'Quincalia', url: 'https://www.redadev.com/produit/quincalia', city: 'constantine', focus: 'hardware', trades: ['hardware'], services: ['till', 'barcode', 'stock', 'units', 'credit', 'purchases', 'offline'], runs: ['windows'], offer: 'trial', arabic: true,
    extra: { fr: 'Vente à la pièce, au mètre, au kilo, au sac, à la boîte ou au rouleau.', en: 'Sale by the piece, metre, kilo, bag, box or roll.', ar: 'البيع بالقطعة أو المتر أو الكيلو أو الكيس أو العلبة أو اللفة.' } },
  { name: 'R9 Pro', by: 'GHRSOFT', url: 'https://ghrsoft.com/r9-pro/', focus: 'hardware', trades: ['hardware', 'parts'], services: ['till', 'barcode', 'labels', 'stock', 'serial', 'units', 'credit', 'purchases', 'returns', 'offline'], runs: ['windows'], data: 'pc', offer: 'trial',
    extra: { fr: 'Vente au kilo, au mètre ou au litre, par quantité ou par montant.', en: 'Sale by the kilo, metre or litre, by quantity or by amount.', ar: 'البيع بالكيلو أو المتر أو اللتر، حسب الكمية أو حسب المبلغ.' } },
  { name: 'Repair PRO', by: 'CodesNova', url: 'https://repair-pro.tech/', city: 'tizi-ouzou', focus: 'phones', trades: ['phones'], services: ['till', 'barcode', 'labels', 'stock', 'purchases', 'offline', 'online'], data: 'pc', offer: 'free', arabic: true,
    extra: { fr: 'Fait d’abord pour l’atelier de réparation, avec la vente d’accessoires au comptoir.', en: 'Made first for the repair workshop, with accessories sold at the counter.', ar: 'مخصص أولاً لورشة التصليح، مع بيع الإكسسوارات في المحل.' } },
  { name: 'SAHILEHA PRO', by: 'SAHILEHA TECH', url: 'https://www.logicielpro-sahileha.com/', focus: 'several', trades: ['clothing', 'phones', 'appliances', 'cosmetics', 'stationery'], services: ['till', 'barcode', 'labels', 'stock', 'variants', 'serial', 'units', 'credit', 'purchases', 'returns', 'shops', 'offline', 'mobile'], runs: ['windows', 'android'], data: 'pc', offer: 'trial', arabic: true,
    extra: { fr: 'Un mode par métier, dont un pour l’électroménager.', en: 'One mode per trade, including one for home appliances.', ar: 'وضع لكل نشاط، منها وضع للأجهزة الكهرومنزلية.' } },
  { name: 'Sahilly POS', url: 'https://sahilly-pos.com/solutions/clothing', focus: 'several', trades: ['clothing', 'shoes', 'phones', 'cosmetics'], services: ['till', 'barcode', 'labels', 'stock', 'variants', 'serial', 'units', 'credit', 'purchases', 'returns', 'offline', 'mobile'], runs: ['windows'], data: 'pc', offer: 'trial',
    extra: { fr: 'Couleurs et tailles réunies sous un même produit ; chaque appareil suivi par son numéro de série.', en: 'Colours and sizes kept under one product; each device followed by its serial number.', ar: 'الألوان والمقاسات تحت منتج واحد، وكل جهاز يُتابَع برقمه التسلسلي.' } },
  { name: 'SmartCaisse', url: 'https://smartcaisse-dz.github.io/', focus: 'several', trades: ['clothing', 'stationery', 'appliances', 'furniture'], services: ['till', 'barcode', 'labels', 'stock', 'serial', 'units', 'credit', 'purchases', 'returns', 'offline', 'mobile'], runs: ['windows'], data: 'pc', offer: 'trial',
    extra: { fr: 'La vente par versements est citée pour l’électroménager et les meubles.', en: 'Sale by instalments is named for appliances and furniture.', ar: 'يُذكر البيع بالتقسيط للأجهزة الكهرومنزلية والأثاث.' } },
  { name: 'SmartTajer', by: 'ALGC', url: 'https://algc.us/smarttajer', focus: 'several', trades: ['clothing', 'shoes', 'parts', 'phones', 'hardware', 'cosmetics', 'toys', 'stationery'], services: ['stock', 'purchases', 'mobile'],
    extra: { fr: 'Une application d’ordinateur et une de téléphone ; les fonctions sont décrites brièvement.', en: 'One computer application and one phone application; the functions are described briefly.', ar: 'تطبيق للحاسوب وآخر للهاتف؛ والوظائف موصوفة باختصار.' } },
  { name: 'SouqDzayer', url: 'https://souqdzayer.com/fr/metiers', focus: 'several', trades: ['clothing', 'phones', 'stationery'], services: ['till', 'barcode', 'stock', 'variants', 'serial', 'returns', 'online'],
    extra: { fr: 'La caisse dépend de la formule choisie. Le bas du site porte encore la mention « Aperçu local ».', en: 'The till depends on the plan chosen. The foot of the site still reads “Aperçu local” (local preview).', ar: 'نقطة البيع مرتبطة بالصيغة المختارة. وما زال أسفل الموقع يحمل عبارة «Aperçu local» (معاينة محلية).' } },
  { name: 'SYNCLOUDPOS', by: 'AITEE Solutions', url: 'https://aitee.host/syncloudpos/', city: 'ain-defla', focus: 'several', trades: ['clothing', 'phones', 'electronics', 'hardware', 'parts'], services: ['till', 'barcode', 'labels', 'stock', 'units', 'credit', 'purchases', 'returns', 'shops', 'offline', 'mobile'], runs: ['web', 'android'], data: 'choice', arabic: true,
    extra: { fr: 'Le travail sans Internet vaut pour la version locale.', en: 'Work without the internet applies to the local version.', ar: 'العمل بلا إنترنت يخص النسخة المحلية.' } },
  { name: 'ThikaPOS', url: 'https://proshop-pos-dz.github.io/', focus: 'general', services: ['till', 'barcode', 'labels', 'stock', 'units', 'credit', 'offline', 'mobile'], runs: ['windows', 'android'], data: 'pc', offer: 'trial', arabic: true },
  { name: 'VENDEZ', by: 'eService Technology', url: 'https://www.eservice-dz.com/vendez.html', focus: 'clothing', trades: ['clothing', 'shoes'], services: ['till', 'barcode', 'labels', 'stock', 'variants', 'credit', 'purchases', 'returns', 'shops', 'offline', 'online'], data: 'pc', offer: 'trial', arabic: true,
    extra: { fr: 'Les supérettes sont citées aussi. Plusieurs magasins dans une formule supérieure.', en: 'Superettes are named too. Several shops in a higher plan.', ar: 'وتُذكر السوبيرات أيضاً. وعدة محلات في صيغة أعلى.' } },
  { name: 'VP STOCK', by: 'VP DEVELOPER', url: 'https://vpdeveloper.dz/vp_stock/', city: 'el-oued', focus: 'general', services: ['till', 'stock', 'purchases', 'mobile'], runs: ['windows', 'android'] },
  { name: 'Vyvex', url: 'https://www.vyvex.app/', city: 'alger', focus: 'several', trades: ['appliances', 'phones', 'furniture'], services: ['stock', 'serial', 'credit', 'purchases', 'shops'], runs: ['web'],
    extra: { fr: 'Fait autour de la vente par versements : l’échéancier se génère et se signe.', en: 'Built around sale by instalments: the schedule is generated and signed.', ar: 'مبني حول البيع بالتقسيط: يُنشأ جدول الأقساط ويُوقَّع.' } },
  { name: 'Zedkira Inventory', url: 'https://inventory.zedkira.com/', focus: 'general', trades: ['computers'], services: ['till', 'barcode', 'labels', 'stock', 'serial', 'units', 'credit', 'purchases', 'offline', 'mobile'], data: 'pc', offer: 'trial' },
];

export const SHOP_SOFTWARE = [
  { name: 'Symloop', url: 'https://symloop.com/services/', city: 'alger', focus: 'builder', self: true, services: ['custom'],
    note: { fr: 'Ne vend pas de caisse prête à l’emploi : construit des logiciels, des applications iOS et Android et des plateformes web sur mesure, avec un périmètre écrit avant de commencer, une démonstration toutes les deux semaines et le code au nom du client, avec des équipes à Alger et à Sétif.', en: 'It sells no ready-made till: it builds custom software, iOS and Android apps and web platforms, with a written scope before starting, a demo every two weeks and the code in the client’s name, with teams in Algiers and Sétif.', ar: 'لا تبيع برنامج صندوق جاهزاً: تبني برمجيات وتطبيقات iOS وAndroid ومنصات ويب على المقاس، بنطاق مكتوب قبل البدء وعرض كل أسبوعين والكود باسم الزبون، بفرق في الجزائر العاصمة وسطيف.' } },
  ...ROWS.map((x) => ({ ...x, note: { fr: noteOf(x, 'fr'), en: noteOf(x, 'en'), ar: noteOf(x, 'ar') } })),
];
