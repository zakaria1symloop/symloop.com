// /logiciels-promotion-immobiliere-algerie/ — source page: verified list of real-estate software offered
// in Algeria for developers, agencies and residences (FR / EN / AR). Data:
// src/data/sources/algeria-real-estate-software.js. Every count covers only the software checked against
// the criteria; Symloop is listed in addition and not counted. No prices, no legal or tax advice.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { REAL_ESTATE_SOFTWARE, VERIFIED_ON } from '../data/sources/algeria-real-estate-software';

const GUIDE = '/blog/promoteur-immobilier-vendre-sur-plan-diaspora-2027-espace-acquereur-suivi-chantier/';
const SYNDIC = '/blog/logiciel-syndic-copropriete-algerie-2027-application-residents-appels-de-charges-reclamations/';
const RENTAL = '/blog/logiciel-gestion-locative-algerie-2027-loyers-quittances-relances-etat-des-lieux-espace-locataire/';
const WORKS = '/blog/logiciel-entreprise-batiment-btp-algerie-2027-devis-metre-suivi-de-chantier-situations-de-travaux-achats-pointage-marge-par-chantier/';
const CHECKED = REAL_ESTATE_SOFTWARE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (...keys) => names(CHECKED.filter((x) => keys.includes(x.focus)));
const ALL = names(CHECKED);

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', promoter: 'Fait d’abord pour les promoteurs', both: 'Pour les promoteurs et les agences', after: 'Pour la résidence après la livraison', property: 'Agence, ou biens loués et vendus' },
  en: { builder: 'Custom-built', promoter: 'Made first for developers', both: 'For developers and agencies', after: 'For the residence after delivery', property: 'Agency, or rented and sold property' },
  ar: { builder: 'على المقاس', promoter: 'مخصص أولاً للمرقين العقاريين', both: 'للمرقين والوكالات', after: 'للإقامة بعد التسليم', property: 'للوكالة أو للعقارات المؤجرة والمباعة' },
};
const FEATURE_LABELS = {
  fr: { custom: 'lots, dossiers, tranches, chantier et espace acquéreur selon votre façon de travailler', lots: 'lots et disponibilité', contracts: 'contrats ou attestations', schedule: 'paiement par tranches', stage: 'tranches liées au chantier', late: 'retards et relances', site: 'avancement du chantier', costs: 'budget et dépenses', crm: 'prospects', syndic: 'charges de copropriété', rental: 'location', portal: 'espace acquéreur ou résident', mobile: 'application mobile', web: 'en ligne', onsite: 'installé chez vous', arabic: 'en arabe' },
  en: { custom: 'units, files, instalments, building site and buyer space built around the way you work', lots: 'units and availability', contracts: 'contracts or certificates', schedule: 'payment by instalments', stage: 'instalments tied to the works', late: 'late payments and reminders', site: 'progress on site', costs: 'budget and expenses', crm: 'prospects', syndic: 'co-ownership charges', rental: 'rentals', portal: 'buyer or resident space', mobile: 'mobile application', web: 'online', onsite: 'installed on your premises', arabic: 'in Arabic' },
  ar: { custom: 'الوحدات والملفات والأقساط والورشة وفضاء المقتني حسب طريقة عملكم', lots: 'الوحدات وتوفّرها', contracts: 'العقود أو الشهادات', schedule: 'الدفع بالأقساط', stage: 'أقساط مرتبطة بالورشة', late: 'التأخرات والتذكير', site: 'تقدّم الورشة', costs: 'الميزانية والمصاريف', crm: 'الزبائن المحتملون', syndic: 'أعباء الملكية المشتركة', rental: 'الكراء', portal: 'فضاء المقتني أو الساكن', mobile: 'تطبيق للهاتف', web: 'عبر الإنترنت', onsite: 'مثبَّت لديكم', arabic: 'بالعربية' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} logiciels qui remplissent trois conditions le 24 décembre 2026 : le site s’ouvre en connexion sécurisée ; une page visible nomme le logiciel et décrit au moins deux fonctions pour la promotion, l’agence, la location ou la copropriété ; un lien avec l’Algérie est affiché. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} products that meet three conditions on 24 December 2026: the site loads over a secure connection; a visible page names the software and describes at least two functions for development, agency, rental or co-ownership work; a link to Algeria is stated. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} برنامجاً تستوفي ثلاثة شروط في 24 ديسمبر 2026: الموقع يُفتح باتصال آمن؛ وصفحة ظاهرة تسمّي البرنامج وتصف وظيفتين على الأقل للترقية العقارية أو الوكالة أو الكراء أو الملكية المشتركة؛ وصلة بالجزائر مذكورة. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Logiciels de promotion immobilière en Algérie 2027 : liste vérifiée de ${TOTAL} logiciels pour promoteurs, agences et résidences`,
    seoTitle: `Logiciel promotion immobilière Algérie 2027 : ${TOTAL} logiciels vérifiés`,
    seoDescription: `Logiciels de promotion immobilière en Algérie en 2027 : ${TOTAL} logiciels vérifiés pour promoteurs, agences et syndics (lots, vente sur plan, tranches, chantier, espace acquéreur). Vérifié le 24 décembre 2026.`,
    keywords: 'logiciel promotion immobilière, logiciel promotion immobilière algérie, logiciel promoteur immobilier, logiciel gestion promotion immobilière, logiciel gestion immobilière algérie, logiciel agence immobilière algérie, logiciel syndic algérie, برنامج المرقي العقاري, برنامج الترقية العقارية',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels immobiliers proposés en Algérie : ${join(ALL, 'et')}. Pour vendre un programme lot par lot, regardez d’abord ceux qui annoncent un suivi des lots : ${join(has('lots'), 'et')}. Symloop, qui publie cette page, y figure en plus et n’est pas comptée ; les autres suivent par ordre alphabétique.`,
    byService: [['Lots d’un programme et leur disponibilité', 'lots'], ['Contrats, attestations ou dossier de vente', 'contracts'], ['Paiement des acquéreurs par tranches', 'schedule'], ['Tranches liées à l’avancement du chantier', 'stage'], ['Retards, impayés ou relances', 'late'], ['Avancement ou photos du chantier', 'site'], ['Budget, dépenses ou marchés de travaux', 'costs'], ['Suivi des prospects', 'crm'], ['Charges et vie de la copropriété', 'syndic'], ['Location et loyers', 'rental'], ['Espace pour l’acquéreur ou le résident', 'portal'], ['Application mobile', 'mobile'], ['Utilisable en ligne', 'web'], ['Installé sur vos postes ou votre réseau', 'onsite'], ['Interface ou documents en arabe', 'arabic']],
    method: [
      'Nous avons cherché en français, en arabe et en anglais avec des mots simples : « logiciel promotion immobilière Algérie », « logiciel promoteur immobilier », « logiciel syndic copropriété Algérie », « برنامج المرقي العقاري ». Nous avons ensuite lu les pages de chaque logiciel le 24 décembre 2026.',
      'Les sites d’annonces ne sont pas retenus : ils ont leur propre liste. Ne sont pas retenus non plus les agences sans produit nommé, les outils internes, les logiciels de chantier sans fonction immobilière, les applications réservées aux résidents et les logiciels étrangers sans lien affiché avec l’Algérie.',
      'Un produit décrit seulement dans des articles de blog, sans page à lui, n’est pas compté. Un module annoncé « bientôt » n’est pas coché.',
      'Nous ne reprenons aucun prix, aucun nombre de clients, aucun témoignage, aucun gain promis et aucun nom de personne. Le lien de chaque nom mène à une page lue. La liste ne classe personne.',
    ],
    limits: [
      'Nous n’avons installé aucun de ces logiciels : ce qui est indiqué est ce que chaque site annonce. Pendant l’essai, suivez un vrai dossier de bout en bout : une réservation, un changement de lot, une tranche en retard, un désistement et une remise de clés.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister.',
      'Le mot « lot » a deux sens. Pour la vente, c’est un appartement ou un local. Pour les travaux, c’est la plomberie ou l’électricité. Sur la page de Bledimmo, il s’agit surtout des travaux : la vente par lot n’est donc pas cochée.',
      `${join(kind('after'), 'et')} servent la résidence après la livraison : leurs pages ne décrivent pas la vente des appartements. Accelero est un outil de vente, pas une gestion complète du programme.`,
      'Cette page n’est pas un avis juridique ou fiscal. Quand un éditeur annonce la conformité à une règle, demandez à votre notaire ou à votre conseil de regarder les documents imprimés.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de promotion immobilière en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} logiciels vérifiés avec ce que chaque site annonce. Le bon choix dépend du nombre de lots à vendre, de la vente sur plan ou non, de la personne qui suit le chantier et de ce que vous gérez après la remise des clés.`],
      ['Quels logiciels sont faits pour les promoteurs immobiliers ?', `${join(kind('promoter'), 'et')} s’adressent d’abord aux promoteurs. ${join(kind('both'), 'et')} s’adressent aux promoteurs et aux agences.`],
      ['Quels logiciels suivent les lots disponibles, réservés et vendus ?', `${join(has('lots'), 'et')} annoncent un suivi ou un catalogue des lots. Pendant l’essai, faites réserver le même appartement par deux vendeurs au même moment : un seul doit y arriver.`],
      ['Quels logiciels gèrent la vente sur plan et les paiements par tranches ?', `${join(has('schedule'), 'et')} annoncent un échéancier ou un paiement par tranches pour les acquéreurs.`],
      ['Quels logiciels relient les tranches à l’avancement du chantier ?', `${join(has('stage'), 'et')} annoncent un appel de fonds lié à l’avancement des travaux. Demandez qui valide une étape, et ce qui se passe si elle a été validée par erreur.`],
      ['Quels logiciels préviennent en cas de retard de paiement ?', `${join(has('late'), 'et')} annoncent un suivi des retards, des impayés ou des relances. Vérifiez que l’on peut arrêter une relance quand un accord a été trouvé avec le client.`],
      ['Quels logiciels suivent le chantier et les dépenses ?', `Pour l’avancement ou les photos : ${join(has('site'), 'et')}. Pour le budget, les dépenses ou les marchés de travaux : ${join(has('costs'), 'et')}.`],
      ['Quels logiciels donnent un espace à l’acquéreur ?', `${join(has('portal'), 'et')} annoncent un espace ou une application pour l’acquéreur ou le résident. C’est utile quand vos clients vivent à l’étranger : ils voient leurs reçus et le chantier sans appeler.`],
      ['Quels logiciels conviennent à une agence immobilière ?', `${join(kind('both'), 'et')} s’adressent aux agences comme aux promoteurs, et ImmoSoft s’adresse aux agences. Demandez comment sont suivis les mandats, les visites et la commission de chaque vendeur.`],
      ['Quels logiciels gèrent un syndic ou une copropriété ?', `${join(has('syndic'), 'et')} annoncent des charges ou des appels de fonds de copropriété. ${join(kind('after'), 'et')} sont faits pour cette période.`],
      ['Quels logiciels gèrent la location ?', `${join(has('rental'), 'et')} annoncent des contrats de location, des baux ou des loyers.`],
      ['Existe-t-il un logiciel immobilier en arabe ?', `${join(has('arabic'), 'et')} annoncent une interface ou des documents en arabe. Pour Structura et Dolisoft Resid, l’arabe concerne les documents. Faites imprimer un vrai contrat et un vrai reçu avant de choisir.`],
      ['Quels logiciels s’installent sur nos propres postes ?', `${join(has('onsite'), 'et')} annoncent une installation sur vos postes ou votre réseau. ${join(has('web'), 'et')} annoncent un usage en ligne. Dans les deux cas, demandez où est la sauvegarde et comment vous récupérez vos données si vous partez.`],
      ['Y a-t-il un logiciel de promotion immobilière gratuit ?', 'Plusieurs éditeurs annoncent un essai ou une démonstration, ce qui n’est pas la même chose qu’un logiciel gratuit pour tout un programme. Nous n’affichons aucun prix. Avant de saisir vos acquéreurs, demandez comment les exporter.'],
      ['Logiciel de promotion immobilière prêt à l’emploi ou sur mesure ?', 'Pour vendre un programme avec des règles courantes, commencez par essayer un logiciel prêt à l’emploi. Le sur-mesure se justifie quand vous voulez votre propre application pour les acquéreurs, relier la vente, le chantier et votre comptabilité actuelle, ou vendre à distance à des clients qui vivent à l’étranger. Symloop construit ces logiciels, avec un périmètre écrit avant de commencer et le code à votre nom.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Promoteur immobilier : espace acquéreur et suivi de chantier (guide)', GUIDE], ['Logiciel de syndic : charges, réclamations et application des résidents (guide)', SYNDIC], ['Logiciel de gestion locative : loyers, quittances et relances (guide)', RENTAL], ['Logiciel BTP : devis, chantier et marge (guide)', WORKS], ['Sites et applications d’annonces immobilières en Algérie', '/sites-immobiliers-algerie/'], ['Logiciels CRM en Algérie', '/logiciels-crm-algerie/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Property development software in Algeria 2027: a verified list of ${TOTAL} products for developers, agencies and residences`,
    seoTitle: `Property development software Algeria 2027: ${TOTAL} verified products`,
    seoDescription: `Property development software in Algeria in 2027: ${TOTAL} verified products for developers, agencies and syndics (units, off-plan sales, instalments, building site, buyer space). Verified on 24 December 2026.`,
    keywords: 'property development software algeria, real estate software algeria, real estate developer software algeria, real estate CRM algeria, property agency software algeria, syndic software algeria',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} real-estate software products offered in Algeria: ${join(ALL, 'and')}. To sell a programme unit by unit, look first at those that state follow-up of units: ${join(has('lots'), 'and')}. Symloop, which publishes this page, is listed in addition and not counted; the others follow in alphabetical order.`,
    byService: [['Units of a programme and their availability', 'lots'], ['Contracts, certificates or sale file', 'contracts'], ['Buyers’ payment by instalments', 'schedule'], ['Instalments tied to progress on site', 'stage'], ['Late payments, unpaid sums or reminders', 'late'], ['Progress or photos of the building site', 'site'], ['Budget, expenses or works contracts', 'costs'], ['Follow-up of prospects', 'crm'], ['Co-ownership charges and daily life', 'syndic'], ['Rentals and rents', 'rental'], ['Space for the buyer or resident', 'portal'], ['Mobile application', 'mobile'], ['Usable online', 'web'], ['Installed on your computers or network', 'onsite'], ['Interface or documents in Arabic', 'arabic']],
    method: [
      'We searched in French, Arabic and English with simple words such as “logiciel promotion immobilière Algérie”, “logiciel promoteur immobilier”, “logiciel syndic copropriété Algérie” and “برنامج المرقي العقاري”. We then read each product’s pages on 24 December 2026.',
      'Listing websites are not kept: they have their own list. Also left out are agencies with no named product, internal tools, building-site software with no real-estate function, applications for residents only, and foreign software with no stated link to Algeria.',
      'A product described only in blog articles, with no page of its own, is not counted. A module announced as “coming soon” is not ticked.',
      'We report no prices, no customer counts, no testimonials, no promised gains and no person’s name. Each name links to a page read. The list ranks nobody.',
    ],
    limits: [
      'We installed none of these products: what is shown is what each site states. During the trial, follow one real file from end to end: a reservation, a change of unit, a late instalment, a withdrawal and a handover of keys.',
      'A function missing from the table was not written on the pages read; it may still exist.',
      'The French word “lot” has two meanings. In sales, it is a flat or a shop. In building works, it is plumbing or electricity. On Bledimmo’s page it is mostly about works, so sale by unit is not ticked.',
      `${join(kind('after'), 'and')} serve the residence after delivery: their pages do not describe the sale of flats. Accelero is a sales tool, not full management of the programme.`,
      'This page is not legal or tax advice. When a publisher states compliance with a rule, ask your notary or adviser to look at the printed documents.',
    ],
    fix: 'Something is wrong, or your software is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best property development software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified products with what each site states. The right choice depends on the number of units to sell, whether you sell off plan, who follows the building site and what you manage after the keys are handed over.`],
      ['Which products are made for property developers?', `${join(kind('promoter'), 'and')} are aimed first at developers. ${join(kind('both'), 'and')} are aimed at developers and agencies.`],
      ['Which products follow units available, reserved and sold?', `${join(has('lots'), 'and')} state follow-up or a catalogue of units. During the trial, have two salespeople reserve the same flat at the same moment: only one should succeed.`],
      ['Which products handle off-plan sales and payment by instalments?', `${join(has('schedule'), 'and')} state a schedule or payment by instalments for buyers.`],
      ['Which products tie instalments to progress on site?', `${join(has('stage'), 'and')} state a call for funds linked to the progress of the works. Ask who validates a stage, and what happens if it was validated by mistake.`],
      ['Which products warn about late payments?', `${join(has('late'), 'and')} state follow-up of late payments, unpaid sums or reminders. Check that a reminder can be stopped once an agreement has been reached with the client.`],
      ['Which products follow the building site and expenses?', `For progress or photos: ${join(has('site'), 'and')}. For the budget, expenses or works contracts: ${join(has('costs'), 'and')}.`],
      ['Which products give the buyer a space?', `${join(has('portal'), 'and')} state a space or an application for the buyer or resident. It helps when your clients live abroad: they see their receipts and the building site without calling.`],
      ['Which products suit a property agency?', `${join(kind('both'), 'and')} are aimed at agencies as well as developers, and ImmoSoft is aimed at agencies. Ask how mandates, visits and each salesperson’s commission are followed.`],
      ['Which products manage a syndic or a co-ownership?', `${join(has('syndic'), 'and')} state co-ownership charges or calls for funds. ${join(kind('after'), 'and')} are made for that period.`],
      ['Which products manage rentals?', `${join(has('rental'), 'and')} state rental contracts, leases or rents.`],
      ['Is there real-estate software in Arabic?', `${join(has('arabic'), 'and')} state an interface or documents in Arabic. For Structura and Dolisoft Resid, Arabic concerns the documents. Have a real contract and a real receipt printed before choosing.`],
      ['Which products can be installed on our own computers?', `${join(has('onsite'), 'and')} state installation on your computers or network. ${join(has('web'), 'and')} state online use. In both cases, ask where the backup is and how you get your data back if you leave.`],
      ['Is there free property development software?', 'Several publishers state a trial or a demo, which is not the same as free software for a whole programme. We show no price. Before entering your buyers, ask how to export them.'],
      ['Ready-made or custom property development software?', 'To sell a programme with common rules, start by trying ready-made software. Custom work is justified when you want your own application for buyers, need to connect sales, the building site and your current accounting, or sell remotely to clients who live abroad. Symloop builds this software, with a written scope before starting and the code in your name.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page describing your software. Listing is free.'],
    ],
    related: [['Property developers: buyer space and site follow-up (guide)', GUIDE], ['Syndic software: charges, complaints and residents’ app (guide)', SYNDIC], ['Rental management software: rents, receipts and reminders (guide)', RENTAL], ['Construction software: quotes, site and margin (guide)', WORKS], ['Property listing websites and apps in Algeria', '/sites-immobiliers-algerie/'], ['CRM software in Algeria', '/logiciels-crm-algerie/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برامج الترقية العقارية في الجزائر 2027: قائمة موثقة من ${TOTAL} برنامجاً للمرقين والوكالات والإقامات`,
    seoTitle: `برنامج الترقية العقارية في الجزائر 2027: ${TOTAL} برنامجاً موثقاً`,
    seoDescription: `برامج الترقية العقارية في الجزائر سنة 2027: ${TOTAL} برنامجاً موثقاً للمرقين والوكالات والسانديك (الوحدات، البيع على التصميم، الأقساط، الورشة، فضاء المقتني). تم التحقق في 24 ديسمبر 2026.`,
    keywords: 'برنامج الترقية العقارية, برنامج المرقي العقاري, برنامج المطور العقاري الجزائر, برنامج إدارة العقارات الجزائر, برنامج وكالة عقارية الجزائر, برنامج السانديك الجزائر',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برنامجاً عقارياً معروضاً في الجزائر: ${joinAr(ALL)}. ولبيع برنامج سكني وحدةً بوحدة، انظروا أولاً إلى البرامج التي تعلن متابعة الوحدات: ${joinAr(has('lots'))}. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة؛ والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['وحدات البرنامج وتوفّرها', 'lots'], ['العقود أو الشهادات أو ملف البيع', 'contracts'], ['دفع المقتنين بالأقساط', 'schedule'], ['أقساط مرتبطة بتقدّم الورشة', 'stage'], ['التأخرات أو المستحقات غير المدفوعة أو التذكير', 'late'], ['تقدّم الورشة أو صورها', 'site'], ['الميزانية أو المصاريف أو صفقات الأشغال', 'costs'], ['متابعة الزبائن المحتملين', 'crm'], ['أعباء الملكية المشتركة وحياتها اليومية', 'syndic'], ['الكراء وبدلاته', 'rental'], ['فضاء للمقتني أو الساكن', 'portal'], ['تطبيق للهاتف', 'mobile'], ['يُستعمل عبر الإنترنت', 'web'], ['مثبَّت على حواسيبكم أو شبكتكم', 'onsite'], ['واجهة أو وثائق بالعربية', 'arabic']],
    method: [
      'بحثنا بالفرنسية والعربية والإنجليزية بكلمات بسيطة مثل «برنامج المرقي العقاري» و«برنامج الترقية العقارية الجزائر» و«logiciel promotion immobilière Algérie» و«logiciel syndic copropriété Algérie». ثم قرأنا صفحات كل برنامج في 24 ديسمبر 2026.',
      'لا نُدرج مواقع الإعلانات العقارية: فلها قائمتها الخاصة. ولا نُدرج أيضاً الوكالات التي لا تسمّي منتجاً، والأدوات الداخلية، وبرامج الورشات التي لا وظيفة عقارية لها، والتطبيقات المخصصة للسكان وحدهم، والبرامج الأجنبية التي لا تذكر صلة بالجزائر.',
      'المنتج الموصوف في مقالات مدونة فقط، دون صفحة خاصة به، غير محسوب. والوحدة المعلن أنها «قريباً» لا تُؤشَّر.',
      'لا ننقل أي سعر، ولا عدد زبائن، ولا شهادات زبائن، ولا أرباحاً موعودة، ولا اسم أي شخص. ورابط كل اسم يؤدي إلى صفحة مقروءة. والقائمة لا تصنّف أحداً.',
    ],
    limits: [
      'لم نثبّت أياً من هذه البرامج: المذكور هو ما يعلنه كل موقع. أثناء التجربة، تابعوا ملفاً حقيقياً من البداية إلى النهاية: حجز، وتغيير وحدة، وقسط متأخر، وتراجع عن الشراء، وتسليم مفاتيح.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة.',
      'لكلمة «lot» بالفرنسية معنيان. في البيع هي شقة أو محل، وفي الأشغال هي السباكة أو الكهرباء مثلاً. وهي في صفحة Bledimmo تخص الأشغال أساساً، ولذلك لم نؤشّر على البيع بالوحدة.',
      `البرامج ${joinAr(kind('after'))} تخدم الإقامة بعد التسليم: صفحاتها لا تصف بيع الشقق. وAccelero أداة للبيع وليس تسييراً كاملاً للبرنامج السكني.`,
      'هذه الصفحة ليست استشارة قانونية أو جبائية. عندما يعلن ناشر مطابقته لقاعدة ما، اطلبوا من موثّقكم أو مستشاركم النظر في الوثائق المطبوعة.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج للترقية العقارية في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} برنامجاً موثقاً مع ما يعلنه كل موقع. والاختيار الصحيح يتوقف على عدد الوحدات المعروضة للبيع، وعلى البيع على التصميم من عدمه، وعلى من يتابع الورشة، وعلى ما تسيّرونه بعد تسليم المفاتيح.`],
      ['ما هي البرامج المخصصة للمرقين العقاريين؟', `البرامج الموجهة أولاً إلى المرقين: ${joinAr(kind('promoter'))}. والبرامج الموجهة إلى المرقين والوكالات معاً: ${joinAr(kind('both'))}.`],
      ['ما هي البرامج التي تتابع الوحدات المتوفرة والمحجوزة والمباعة؟', `تعلن البرامج التالية متابعة للوحدات أو كتالوغاً لها: ${joinAr(has('lots'))}. أثناء التجربة، اطلبوا من بائعَين حجز الشقة نفسها في اللحظة نفسها: يجب أن ينجح واحد فقط.`],
      ['ما هي البرامج التي تدير البيع على التصميم والدفع بالأقساط؟', `تعلن البرامج التالية جدول أقساط أو دفعاً على مراحل للمقتنين: ${joinAr(has('schedule'))}.`],
      ['ما هي البرامج التي تربط الأقساط بتقدّم الورشة؟', `تعلن البرامج التالية طلب أموال مرتبطاً بتقدّم الأشغال: ${joinAr(has('stage'))}. اسألوا من يصادق على المرحلة، وماذا يحدث إذا صودق عليها بالخطأ.`],
      ['ما هي البرامج التي تنبّه إلى تأخر الدفع؟', `تعلن البرامج التالية متابعة التأخرات أو المستحقات غير المدفوعة أو التذكير: ${joinAr(has('late'))}. تحققوا من إمكانية إيقاف التذكير عند التوصل إلى اتفاق مع الزبون.`],
      ['ما هي البرامج التي تتابع الورشة والمصاريف؟', `لتقدّم الورشة أو صورها: ${joinAr(has('site'))}. وللميزانية أو المصاريف أو صفقات الأشغال: ${joinAr(has('costs'))}.`],
      ['ما هي البرامج التي تمنح المقتني فضاءً خاصاً؟', `تعلن البرامج التالية فضاءً أو تطبيقاً للمقتني أو الساكن: ${joinAr(has('portal'))}. وهذا مفيد عندما يعيش زبائنكم في الخارج: يرون وصولهم والورشة دون اتصال هاتفي.`],
      ['ما هي البرامج المناسبة لوكالة عقارية؟', `البرامج الموجهة إلى الوكالات والمرقين معاً: ${joinAr(kind('both'))}. أما ImmoSoft فموجه إلى الوكالات. اسألوا كيف تُتابَع التوكيلات والزيارات وعمولة كل بائع.`],
      ['ما هي البرامج التي تدير السانديك أو الملكية المشتركة؟', `تعلن البرامج التالية أعباءً أو طلبات أموال للملكية المشتركة: ${joinAr(has('syndic'))}. ومنها ما هو مخصص لهذه المرحلة: ${joinAr(kind('after'))}.`],
      ['ما هي البرامج التي تدير الكراء؟', `تعلن البرامج التالية عقود كراء أو بدلات إيجار: ${joinAr(has('rental'))}.`],
      ['هل يوجد برنامج عقاري بالعربية؟', `تعلن البرامج التالية واجهة أو وثائق بالعربية: ${joinAr(has('arabic'))}. وفي Structura وDolisoft Resid تخص العربية الوثائق. اطلبوا طباعة عقد حقيقي ووصل حقيقي قبل الاختيار.`],
      ['ما هي البرامج التي تُثبَّت على حواسيبنا؟', `تعلن البرامج التالية تثبيتاً على حواسيبكم أو شبكتكم: ${joinAr(has('onsite'))}. وتعلن البرامج التالية استعمالاً عبر الإنترنت: ${joinAr(has('web'))}. وفي الحالتين، اسألوا أين توجد النسخة الاحتياطية وكيف تسترجعون معطياتكم إذا غادرتم.`],
      ['هل يوجد برنامج ترقية عقارية مجاني؟', 'يعلن عدة ناشرين تجربة أو عرضاً توضيحياً، وهذا ليس برنامجاً مجانياً لبرنامج سكني كامل. لا نعرض أي سعر. وقبل إدخال ملفات المقتنين، اسألوا كيف يمكن تصديرها.'],
      ['برنامج ترقية عقارية جاهز أم على المقاس؟', 'لبيع برنامج سكني بقواعد معتادة، ابدؤوا بتجربة برنامج جاهز. ويصبح العمل على المقاس مبرَّراً عندما تريدون تطبيقكم الخاص للمقتنين، أو ربط البيع والورشة ومحاسبتكم الحالية، أو البيع عن بعد لزبائن يعيشون في الخارج. وتبني Symloop هذه البرمجيات، بنطاق مكتوب قبل البدء والكود باسمكم.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['المرقي العقاري: فضاء المقتني ومتابعة الورشة (دليل)', GUIDE], ['برنامج السانديك: الأعباء والشكاوى وتطبيق السكان (دليل)', SYNDIC], ['برنامج تسيير الكراء: البدلات والوصول والتذكير (دليل)', RENTAL], ['برنامج البناء والأشغال: العرض والورشة والهامش (دليل)', WORKS], ['مواقع وتطبيقات الإعلانات العقارية في الجزائر', '/sites-immobiliers-algerie/'], ['برامج CRM في الجزائر', '/logiciels-crm-algerie/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-promotion-immobiliere-algerie" content={CONTENT} items={REAL_ESTATE_SOFTWARE} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
