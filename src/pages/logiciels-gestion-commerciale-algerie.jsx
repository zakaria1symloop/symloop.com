// /logiciels-gestion-commerciale-algerie/ — source page: verified list of commercial management
// software available in Algeria (FR / EN / AR). Data: src/data/sources/algeria-commercial-management-software.js.
// Every count covers only the products checked against the criteria; Symloop is listed in addition
// and not counted. No prices, no statement of any tax or invoicing rule.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { COMMERCIAL_MANAGEMENT, TOP_COMMERCIAL_MANAGEMENT, VERIFIED_ON } from '../data/sources/algeria-commercial-management-software';

const POST = '/blog/logiciel-gestion-commerciale-algerie-2027-devis-commande-bon-de-livraison-facture-stock-reglements-erp-ou-pas-sans-ressaisie/';
const ITEMS = COMMERCIAL_MANAGEMENT.filter((x) => x.self || TOP_COMMERCIAL_MANAGEMENT.includes(x.name));
const CHECKED = COMMERCIAL_MANAGEMENT.filter((x) => !x.self).sort((a, b) => a.name.localeCompare(b.name));
const TOTAL = CHECKED.length;
const SHOWN = ITEMS.filter((x) => !x.self).length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const on = (...keys) => names(CHECKED.filter((x) => (x.platforms || []).some((p) => keys.includes(p))));
const ALL = names(CHECKED);
const EXTRA = names(CHECKED.filter((x) => !TOP_COMMERCIAL_MANAGEMENT.includes(x.name)));
const TRIAL = has('trial');
const OFFLINE = has('offline');
const MOBILE = has('mobile');
const CREDIT = has('credit_notes');
const TAX = has('tax_mentioned');
const IDS = has('ids_mentioned');
const WINDOWS = on('windows');
const ONLINE = on('web', 'cloud');
const ANDROID = on('android');
const IOS = on('ios');

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', management: 'Logiciels de gestion commerciale', erp: 'Module de gestion commerciale d’un ERP' },
  en: { builder: 'Custom-built', management: 'Commercial management software', erp: 'Commercial management module of an ERP' },
  ar: { builder: 'على المقاس', management: 'برامج التسيير التجاري', erp: 'وحدة تسيير تجاري ضمن ERP' },
};
const FEATURE_LABELS = {
  fr: { custom: 'du devis à la facture sans ressaisie, relié au stock', quotes: 'devis ou pro forma', orders: 'commandes', delivery_notes: 'bons de livraison', invoices: 'factures', credit_notes: 'avoirs', payments: 'règlements ou créances clients', stock: 'stock', purchases: 'achats', multi_company: 'plusieurs dossiers', pdf: 'PDF et impression', mobile: 'sur téléphone', reports: 'statistiques', offline: 'sans connexion', trial: 'gratuit, à l’essai ou en démo', ids_mentioned: 'NIF, NIS, RC, AI mentionnés', tax_mentioned: 'TVA ou timbre mentionnés' },
  en: { custom: 'quote to invoice without re-typing, connected to stock', quotes: 'quotes or pro formas', orders: 'orders', delivery_notes: 'delivery notes', invoices: 'invoices', credit_notes: 'credit notes', payments: 'customer payments or receivables', stock: 'stock', purchases: 'purchasing', multi_company: 'several files', pdf: 'PDF and printing', mobile: 'on the phone', reports: 'statistics', offline: 'offline', trial: 'free, on trial or demo', ids_mentioned: 'NIF, NIS, RC, AI mentioned', tax_mentioned: 'VAT or stamp duty mentioned' },
  ar: { custom: 'من عرض السعر إلى الفاتورة دون إعادة إدخال، مربوط بالمخزون', quotes: 'عروض الأسعار', orders: 'الطلبيات', delivery_notes: 'وصولات التسليم', invoices: 'الفواتير', credit_notes: 'الفواتير التصحيحية', payments: 'تسديدات الزبائن أو ديونهم', stock: 'المخزون', purchases: 'المشتريات', multi_company: 'عدة ملفات', pdf: 'PDF والطباعة', mobile: 'على الهاتف', reports: 'الإحصائيات', offline: 'دون اتصال', trial: 'مجاني أو تجريبي', ids_mentioned: 'NIF و NIS و RC و AI مذكورة', tax_mentioned: 'الرسم أو الطابع مذكوران' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} logiciels qui remplissent trois conditions le 22 décembre 2026 : le site du logiciel ou de son éditeur s’ouvre ; une de ses pages décrit la gestion commerciale, au moins le devis ou la commande, le bon de livraison, la facture, et le règlement des clients ou le stock ; le site indique un lien avec l’Algérie (adresse en Algérie, montants en dinars ou conception pour l’Algérie). Le tableau en montre ${SHOWN}, ceux dont la page se présente d’abord comme un logiciel ou un module de gestion commerciale ; ${join(EXTRA, 'et')}, présentés d’abord comme des logiciels de caisse ou de magasin, sont cités dans les questions. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} products that meet three conditions on 22 December 2026: the site of the product or its publisher loads; one of its pages describes commercial management, at least the quote or order, the delivery note, the invoice, and customer payments or stock; the site states a link to Algeria (an address in Algeria, amounts in dinars or design for Algeria). The table shows ${SHOWN}, those whose page presents them first as commercial management software or a commercial management module; ${join(EXTRA, 'and')}, presented first as till or shop software, are named in the questions. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} برنامجاً تستوفي ثلاثة شروط في 22 ديسمبر 2026: موقع البرنامج أو ناشره يُفتح؛ وإحدى صفحاته تصف التسيير التجاري، على الأقل عرض السعر أو الطلبية، وصل التسليم، الفاتورة، وتسديدات الزبائن أو المخزون؛ والموقع يذكر صلة بالجزائر (عنوان في الجزائر، مبالغ بالدينار أو تصميم للجزائر). يعرض الجدول ${SHOWN} منها، وهي التي تقدّم صفحتها نفسها أولاً كبرنامج أو وحدة تسيير تجاري؛ أما ${joinAr(EXTRA)}، المقدَّمة أولاً كبرامج صندوق أو محلات، فمذكورة في الأسئلة. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Meilleurs logiciels de gestion commerciale en Algérie 2027 : liste vérifiée de ${TOTAL} solutions`,
    seoTitle: `Logiciel de gestion commerciale en Algérie 2027 : ${TOTAL} solutions vérifiées (gratuit, Windows, en ligne)`,
    seoDescription: `Logiciels de gestion commerciale en Algérie en 2027 : ${TOTAL} solutions vérifiées avec les documents (devis, commandes, bons de livraison, factures, avoirs), les règlements, le stock, l’accès (Windows, en ligne, Android) et la version gratuite ou l’essai annoncés. Vérifié le 22 décembre 2026.`,
    keywords: 'logiciel gestion commerciale algérie, meilleur logiciel gestion commerciale algérie, logiciel de gestion commerciale algérie, logiciel gestion commerciale algérie gratuit, logiciel commercial algérie, logiciel devis bon de livraison facture algérie, برنامج التسيير التجاري الجزائر',
    colCompany: 'Logiciel', colDoes: 'Documents, stock et accès', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels de gestion commerciale disponibles en Algérie : ${join(ALL, 'et')}. Chacun a un site qui s’ouvre, une page qui décrit le devis ou la commande, le bon de livraison, la facture et le règlement des clients ou le stock, et un lien affiché avec l’Algérie. Le tableau en présente ${SHOWN} avec les documents, l’accès et la version gratuite ou l’essai que chaque éditeur annonce ; Symloop, qui publie cette page, y figure en plus et n’est pas comptée, les autres suivent par ordre alphabétique.`,
    byService: [['Devis ou pro forma', 'quotes'], ['Commandes', 'orders'], ['Bons de livraison', 'delivery_notes'], ['Avoirs', 'credit_notes'], ['Règlements ou créances des clients', 'payments'], ['Stock', 'stock'], ['Achats', 'purchases'], ['Sans connexion', 'offline'], ['Gratuit, à l’essai ou en démo (selon le site)', 'trial'], ['TVA ou droit de timbre mentionnés', 'tax_mentioned']],
    method: [
      'Nous avons cherché avec des mots simples : « logiciel gestion commerciale Algérie », « meilleur logiciel gestion commerciale Algérie », « logiciel gestion commerciale Algérie gratuit », « logiciel commercial Algérie », « برنامج التسيير التجاري الجزائر ». Nous avons aussi repris les logiciels de nos listes de facturation, d’ERP, de stock et de supérette, et rouvert la page de chacun le 22 décembre 2026.',
      'Quand un site mentionne le NIF, le NIS, le RC, l’AI, la TVA ou le droit de timbre, nous le signalons seulement. Nous ne reprenons aucun prix. Le lien de chaque nom mène à la page lue.',
      'Le mot « meilleurs » du titre renvoie à ces critères publiés : la liste ne classe personne, et nous n’avons ni noté ni comparé ces logiciels.',
    ],
    limits: [
      'Nous n’avons installé ni testé aucun de ces logiciels : ce qui est indiqué est ce que chaque éditeur annonce. Faites un devis, un bon de livraison et une facture d’essai avec vos propres articles avant de choisir.',
      'Une fonction absente du tableau n’était pas écrite sur la page lue ; elle peut exister dans le logiciel. Une ville « non indiquée » veut dire que la page lue n’en donne pas.',
      'D’autres logiciels existent : certains sites ne décrivent pas le bon de livraison, n’indiquent pas de lien avec l’Algérie ou ne décrivent que la caisse.',
      'Cette page ne dit pas si un document est conforme à une règle fiscale : posez la question à l’éditeur et à votre comptable.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de gestion commerciale en Algérie en 2027 ?', `Il n’existe pas de classement indépendant. Cette page présente ${TOTAL} logiciels vérifiés avec ce que chaque éditeur annonce. Le bon choix dépend de vos documents, du nombre de postes et de dépôts, du besoin de travailler sur téléphone et du mode d’accès.`],
      ['Existe-t-il un logiciel de gestion commerciale gratuit en Algérie ?', `${join(TRIAL, 'et')} indiquent sur leur site une version gratuite, un essai ou une démo à télécharger ou à essayer. Les conditions changent d’un éditeur à l’autre : lisez-les sur la page du logiciel.`],
      ['Quels logiciels de gestion commerciale fonctionnent sans connexion ?', `${join(OFFLINE, 'et')} indiquent un fonctionnement sans connexion.`],
      ['Quels logiciels de gestion commerciale ont une application mobile ?', `${join(MOBILE, 'et')} indiquent une application mobile ou un usage sur téléphone. Android : ${join(ANDROID, 'et')} ; iOS : ${join(IOS, 'et')}.`],
      ['Quels logiciels de gestion commerciale fonctionnent sous Windows ?', `${join(WINDOWS, 'et')} indiquent un logiciel pour Windows.`],
      ['Quels logiciels de gestion commerciale fonctionnent en ligne ?', `${join(ONLINE, 'et')} indiquent un accès en ligne, par navigateur ou en cloud.`],
      ['Quels logiciels font les bons de livraison et les avoirs ?', `Les ${TOTAL} logiciels vérifiés annoncent le bon de livraison, puisque c’est un critère de la liste ; ${join(CREDIT, 'et')} annoncent aussi les avoirs.`],
      ['Quels logiciels mentionnent la TVA, le timbre ou le NIF ?', `${join(TAX, 'et')} mentionnent la TVA ou le droit de timbre sur leur site ; ${join(IDS, 'et')} mentionnent aussi le NIF, le NIS, le RC ou l’AI. Cette page n’explique pas ces règles : demandez à votre comptable.`],
      ['Gestion commerciale, facturation ou ERP : quelle différence ?', 'Un outil de facturation produit surtout des devis et des factures. Un logiciel de gestion commerciale suit toute la vente, de la commande au bon de livraison, à la facture et au règlement, avec le stock. Un ERP y ajoute d’autres services de l’entreprise, comme la comptabilité, la paie ou la production. Nos listes de logiciels de facturation et de logiciels ERP présentent ces deux autres familles.'],
      ['Logiciel prêt à l’emploi ou logiciel sur mesure ?', 'Un logiciel de gestion commerciale prêt à l’emploi convient quand vos ventes suivent un circuit courant. Le sur-mesure se justifie quand les prix, les remises ou les tournées suivent vos propres règles, ou quand le devis doit devenir commande, bon de livraison et facture sans ressaisie entre plusieurs outils. Notre guide détaille ce choix.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Logiciel de gestion commerciale : du devis au règlement sans ressaisie (guide)', POST], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['Meilleurs logiciels de facturation en Algérie', '/logiciels-facturation-algerie/'], ['Meilleurs logiciels de gestion de stock en Algérie', '/logiciels-gestion-de-stock-algerie/'], ['Logiciels ERP en Algérie', '/logiciels-erp-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Best commercial management software in Algeria 2027: a verified list of ${TOTAL} solutions`,
    seoTitle: `Commercial management software in Algeria 2027: ${TOTAL} verified solutions (free, Windows, online)`,
    seoDescription: `Commercial management software in Algeria in 2027: ${TOTAL} verified solutions with the documents (quotes, orders, delivery notes, invoices, credit notes), customer payments, stock, access (Windows, online, Android) and the free version or trial each states. Verified on 22 December 2026.`,
    keywords: 'commercial management software algeria, best commercial management software algeria, free commercial management software algeria, sales management software algeria, quote delivery note invoice software algeria',
    colCompany: 'Software', colDoes: 'Documents, stock and access', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} commercial management products available in Algeria: ${join(ALL, 'and')}. Each has a site that loads, a page describing the quote or order, the delivery note, the invoice and customer payments or stock, and a stated link to Algeria. The table presents ${SHOWN} of them with the documents, access and free version or trial each publisher states; Symloop, which publishes this page, is listed in addition and not counted, and the others follow in alphabetical order.`,
    byService: [['Quotes or pro formas', 'quotes'], ['Orders', 'orders'], ['Delivery notes', 'delivery_notes'], ['Credit notes', 'credit_notes'], ['Customer payments or receivables', 'payments'], ['Stock', 'stock'], ['Purchasing', 'purchases'], ['Offline', 'offline'], ['Free, on trial or demo (per the site)', 'trial'], ['VAT or stamp duty mentioned', 'tax_mentioned']],
    method: [
      'We searched with simple words such as “logiciel gestion commerciale Algérie”, “meilleur logiciel gestion commerciale Algérie”, “logiciel gestion commerciale Algérie gratuit” and “logiciel commercial Algérie”, also in Arabic. We also took the products from our invoicing, ERP, stock and superette lists, and reopened each one’s page on 22 December 2026.',
      'When a site mentions the NIF, NIS, RC, AI, VAT or stamp duty, we only report it. We report no prices. Each name links to the page read.',
      'The word “best” in the title refers to these published criteria: the list ranks nobody, and we have neither scored nor compared these products.',
    ],
    limits: [
      'We installed and tested none of these products: what is shown is what each publisher announces. Make a test quote, delivery note and invoice with your own items before choosing.',
      'A feature missing from the table was not written on the page read; it may exist in the product. A city “not stated” means the page read gives none.',
      'Other products exist: some sites do not describe the delivery note, state no link to Algeria or describe only a till.',
      'This page does not say whether a document complies with any tax rule: ask the publisher and your accountant.',
    ],
    fix: 'Something is wrong, or your product is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best commercial management software in Algeria in 2027?', `There is no independent ranking. This page presents ${TOTAL} verified products with what each publisher announces. The right choice depends on your documents, the number of users and warehouses, whether you need to work on a phone and the access mode.`],
      ['Is there free commercial management software in Algeria?', `${join(TRIAL, 'and')} state a free version, a trial or a demo to download or try on their sites. Conditions differ from one publisher to another: read them on the product’s page.`],
      ['Which commercial management products work offline?', `${join(OFFLINE, 'and')} state that they work without a connection.`],
      ['Which commercial management products have a mobile app?', `${join(MOBILE, 'and')} state a mobile app or use on a phone. Android: ${join(ANDROID, 'and')}; iOS: ${join(IOS, 'and')}.`],
      ['Which commercial management products run on Windows?', `${join(WINDOWS, 'and')} state a Windows program.`],
      ['Which commercial management products work online?', `${join(ONLINE, 'and')} state online, browser or cloud access.`],
      ['Which products issue delivery notes and credit notes?', `All ${TOTAL} verified products announce delivery notes, since it is one of the list’s criteria; ${join(CREDIT, 'and')} also announce credit notes.`],
      ['Which products mention VAT, stamp duty or the NIF?', `${join(TAX, 'and')} mention VAT or stamp duty on their sites; ${join(IDS, 'and')} also mention the NIF, NIS, RC or AI. This page does not explain those rules: ask your accountant.`],
      ['Commercial management, invoicing or ERP: what is the difference?', 'An invoicing tool mainly produces quotes and invoices. Commercial management software follows the whole sale, from the order to the delivery note, the invoice and the payment, with stock. An ERP adds other parts of the company, such as accounting, payroll or production. Our lists of invoicing software and ERP software present those two other families.'],
      ['Ready-made software or custom software?', 'Ready-made commercial management software suits sales that follow a common circuit. Custom software is justified when prices, discounts or delivery rounds follow your own rules, or when the quote must become an order, a delivery note and an invoice without re-typing across several tools. Our guide details this choice.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page describing your software. Listing is free.'],
    ],
    related: [['Commercial management software: from quote to payment without re-typing (guide)', POST], ['Custom software by Symloop', '/services/software-engineering/'], ['Best invoicing software in Algeria', '/logiciels-facturation-algerie/'], ['Best stock management software in Algeria', '/logiciels-gestion-de-stock-algerie/'], ['ERP software in Algeria', '/logiciels-erp-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `أفضل برامج التسيير التجاري في الجزائر 2027: قائمة موثقة من ${TOTAL} حلاً`,
    seoTitle: `برامج التسيير التجاري في الجزائر 2027: ${TOTAL} حلاً موثقاً (مجاني، ويندوز، عبر الإنترنت)`,
    seoDescription: `برامج التسيير التجاري في الجزائر سنة 2027: ${TOTAL} حلاً موثقاً مع الوثائق (عروض الأسعار، الطلبيات، وصولات التسليم، الفواتير، الفواتير التصحيحية)، تسديدات الزبائن، المخزون، طريقة الاستعمال (ويندوز، عبر الإنترنت، أندرويد) والنسخة المجانية أو التجريبية المعلنة. تم التحقق في 22 ديسمبر 2026.`,
    keywords: 'برنامج التسيير التجاري الجزائر, أفضل برنامج تسيير تجاري الجزائر, برنامج تسيير تجاري مجاني الجزائر, برنامج الفواتير ووصولات التسليم الجزائر, logiciel gestion commerciale algérie',
    colCompany: 'البرنامج', colDoes: 'الوثائق، المخزون والاستعمال', colFact: 'ما يذكره موقعه', countLabel: 'مدخلات (مع Symloop)',
    lead: `تحققنا من ${TOTAL} برنامجاً للتسيير التجاري متوفرة في الجزائر: ${joinAr(ALL)}. لكل واحد موقع يُفتح، وصفحة تصف عرض السعر أو الطلبية، وصل التسليم، الفاتورة وتسديدات الزبائن أو المخزون، وصلة معلنة بالجزائر. يعرض الجدول ${SHOWN} منها مع الوثائق وطريقة الاستعمال والنسخة المجانية أو التجريبية التي يعلنها كل ناشر؛ وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وغير محسوبة، والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['عروض الأسعار', 'quotes'], ['الطلبيات', 'orders'], ['وصولات التسليم', 'delivery_notes'], ['الفواتير التصحيحية', 'credit_notes'], ['تسديدات الزبائن أو ديونهم', 'payments'], ['المخزون', 'stock'], ['المشتريات', 'purchases'], ['دون اتصال', 'offline'], ['مجاني أو تجريبي (حسب الموقع)', 'trial'], ['الرسم أو حق الطابع مذكوران', 'tax_mentioned']],
    method: [
      'بحثنا بكلمات بسيطة مثل «برنامج التسيير التجاري الجزائر» و«logiciel gestion commerciale Algérie» و«meilleur logiciel gestion commerciale Algérie» و«logiciel gestion commerciale Algérie gratuit». وأخذنا أيضاً البرامج المذكورة في قوائمنا عن الفوترة و ERP والمخزون والسوبيرات، وأعدنا فتح صفحة كل واحد في 22 ديسمبر 2026.',
      'وحين يذكر موقع NIF أو NIS أو RC أو AI أو الرسم على القيمة المضافة أو حق الطابع نشير إلى ذلك فقط. ولا ننقل أي سعر. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
      'كلمة «أفضل» في العنوان تحيل إلى هذه المعايير المنشورة: القائمة لا ترتب أحداً، ولم نقيّم هذه البرامج ولم نقارن بينها.',
    ],
    limits: [
      'لم نثبّت ولم نختبر أياً من هذه البرامج: المذكور هو ما يعلنه كل ناشر. أعدّوا عرض سعر ووصل تسليم وفاتورة تجريبية بسلعكم قبل الاختيار.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحة المقروءة؛ وقد تكون موجودة في البرنامج. و«غير مذكور» في خانة المدينة يعني أن الصفحة المقروءة لا تذكرها.',
      'توجد برامج أخرى: بعض المواقع لا تصف وصل التسليم، أو لا تذكر صلة بالجزائر، أو لا تصف إلا الصندوق.',
      'لا تذكر هذه الصفحة هل الوثيقة مطابقة لقاعدة جبائية: اسألوا الناشر ومحاسبكم.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج تسيير تجاري في الجزائر سنة 2027؟', `لا يوجد تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} برنامجاً موثقاً مع ما يعلنه كل ناشر. والاختيار الصحيح يتوقف على وثائقكم، عدد المستخدمين والمستودعات، الحاجة إلى العمل على الهاتف وطريقة الاستعمال.`],
      ['هل يوجد برنامج تسيير تجاري مجاني في الجزائر؟', `${joinAr(TRIAL)} تذكر في مواقعها نسخة مجانية، تجربة أو نسخة تجريبية للتحميل أو التجربة. والشروط تختلف من ناشر إلى آخر: اقرؤوها في صفحة البرنامج.`],
      ['ما هي برامج التسيير التجاري التي تعمل دون اتصال؟', `${joinAr(OFFLINE)} تذكر العمل دون اتصال.`],
      ['ما هي برامج التسيير التجاري التي لها تطبيق جوال؟', `${joinAr(MOBILE)} تذكر تطبيقاً جوالاً أو استعمالاً على الهاتف. أندرويد: ${joinAr(ANDROID)}؛ iOS: ${joinAr(IOS)}.`],
      ['ما هي برامج التسيير التجاري التي تعمل على ويندوز؟', `${joinAr(WINDOWS)} تذكر برنامجاً لويندوز.`],
      ['ما هي برامج التسيير التجاري التي تعمل عبر الإنترنت؟', `${joinAr(ONLINE)} تذكر استعمالاً عبر الإنترنت أو المتصفح أو السحابة.`],
      ['ما هي البرامج التي تُصدر وصولات التسليم والفواتير التصحيحية؟', `البرامج الـ ${TOTAL} الموثقة كلها تعلن وصل التسليم، لأنه من معايير القائمة؛ و${joinAr(CREDIT)} تعلن أيضاً الفواتير التصحيحية.`],
      ['ما هي البرامج التي تذكر الرسم على القيمة المضافة أو الطابع أو NIF؟', `${joinAr(TAX)} تذكر الرسم على القيمة المضافة أو حق الطابع في مواقعها؛ و${joinAr(IDS)} تذكر أيضاً NIF أو NIS أو RC أو AI. ولا تشرح هذه الصفحة هذه القواعد: اسألوا محاسبكم.`],
      ['التسيير التجاري أم الفوترة أم ERP: ما الفرق؟', 'أداة الفوترة تُصدر أساساً عروض الأسعار والفواتير. وبرنامج التسيير التجاري يتابع البيع كله، من الطلبية إلى وصل التسليم والفاتورة والتسديد، مع المخزون. ويضيف ERP أقساماً أخرى من المؤسسة مثل المحاسبة أو الأجور أو الإنتاج. وتعرض قائمتانا عن برامج الفوترة وبرامج ERP هاتين العائلتين.'],
      ['برنامج جاهز أم برنامج على المقاس؟', 'برنامج التسيير التجاري الجاهز يناسب المبيعات التي تتبع مساراً شائعاً. والبرنامج على المقاس مبرَّر حين تتبع الأسعار أو التخفيضات أو جولات التوزيع قواعدكم، أو حين يجب أن يصبح عرض السعر طلبية ثم وصل تسليم ثم فاتورة دون إعادة إدخال بين عدة أدوات. ويفصّل دليلنا هذا الاختيار.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['برنامج التسيير التجاري: من عرض السعر إلى التسديد دون إعادة إدخال (دليل)', POST], ['البرمجيات على المقاس لدى Symloop', '/services/software-engineering/'], ['أفضل برامج الفوترة في الجزائر', '/logiciels-facturation-algerie/'], ['أفضل برامج تسيير المخزون في الجزائر', '/logiciels-gestion-de-stock-algerie/'], ['برامج ERP في الجزائر', '/logiciels-erp-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-gestion-commerciale-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
