// /agences-communication-oran/ — source page: verified list of communication, advertising, events,
// signage and video agencies based in the wilaya of Oran (FR / EN / AR).
// Data: src/data/sources/oran-communication-agencies.js. Every count covers only the agencies checked
// against the criteria; Symloop is listed in addition and not counted. No prices, clients or awards.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { ORAN_AGENCIES, TOWNS, VERIFIED_ON, WEB_AGENCIES } from '../data/sources/oran-communication-agencies';

const LANDING = '/blog/landing-page-algerie-2027-creer-une-page-de-vente-qui-transforme-le-clic-en-commande/';
const CHOOSE = '/blog/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom/';
const CHECKED = ORAN_AGENCIES.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const town = (key) => names(CHECKED.filter((x) => x.city === key));

const KIND_LABELS = {
  fr: { builder: 'Logiciel, sites et applications', full: 'Communication sur plusieurs supports', outdoor: 'Affichage, enseignes et stands', events: 'Événementiel', digital: 'Marketing digital', studio: 'Vidéo, audiovisuel et création' },
  en: { builder: 'Software, sites and apps', full: 'Communication across several media', outdoor: 'Billboards, signs and stands', events: 'Events', digital: 'Digital marketing', studio: 'Video, audiovisual and design' },
  ar: { builder: 'برمجيات ومواقع وتطبيقات', full: 'اتصال على عدة دعائم', outdoor: 'إعلان خارجي ولافتات وأجنحة', events: 'فعاليات', digital: 'تسويق رقمي', studio: 'فيديو وسمعي بصري وتصميم' },
};
const FEATURE_LABELS = {
  fr: { custom: 'sites, applications et plateformes sur mesure', strategy: 'conseil et stratégie', branding: 'logo et identité visuelle', campaigns: 'campagnes', media_buying: 'achat d’espace', billboards: 'affichage publicitaire', signage: 'enseignes et signalétique', print: 'supports imprimés', stands: 'stands d’exposition', events: 'événements', field: 'lancement de produit et animation', video: 'vidéo et image', social: 'réseaux sociaux', ads: 'publicité en ligne', seo: 'référencement', website: 'sites web', pr: 'relations publiques', influence: 'influence' },
  en: { custom: 'custom sites, apps and platforms', strategy: 'advice and strategy', branding: 'logo and visual identity', campaigns: 'campaigns', media_buying: 'media buying', billboards: 'billboards', signage: 'shop signs and signage', print: 'printed materials', stands: 'exhibition stands', events: 'events', field: 'product launches and activation', video: 'video and image', social: 'social media', ads: 'online ads', seo: 'SEO', website: 'websites', pr: 'public relations', influence: 'influencers' },
  ar: { custom: 'مواقع وتطبيقات ومنصات على المقاس', strategy: 'الاستشارة والاستراتيجية', branding: 'الشعار والهوية البصرية', campaigns: 'الحملات', media_buying: 'شراء المساحات الإشهارية', billboards: 'الإعلان الخارجي', signage: 'اللافتات والإشارات', print: 'الدعائم المطبوعة', stands: 'أجنحة المعارض', events: 'الفعاليات', field: 'إطلاق المنتجات والتنشيط', video: 'الفيديو والصورة', social: 'شبكات التواصل', ads: 'الإعلان عبر الإنترنت', seo: 'تحسين الظهور في محركات البحث', website: 'مواقع الويب', pr: 'العلاقات العامة', influence: 'المؤثرون' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} agences qui remplissent quatre conditions le 25 décembre 2026 : leur propre site s’ouvre en connexion sécurisée ; il indique une adresse ou une implantation dans la wilaya d’Oran ; il énumère des services de communication, et c’est leur premier métier ; il montre une date de 2025 ou plus récente. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels et n’est pas comptée.`,
  en: `We keep ${TOTAL} agencies that meet four conditions on 25 December 2026: their own site loads over a secure connection; it states an address or a location in the wilaya of Oran; it lists communication services, and that is their first trade; it shows a date of 2025 or later. Symloop, which publishes this page, is listed in addition: it builds software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} وكالة تستوفي أربعة شروط في 25 ديسمبر 2026: موقعها الخاص يُفتح باتصال آمن؛ ويذكر عنواناً أو وجوداً في ولاية وهران؛ ويعدّد خدمات اتصال هي مهنتها الأولى؛ ويُظهر تاريخاً من سنة 2025 أو بعدها. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Agences de communication à Oran 2027 : liste vérifiée de ${TOTAL} agences (publicité, événementiel, enseignes, digital)`,
    seoTitle: `Agence de communication à Oran 2027 : ${TOTAL} agences vérifiées`,
    seoDescription: `Agences de communication à Oran en 2027 : ${TOTAL} agences vérifiées, avec la commune et les services lus sur leur site (identité, publicité, enseignes, événements, vidéo, réseaux sociaux).`,
    keywords: 'agence de communication oran, agence communication oran, boite de communication oran, agence de publicité oran, agence publicitaire oran, agence marketing digital oran, agence événementielle oran, enseigne oran, agence de communication à oran 2027, وكالة اتصال وهران, وكالة إشهار وهران',
    colCompany: 'Agence', colDoes: 'Services annoncés', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} agences de communication dans la wilaya d’Oran. Pour une communication complète, regardez ${join(kind('full'), 'et')} ; pour l’affichage, les enseignes ou les stands, ${join(kind('outdoor'), 'et')} ; pour un événement, ${join(kind('events'), 'et')}. Symloop, qui publie cette page, y figure en plus et n’est pas comptée ; les autres suivent par ordre alphabétique.`,
    byService: [['Logo et identité visuelle', 'branding'], ['Réseaux sociaux', 'social'], ['Publicité en ligne', 'ads'], ['Affichage publicitaire', 'billboards'], ['Enseignes et signalétique', 'signage'], ['Stands d’exposition', 'stands'], ['Supports imprimés (création ou impression)', 'print'], ['Événements', 'events'], ['Vidéo, photo ou motion design', 'video'], ['Sites web', 'website'], ['Référencement', 'seo'], ['Achat d’espace publicitaire', 'media_buying']],
    method: [
      'Nous avons cherché avec des mots simples : « agence de communication Oran », « boîte de communication Oran », « agence de publicité Oran », « agence événementielle Oran », « enseigne Oran », « وكالة إشهار وهران ». Les annuaires ont servi à trouver des noms, jamais à établir un fait. Nous avons ensuite lu les pages de chaque agence le 25 décembre 2026.',
      'Les services sont ceux que le site énumère. Nous ne reprenons ni tarif, ni nom de client, ni effectif, ni distinction, ni nombre d’abonnés, ni nom de personne. Le lien de chaque nom mène au site lu. La liste ne classe personne.',
      'Ne sont pas retenus : les agences dont le premier métier est le site web, les sites qui ne s’ouvraient pas ou sans adresse à Oran, les agences vues seulement sur Facebook ou dans un annuaire, et les sites qui promettent un nombre d’abonnés garanti.',
    ],
    limits: [
      'Nous n’avons travaillé avec aucune de ces agences : ce qui est indiqué est ce que chacune annonce. Demandez trois travaux récents, et appelez un de ces clients.',
      'Un service absent du tableau n’était pas écrit sur les pages lues ; l’agence peut le proposer. Demandez-le-lui.',
      'Pour plusieurs agences, la date de 2025 ou plus récente est seulement l’année en bas de page, qui peut changer toute seule. Vérifiez au téléphone que l’agence est active.',
      `${join(['Bahya Creative', 'DS Marketing Agency', 'Osea Agency', 'Signature Consulting'], 'et')} indiquent Oran sans donner de rue.`,
      'Des agences d’Oran manquent sûrement : certaines n’ont qu’une page sur un réseau social, et des annuaires n’ont pas pu être lus.',
    ],
    fix: 'Une information est fausse, ou votre agence manque ? Écrivez-nous avec le lien de votre page de services, nous corrigeons :',
    faq: [
      ['Quelle est la meilleure agence de communication à Oran en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} agences vérifiées avec ce que chaque site annonce. Le bon choix dépend du besoin : une identité, une campagne, des enseignes, un événement ou des réseaux sociaux. Demandez des travaux récents dans votre métier.`],
      ['Quelles agences proposent une communication complète à Oran ?', `${join(kind('full'), 'et')} annoncent des services sur plusieurs supports, de l’identité visuelle à la publicité.`],
      ['Quelle agence de publicité à Oran pour des panneaux ou de l’affichage ?', `${join(has('billboards'), 'et')} annoncent l’affichage publicitaire. ${join(has('media_buying'), 'et')} annoncent aussi l’achat d’espace. Demandez l’emplacement exact, la durée et une photo du panneau posé.`],
      ['Qui fabrique des enseignes et de la signalétique à Oran ?', `${join(has('signage'), 'et')} annoncent des enseignes ou de la signalétique. Demandez qui pose l’enseigne et qui la répare si l’éclairage s’arrête.`],
      ['Quelle agence pour un stand dans un salon à Oran ?', `${join(has('stands'), 'et')} annoncent des stands d’exposition. Montrez-leur le plan du salon et la date de montage avant de parler du dessin.`],
      ['Quelle agence événementielle à Oran ?', `${join(has('events'), 'et')} annoncent l’organisation d’événements. ${join(kind('events'), 'et')} en font leur premier métier.`],
      ['Quelles agences gèrent les réseaux sociaux à Oran ?', `${join(has('social'), 'et')} annoncent les réseaux sociaux. Faites écrire que la page, le compte publicitaire et les mots de passe restent à votre société.`],
      ['Quelle agence de marketing digital à Oran pour la publicité en ligne ?', `${join(has('ads'), 'et')} annoncent la publicité en ligne. Demandez l’accès au compte publicitaire : vous devez voir vous-même ce qui est dépensé et ce que cela rapporte.`],
      ['Quelle agence pour un logo ou une identité visuelle à Oran ?', `${join(has('branding'), 'et')} annoncent la création de logo ou d’identité visuelle. Demandez les fichiers sources, pas seulement une image.`],
      ['Quelles agences font de la vidéo ou de la photo à Oran ?', `${join(has('video'), 'et')} annoncent la vidéo, la photo ou le motion design. Pour Smart-UP, il s’agit de motion design et d’animation ; pour Infinity Pubkom, de photographie.`],
      ['Quelles agences sont à Bir El Djir ou à Aïn El Turck ?', `${join(town('bir'), 'et')} indiquent Bir El Djir. ${join(town('turck'), 'et')} indique Aïn El Turck.`],
      ['Et les agences web d’Oran ?', `${join(WEB_AGENCIES, 'et')} annoncent aussi des services de communication, mais leur premier métier est le web ou le digital. Les sociétés web et logiciel sont dans notre liste des entreprises informatiques à Oran.`],
      ['Combien coûte une agence de communication à Oran ?', 'Cette page ne reprend aucun tarif. Demandez un devis écrit qui précise les livrables, le nombre de visuels ou de publications, la durée, et ce qui reste à vous à la fin : fichiers sources, comptes, nom de domaine.'],
      ['Agence de communication ou société de développement ?', 'Une agence de communication fait connaître votre marque et amène des visiteurs. Quand la campagne doit mener à un site qui prend les commandes, à une application ou à un suivi des demandes, c’est le travail d’une société de logiciel. Symloop construit ces outils depuis Alger et Sétif, avec un périmètre écrit avant de commencer, une démonstration toutes les deux semaines et le code à votre nom. Les deux métiers se complètent : une agence d’Oran peut lancer la campagne qui mène à ce site.'],
      ['Comment ajouter mon agence à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de votre page de services. L’inscription est gratuite.'],
    ],
    related: [['Entreprises informatiques et agences web à Oran', '/entreprises-informatiques/oran/'], ['Agences de communication à Alger', '/agences-communication-alger/'], ['Agences de communication à Constantine, Sétif, Annaba, Tizi Ouzou', '/agences-communication-constantine-setif-annaba-tizi-ouzou/'], ['Agences de marketing digital en Algérie', '/agences-marketing-digital-algerie/'], ['Page de vente : transformer le clic en commande (guide)', LANDING], ['Choisir une agence de développement web (guide)', CHOOSE], ['Sites et applications sur mesure par Symloop', '/services/software-engineering/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Communication agencies in Oran 2027: a verified list of ${TOTAL} agencies (advertising, events, signs, digital)`,
    seoTitle: `Communication agency in Oran 2027: ${TOTAL} verified agencies`,
    seoDescription: `Communication agencies in Oran in 2027: ${TOTAL} verified agencies, with the commune and the services read on their own sites (identity, advertising, signs, events, video, social media).`,
    keywords: 'communication agency oran, advertising agency oran, marketing agency oran, digital marketing agency oran, events agency oran, signage oran algeria, branding agency oran',
    colCompany: 'Agency', colDoes: 'Services stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} communication agencies in the wilaya of Oran. For communication across several media, look at ${join(kind('full'), 'and')}; for billboards, signs or stands, ${join(kind('outdoor'), 'and')}; for an event, ${join(kind('events'), 'and')}. Symloop, which publishes this page, is listed in addition and not counted; the others follow in alphabetical order.`,
    byService: [['Logo and visual identity', 'branding'], ['Social media', 'social'], ['Online ads', 'ads'], ['Billboards', 'billboards'], ['Shop signs and signage', 'signage'], ['Exhibition stands', 'stands'], ['Printed materials (design or printing)', 'print'], ['Events', 'events'], ['Video, photo or motion design', 'video'], ['Websites', 'website'], ['SEO', 'seo'], ['Media buying', 'media_buying']],
    method: [
      'We searched with simple words such as “agence de communication Oran”, “boîte de communication Oran”, “agence de publicité Oran”, “agence événementielle Oran”, “enseigne Oran” and “وكالة إشهار وهران”. Directories were used to find names, never to establish a fact. We then read each agency’s pages on 25 December 2026.',
      'Services are those the site lists. We report no prices, client names, team sizes, awards, follower counts or person’s name. Each name links to the site read. The list ranks nobody.',
      'Not kept: agencies whose first trade is websites, sites that did not open or state no Oran address, agencies seen only on Facebook or in a directory, and sites that promise a guaranteed number of followers.',
    ],
    limits: [
      'We worked with none of these agencies: what is shown is what each one states. Ask for three recent pieces of work, and call one of those clients.',
      'A service missing from the table was not written on the pages read; the agency may offer it. Ask them.',
      'For several agencies, the date of 2025 or later is only the year in the page footer, which can change by itself. Check by phone that the agency is active.',
      `${join(['Bahya Creative', 'DS Marketing Agency', 'Osea Agency', 'Signature Consulting'], 'and')} state Oran without giving a street.`,
      'Some Oran agencies are surely missing: some only have a social media page, and some directories could not be read.',
    ],
    fix: 'Something is wrong, or your agency is missing? Write to us with the link to your services page, and we correct it:',
    faq: [
      ['What is the best communication agency in Oran in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified agencies with what each site states. The right choice depends on the need: an identity, a campaign, signs, an event or social media. Ask for recent work in your own trade.`],
      ['Which agencies offer full communication services in Oran?', `${join(kind('full'), 'and')} state services across several media, from visual identity to advertising.`],
      ['Which advertising agency in Oran for billboards?', `${join(has('billboards'), 'and')} state billboard advertising. ${join(has('media_buying'), 'and')} also state media buying. Ask for the exact location, the duration and a photo of the billboard once it is up.`],
      ['Who makes shop signs and signage in Oran?', `${join(has('signage'), 'and')} state shop signs or signage. Ask who installs the sign and who repairs it if the lighting stops.`],
      ['Which agency for a trade-show stand in Oran?', `${join(has('stands'), 'and')} state exhibition stands. Show them the floor plan and the set-up date before talking about the design.`],
      ['Which events agency in Oran?', `${join(has('events'), 'and')} state event organisation. It is the first trade of ${join(kind('events'), 'and')}.`],
      ['Which agencies manage social media in Oran?', `${join(has('social'), 'and')} state social media services. Have it written that the page, the advertising account and the passwords remain with your company.`],
      ['Which digital marketing agency in Oran for online ads?', `${join(has('ads'), 'and')} state online advertising. Ask for access to the advertising account: you should see for yourself what is spent and what it brings.`],
      ['Which agency for a logo or a visual identity in Oran?', `${join(has('branding'), 'and')} state logo or visual identity design. Ask for the source files, not only an image.`],
      ['Which agencies do video or photo in Oran?', `${join(has('video'), 'and')} state video, photo or motion design. For Smart-UP it is motion design and animation; for Infinity Pubkom, photography.`],
      ['Which agencies are in Bir El Djir or Aïn El Turck?', `${join(town('bir'), 'and')} state Bir El Djir. ${join(town('turck'), 'and')} states Aïn El Turck.`],
      ['What about web agencies in Oran?', `${join(WEB_AGENCIES, 'and')} also state communication services, but their first trade is web or digital work. Web and software companies are on our list of IT companies in Oran.`],
      ['How much does a communication agency in Oran cost?', 'This page reports no prices. Ask for a written quote stating the deliverables, the number of visuals or posts, the duration, and what stays yours at the end: source files, accounts, domain name.'],
      ['Communication agency or development company?', 'A communication agency makes your brand known and brings visitors. When the campaign must lead to a site that takes orders, an app or request tracking, that is the work of a software company. Symloop builds these tools from Algiers and Sétif, with a written scope before starting, a demo every two weeks and the code in your name. The two trades complete each other: an Oran agency can run the campaign that leads to that site.'],
      ['How do I add my agency to this list?', 'Write to contact@symloop.com with the link to your services page. Listing is free.'],
    ],
    related: [['IT companies and web agencies in Oran', '/entreprises-informatiques/oran/'], ['Communication agencies in Algiers', '/agences-communication-alger/'], ['Communication agencies in Constantine, Sétif, Annaba, Tizi Ouzou', '/agences-communication-constantine-setif-annaba-tizi-ouzou/'], ['Digital marketing agencies in Algeria', '/agences-marketing-digital-algerie/'], ['Sales page: turning the click into an order (guide)', LANDING], ['Choosing a web development agency (guide)', CHOOSE], ['Custom sites and apps by Symloop', '/services/software-engineering/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `وكالات الاتصال في وهران 2027: قائمة موثقة من ${TOTAL} وكالة (إشهار، فعاليات، لافتات، رقمي)`,
    seoTitle: `وكالة اتصال في وهران 2027: ${TOTAL} وكالة موثقة`,
    seoDescription: `وكالات الاتصال في وهران سنة 2027: ${TOTAL} وكالة موثقة مع البلدية والخدمات المقروءة في مواقعها (الهوية البصرية، الإشهار، اللافتات، الفعاليات، الفيديو، شبكات التواصل).`,
    keywords: 'وكالة اتصال وهران, وكالة إشهار وهران, وكالات الاتصال في وهران, وكالة تسويق رقمي وهران, وكالة فعاليات وهران, لافتات وهران, شركة إشهار وهران',
    colCompany: 'الوكالة', colDoes: 'الخدمات المعلنة', colFact: 'ما يذكره موقعها', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} وكالة اتصال في ولاية وهران. من أجل اتصال على عدة دعائم انظروا إلى ${joinAr(kind('full'))}؛ وللإعلان الخارجي أو اللافتات أو الأجنحة إلى ${joinAr(kind('outdoor'))}؛ ولتنظيم فعالية إلى ${joinAr(kind('events'))}. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة؛ والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['الشعار والهوية البصرية', 'branding'], ['شبكات التواصل', 'social'], ['الإعلان عبر الإنترنت', 'ads'], ['الإعلان الخارجي', 'billboards'], ['اللافتات والإشارات', 'signage'], ['أجنحة المعارض', 'stands'], ['الدعائم المطبوعة (تصميماً أو طباعة)', 'print'], ['الفعاليات', 'events'], ['الفيديو أو التصوير أو الموشن ديزاين', 'video'], ['مواقع الويب', 'website'], ['تحسين الظهور في محركات البحث', 'seo'], ['شراء المساحات الإشهارية', 'media_buying']],
    method: [
      'بحثنا بكلمات بسيطة: «agence de communication Oran» و«boîte de communication Oran» و«agence de publicité Oran» و«agence événementielle Oran» و«وكالة إشهار وهران». واستُعملت الأدلة للعثور على الأسماء فقط، لا لإثبات المعلومات. ثم قرأنا صفحات كل وكالة في 25 ديسمبر 2026.',
      'الخدمات هي ما يعدّده الموقع. ولا ننقل أي سعر ولا اسم زبون ولا عدد موظفين ولا جائزة ولا عدد متابعين ولا اسم شخص. ورابط كل اسم يؤدي إلى الموقع المقروء. والقائمة لا ترتّب أحداً.',
      'لم نحتفظ بالوكالات التي مهنتها الأولى مواقع الويب، ولا بالمواقع التي لم تُفتح أو لا تذكر عنواناً في وهران، ولا بالوكالات الظاهرة على Facebook فقط أو في دليل، ولا بالمواقع التي تَعِد بعدد مضمون من المتابعين.',
    ],
    limits: [
      'لم نتعامل مع أي من هذه الوكالات: المذكور هو ما تعلنه كل واحدة. اطلبوا ثلاثة أعمال حديثة، واتصلوا بأحد أولئك الزبائن.',
      'الخدمة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة، وقد تقدّمها الوكالة. اسألوها.',
      'بالنسبة إلى عدة وكالات، التاريخ من 2025 أو بعدها هو سنة أسفل الصفحة فقط، وقد تتغير تلقائياً. تأكدوا بالهاتف أن الوكالة نشطة.',
      `${joinAr(['Bahya Creative', 'DS Marketing Agency', 'Osea Agency', 'Signature Consulting'])} تذكر وهران دون شارع.`,
      'لا شك أن وكالات من وهران غائبة: بعضها لا يملك سوى صفحة على شبكة تواصل، وبعض الأدلة تعذّرت قراءته.',
    ],
    fix: 'معلومة خاطئة أو وكالتكم غير مدرجة؟ راسلونا مع رابط صفحة خدماتكم، ونصحّح:',
    faq: [
      ['ما هي أفضل وكالة اتصال في وهران سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} وكالة موثقة مع ما يعلنه كل موقع. والاختيار الصحيح يتوقف على الحاجة: هوية، حملة، لافتات، فعالية أو شبكات تواصل. اطلبوا أعمالاً حديثة في مهنتكم.`],
      ['ما هي الوكالات التي تقدّم اتصالاً شاملاً في وهران؟', `${joinAr(kind('full'))} تعلن خدمات على عدة دعائم، من الهوية البصرية إلى الإشهار.`],
      ['أي وكالة إشهار في وهران للوحات الإعلان؟', `${joinAr(has('billboards'))} تعلن الإعلان الخارجي. و${joinAr(has('media_buying'))} تعلنان أيضاً شراء المساحات. اطلبوا المكان الدقيق والمدة وصورة للّوحة بعد تركيبها.`],
      ['من يصنع اللافتات والإشارات في وهران؟', `${joinAr(has('signage'))} تعلن اللافتات أو الإشارات. اسألوا من يركّب اللافتة ومن يصلحها إذا توقفت الإنارة.`],
      ['أي وكالة لجناح في معرض بوهران؟', `${joinAr(has('stands'))} تعلن أجنحة المعارض. أروها مخطط المعرض وتاريخ التركيب قبل الحديث عن التصميم.`],
      ['أي وكالة فعاليات في وهران؟', `${joinAr(has('events'))} تعلن تنظيم الفعاليات. وهي المهنة الأولى لكل من ${joinAr(kind('events'))}.`],
      ['ما هي الوكالات التي تسيّر شبكات التواصل في وهران؟', `${joinAr(has('social'))} تعلن خدمات شبكات التواصل. اشترطوا كتابةً أن تبقى الصفحة وحساب الإعلانات وكلمات السر ملكاً لشركتكم.`],
      ['أي وكالة تسويق رقمي في وهران للإعلان عبر الإنترنت؟', `${joinAr(has('ads'))} تعلن الإعلان عبر الإنترنت. اطلبوا الوصول إلى حساب الإعلانات: يجب أن تروا بأنفسكم ما يُصرف وما يعود به.`],
      ['أي وكالة لشعار أو هوية بصرية في وهران؟', `${joinAr(has('branding'))} تعلن تصميم الشعار أو الهوية البصرية. اطلبوا الملفات الأصلية، لا مجرد صورة.`],
      ['ما هي الوكالات التي تنجز الفيديو أو الصور في وهران؟', `${joinAr(has('video'))} تعلن الفيديو أو التصوير أو الموشن ديزاين. بالنسبة إلى Smart-UP يتعلق الأمر بالموشن ديزاين والتحريك، وبالنسبة إلى Infinity Pubkom بالتصوير الفوتوغرافي.`],
      ['ما هي الوكالات الموجودة في بئر الجير أو عين الترك؟', `${joinAr(town('bir'))} تذكر بئر الجير. و${joinAr(town('turck'))} تذكر عين الترك.`],
      ['وماذا عن وكالات الويب في وهران؟', `${joinAr(WEB_AGENCIES)} تعلن أيضاً خدمات اتصال، لكن مهنتها الأولى هي الويب أو الرقمي. وشركات الويب والبرمجيات في قائمتنا لشركات المعلوماتية في وهران.`],
      ['كم تكلف وكالة اتصال في وهران؟', 'لا تنقل هذه الصفحة أي سعر. اطلبوا عرضاً مكتوباً يحدد ما يُسلَّم وعدد التصاميم أو المنشورات والمدة وما يبقى لكم في النهاية: الملفات الأصلية والحسابات واسم النطاق.'],
      ['وكالة اتصال أم شركة تطوير؟', 'وكالة الاتصال تعرّف بعلامتكم وتجلب الزوار. وحين يجب أن تقود الحملة إلى موقع يستقبل الطلبيات أو إلى تطبيق أو إلى متابعة للطلبات، فهذا عمل شركة برمجيات. تبني Symloop هذه الأدوات من الجزائر العاصمة وسطيف، بنطاق مكتوب قبل البدء وعرض كل أسبوعين والكود باسمكم. والمهنتان متكاملتان: يمكن لوكالة من وهران أن تطلق الحملة التي تقود إلى ذلك الموقع.'],
      ['كيف أضيف وكالتي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط صفحة خدماتكم. الإدراج مجاني.'],
    ],
    related: [['شركات المعلوماتية ووكالات الويب في وهران', '/entreprises-informatiques/oran/'], ['وكالات الاتصال في الجزائر العاصمة', '/agences-communication-alger/'], ['وكالات الاتصال في قسنطينة وسطيف وعنابة وتيزي وزو', '/agences-communication-constantine-setif-annaba-tizi-ouzou/'], ['وكالات التسويق الرقمي في الجزائر', '/agences-marketing-digital-algerie/'], ['صفحة بيع تحوّل النقرة إلى طلبية (دليل)', LANDING], ['اختيار وكالة لتطوير الويب (دليل)', CHOOSE], ['مواقع وتطبيقات على المقاس من Symloop', '/services/software-engineering/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['لنتحدث عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = CONTENT[locale] ? locale : 'fr';
  const items = ORAN_AGENCIES.map((x) => ({ ...x, city: TOWNS[L][x.city] }));
  return <SourceList locale={locale} slug="agences-communication-oran" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
