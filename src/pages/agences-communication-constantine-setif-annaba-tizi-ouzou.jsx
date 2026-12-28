// /agences-communication-constantine-setif-annaba-tizi-ouzou/ — source page: verified list of
// communication, advertising, digital, events and design agencies in nine wilayas outside Algiers and
// Oran (FR / EN / AR). Data: src/data/sources/regional-communication-agencies.js. Every count covers
// only the agencies checked against the criteria; Symloop is listed in addition and not counted.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList, { CITY_LABELS } from '../components/source/SourceList';
import { REGIONAL_AGENCIES, SELF_CITY, VERIFIED_ON, WEB_AGENCIES } from '../data/sources/regional-communication-agencies';

const LANDING = '/blog/landing-page-algerie-2027-creer-une-page-de-vente-qui-transforme-le-clic-en-commande/';
const CHOOSE = '/blog/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom/';
const CHECKED = REGIONAL_AGENCIES.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const WILAYAS = [...new Set(CHECKED.map((x) => x.city))].length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const inW = (key) => names(CHECKED.filter((x) => x.city === key));
const FOOTER = names(CHECKED.filter((x) => x.footer));
const NO_STREET = names(CHECKED.filter((x) => x.noStreet));

const KIND_LABELS = {
  fr: { builder: 'Logiciel, sites et applications', full: 'Communication sur plusieurs supports', digital: 'Marketing et communication digitale', sign: 'Affichage, enseignes et impression publicitaire', studio: 'Identité de marque et design', events: 'Événementiel' },
  en: { builder: 'Software, sites and apps', full: 'Communication across several media', digital: 'Digital marketing and communication', sign: 'Advertising space, signs and advertising print', studio: 'Brand identity and design', events: 'Events' },
  ar: { builder: 'برمجيات ومواقع وتطبيقات', full: 'اتصال على عدة دعائم', digital: 'تسويق واتصال رقمي', sign: 'مساحات إشهارية ولافتات وطباعة إشهارية', studio: 'هوية العلامة والتصميم', events: 'فعاليات' },
};
const FEATURE_LABELS = {
  fr: { custom: 'sites, applications et plateformes sur mesure', strategy: 'conseil et stratégie', branding: 'logo et identité visuelle', campaigns: 'campagnes', media_buying: 'achat d’espace', billboards: 'espaces publicitaires', signage: 'enseignes et signalétique', print: 'supports imprimés', stands: 'stands d’exposition', events: 'événements', field: 'lancement de produit et animation', video: 'vidéo et image', social: 'réseaux sociaux', ads: 'publicité en ligne', seo: 'référencement', website: 'sites web', pr: 'relations publiques', influence: 'influence' },
  en: { custom: 'custom sites, apps and platforms', strategy: 'advice and strategy', branding: 'logo and visual identity', campaigns: 'campaigns', media_buying: 'media buying', billboards: 'advertising space', signage: 'shop signs and signage', print: 'printed materials', stands: 'exhibition stands', events: 'events', field: 'product launches and activation', video: 'video and image', social: 'social media', ads: 'online ads', seo: 'SEO', website: 'websites', pr: 'public relations', influence: 'influencers' },
  ar: { custom: 'مواقع وتطبيقات ومنصات على المقاس', strategy: 'الاستشارة والاستراتيجية', branding: 'الشعار والهوية البصرية', campaigns: 'الحملات', media_buying: 'شراء المساحات الإشهارية', billboards: 'المساحات الإشهارية', signage: 'اللافتات والإشارات', print: 'الدعائم المطبوعة', stands: 'أجنحة المعارض', events: 'الفعاليات', field: 'إطلاق المنتجات والتنشيط', video: 'الفيديو والصورة', social: 'شبكات التواصل', ads: 'الإعلان عبر الإنترنت', seo: 'تحسين الظهور في محركات البحث', website: 'مواقع الويب', pr: 'العلاقات العامة', influence: 'المؤثرون' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} agences qui remplissent quatre conditions le 28 décembre 2026 : leur propre site s’ouvre en connexion sécurisée ; il indique une implantation dans l’une des ${WILAYAS} wilayas de la page ; elles s’y présentent comme agence, studio ou atelier de communication, de publicité, de marketing, de design ou d’événementiel, avec au moins trois services énumérés ; il montre une date de 2025 ou plus récente. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels et n’est pas comptée.`,
  en: `We keep ${TOTAL} agencies that meet four conditions on 28 December 2026: their own site loads over a secure connection; it states a location in one of the ${WILAYAS} wilayas on this page; they present themselves there as a communication, advertising, marketing, design or events agency, studio or workshop, with at least three services listed; it shows a date of 2025 or later. Symloop, which publishes this page, is listed in addition: it builds software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} وكالة تستوفي أربعة شروط في 28 ديسمبر 2026: موقعها الخاص يُفتح باتصال آمن؛ ويذكر وجوداً في إحدى الولايات التسع الواردة في الصفحة؛ وتقدّم نفسها فيه كوكالة أو استوديو أو ورشة في الاتصال أو الإشهار أو التسويق أو التصميم أو الفعاليات، مع ثلاث خدمات على الأقل؛ ويُظهر تاريخاً من سنة 2025 أو بعدها. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Agences de communication à Constantine, Sétif, Annaba, Tizi Ouzou, Béjaïa et Batna 2027 : liste vérifiée de ${TOTAL} agences dans ${WILAYAS} wilayas`,
    seoTitle: `Agence de communication Constantine, Sétif, Annaba 2027 : ${TOTAL} vérifiées`,
    seoDescription: `Agence de communication à Constantine, Sétif, Annaba, Tizi Ouzou, Béjaïa, Batna, Blida ou Tlemcen : ${TOTAL} agences vérifiées, avec leur ville et leurs services.`,
    keywords: 'agence de communication constantine, boite de communication constantine, agence de communication annaba, agence de communication sétif, agence publicitaire sétif, agence de communication tizi ouzou, agence de communication bejaia, agence de communication blida, agence de communication tlemcen, agence publicitaire batna, agence publicitaire bordj bou arreridj, agence de publicité constantine, وكالة اتصال قسنطينة, وكالة إشهار سطيف',
    colCompany: 'Agence', colDoes: 'Services annoncés', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} agences de communication dans ${WILAYAS} wilayas, hors Alger et Oran. À Constantine, regardez ${join(inW('constantine'), 'et')} ; à Sétif, ${join(inW('setif'), 'et')} ; à Tizi Ouzou, ${join(inW('tizi-ouzou'), 'et')} ; à Annaba, ${join(inW('annaba'), 'et')}. Symloop, qui publie cette page, y figure en plus et n’est pas comptée ; les autres suivent par ordre alphabétique.`,
    byService: [['Logo et identité visuelle', 'branding'], ['Enseignes et signalétique', 'signage'], ['Supports imprimés (création ou impression)', 'print'], ['Stands d’exposition', 'stands'], ['Événements', 'events'], ['Réseaux sociaux', 'social'], ['Publicité en ligne', 'ads'], ['Vidéo, photo ou motion design', 'video'], ['Achat d’espace publicitaire', 'media_buying'], ['Sites web', 'website'], ['Référencement', 'seo']],
    method: [
      'Nous avons cherché ville par ville, avec des mots simples : « agence de communication Constantine », « boîte de communication Annaba », « agence publicitaire Béjaïa », « agence événementielle Tizi Ouzou », « enseigne lumineuse Sétif », « وكالة إشهار قسنطينة ». Les annuaires et les réseaux sociaux ont servi à trouver des noms, jamais à établir un fait. Nous avons ensuite lu les pages de chaque agence le 28 décembre 2026.',
      'Les services sont ceux que le site énumère. Nous ne reprenons ni tarif, ni nom de client, ni effectif, ni distinction, ni nombre d’abonnés, ni nom de personne. Le lien de chaque nom mène au site lu. La liste ne classe personne.',
      'Ne sont pas retenus : les agences dont le premier métier est le site web ou le logiciel, les imprimeries sans autre service de communication, les sites que nous n’avons pas pu lire ou qui ne nommaient pas leur ville, et les agences vues seulement sur Facebook ou dans un annuaire.',
    ],
    limits: [
      'Nous n’avons travaillé avec aucune de ces agences : ce qui est indiqué est ce que chacune annonce. Demandez trois travaux récents, et appelez un de ces clients.',
      'Un service absent du tableau n’était pas écrit sur les pages lues ; l’agence peut le proposer. Demandez-le-lui.',
      `Pour ${join(FOOTER, 'et')}, la date de 2025 ou plus récente est seulement l’année en bas de page, qui peut changer toute seule. Vérifiez au téléphone que l’agence est active.`,
      `${join(NO_STREET, 'et')} indiquent leur ville sans rue sur les pages lues.`,
      'Des agences manquent sûrement, surtout à Annaba, à Béjaïa et à Blida : beaucoup n’ont qu’une page Facebook. Nous n’avons rien trouvé qui remplisse les quatre conditions à Mostaganem, Skikda, Jijel, Boumerdès, Biskra, Chlef, Médéa, M’Sila, Ouargla, Ghardaïa, Mila ou Guelma ; cela ne veut pas dire qu’il n’y en a pas.',
    ],
    fix: 'Une information est fausse, ou votre agence manque ? Écrivez-nous avec le lien de votre page de services, nous corrigeons :',
    faq: [
      ['Quelle agence de communication choisir à Constantine ?', `Nous en avons vérifié ${inW('constantine').length} : ${join(inW('constantine'), 'et')}. Bridgecom, Brand Up et Orca Media annoncent une communication sur plusieurs supports ; Nazhamane Digital commence par le web et le digital ; Salam est un atelier de publicité et d’impression. Demandez des travaux récents dans votre métier.`],
      ['Quelle agence de communication ou agence publicitaire à Sétif ?', `${join(inW('setif'), 'et')}. ERA Solution annonce l’achat d’espace en ligne ; MDesign, à El Eulma, les enseignes et l’impression ; Nuance Studio et PULSION Agency, l’identité, les réseaux sociaux et le web.`],
      ['Quelle agence de communication à Annaba ?', `${join(inW('annaba'), 'et')}, à El Bouni, est la seule que nous ayons pu vérifier sur les quatre conditions. D’autres agences d’Annaba existent : leur site n’a pas pu être lu, était ancien ou renvoyait vers Facebook.`],
      ['Quelle agence de communication à Tizi Ouzou ?', `${join(inW('tizi-ouzou'), 'et')}. Pour des enseignes et de l’impression, Diamond Agency annonce son propre atelier ; pour un séminaire ou un lancement, Optimal Event en fait son premier métier.`],
      ['Et à Béjaïa, Batna ou Bordj Bou Arréridj ?', `À Béjaïa : ${join(inW('bejaia'), 'et')}. À Batna : ${join(inW('batna'), 'et')}. À Bordj Bou Arréridj : ${join(inW('bordj-bou-arreridj'), 'et')}.`],
      ['Et à Blida ou à Tlemcen ?', `À Blida : ${join(inW('blida'), 'et')}, qui a aussi une adresse à Alger. À Tlemcen : ${join(inW('tlemcen'), 'et')}.`],
      ['Quelle est la meilleure agence de communication de l’Est algérien ?', `Nous n’avons trouvé aucun classement indépendant, et cette page n’en fait pas. Le bon choix dépend du besoin : une identité, une campagne, des enseignes, un événement ou des réseaux sociaux. Rencontrez-en deux, avec la même demande écrite.`],
      ['Qui fabrique des enseignes hors d’Alger et d’Oran ?', `${join(has('signage'), 'et')} annoncent des enseignes ou de la signalétique. Demandez qui pose l’enseigne et qui la répare si l’éclairage s’arrête.`],
      ['Qui loue des panneaux publicitaires ou des écrans ?', `${join(has('billboards'), 'et')}, à Bordj Bou Arréridj, annonce des espaces sur panneaux et écrans LED. ${join(has('media_buying'), 'et')} annoncent l’achat d’espace. Demandez l’emplacement exact, la durée et une photo du panneau posé.`],
      ['Quelle agence pour un stand dans un salon ?', `${join(has('stands'), 'et')} annoncent des stands. Montrez-leur le plan du salon et la date de montage avant de parler du dessin.`],
      ['Quelles agences gèrent la publicité Facebook, Instagram ou Google ?', `${join(has('ads'), 'et')} annoncent la publicité en ligne. Demandez l’accès au compte publicitaire : vous devez voir vous-même ce qui est dépensé et ce que cela rapporte.`],
      ['Et les agences web de ces villes ?', `Ces sociétés mettent le web ou le logiciel en premier sur leur site : ${join(WEB_AGENCIES, 'et')}. Nous ne les comptons pas ici ; voyez aussi nos listes d’entreprises informatiques par wilaya.`],
      ['Combien coûte une agence de communication ?', 'Cette page ne reprend aucun tarif. Demandez un devis écrit qui précise les livrables, le nombre de visuels ou de publications, la durée, et ce qui reste à vous à la fin : fichiers sources, comptes, nom de domaine.'],
      ['Agence de communication ou société de développement ?', 'Une agence de communication fait connaître votre marque et amène des visiteurs. Quand la campagne doit mener à un site qui prend les commandes, à une application ou à un suivi des demandes, c’est le travail d’une société de logiciel. Symloop construit ces outils depuis Alger et Sétif, avec un périmètre écrit avant de commencer, une démonstration toutes les deux semaines et le code à votre nom. Les deux métiers se complètent : une agence de votre ville peut lancer la campagne qui mène à ce site.'],
      ['Comment ajouter mon agence à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de votre page de services. L’inscription est gratuite.'],
    ],
    related: [['Agences de communication à Alger', '/agences-communication-alger/'], ['Agences de communication à Oran', '/agences-communication-oran/'], ['Entreprises informatiques à Constantine', '/entreprises-informatiques/constantine/'], ['Entreprises informatiques à Sétif', '/entreprises-informatiques/setif/'], ['Agences de marketing digital en Algérie', '/agences-marketing-digital-algerie/'], ['Page de vente : transformer le clic en commande (guide)', LANDING], ['Choisir une agence de développement web (guide)', CHOOSE], ['Sites et applications sur mesure par Symloop', '/services/software-engineering/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Communication agencies in Constantine, Sétif, Annaba, Tizi Ouzou, Béjaïa and Batna 2027: a verified list of ${TOTAL} agencies in ${WILAYAS} wilayas`,
    seoTitle: `Communication agency in Constantine, Sétif, Annaba 2027: ${TOTAL} verified`,
    seoDescription: `Communication agency in Constantine, Sétif, Annaba, Tizi Ouzou, Béjaïa, Batna, Blida or Tlemcen: ${TOTAL} verified agencies, with their city and services.`,
    keywords: 'communication agency constantine, advertising agency constantine algeria, marketing agency setif, communication agency annaba, communication agency tizi ouzou, advertising agency bejaia, branding agency batna, digital marketing agency setif, signage algeria',
    colCompany: 'Agency', colDoes: 'Services stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} communication agencies in ${WILAYAS} wilayas, outside Algiers and Oran. In Constantine, look at ${join(inW('constantine'), 'and')}; in Sétif, ${join(inW('setif'), 'and')}; in Tizi Ouzou, ${join(inW('tizi-ouzou'), 'and')}; in Annaba, ${join(inW('annaba'), 'and')}. Symloop, which publishes this page, is listed in addition and not counted; the others follow in alphabetical order.`,
    byService: [['Logo and visual identity', 'branding'], ['Shop signs and signage', 'signage'], ['Printed materials (design or printing)', 'print'], ['Exhibition stands', 'stands'], ['Events', 'events'], ['Social media', 'social'], ['Online ads', 'ads'], ['Video, photo or motion design', 'video'], ['Media buying', 'media_buying'], ['Websites', 'website'], ['SEO', 'seo']],
    method: [
      'We searched city by city with simple words such as “agence de communication Constantine”, “boîte de communication Annaba”, “agence publicitaire Béjaïa”, “agence événementielle Tizi Ouzou”, “enseigne lumineuse Sétif” and “وكالة إشهار قسنطينة”. Directories and social media were used to find names, never to establish a fact. We then read each agency’s pages on 28 December 2026.',
      'Services are those the site lists. We report no prices, client names, team sizes, awards, follower counts or person’s name. Each name links to the site read. The list ranks nobody.',
      'Not kept: agencies whose first trade is websites or software, printers with no other communication service, sites we could not read or that did not name their town, and agencies seen only on Facebook or in a directory.',
    ],
    limits: [
      'We worked with none of these agencies: what is shown is what each one states. Ask for three recent pieces of work, and call one of those clients.',
      'A service missing from the table was not written on the pages read; the agency may offer it. Ask them.',
      `For ${join(FOOTER, 'and')}, the date of 2025 or later is only the year in the page footer, which can change by itself. Check by phone that the agency is active.`,
      `${join(NO_STREET, 'and')} state their city without a street on the pages read.`,
      'Some agencies are surely missing, above all in Annaba, Béjaïa and Blida: many only have a Facebook page. We found nothing that meets the four conditions in Mostaganem, Skikda, Jijel, Boumerdès, Biskra, Chlef, Médéa, M’Sila, Ouargla, Ghardaïa, Mila or Guelma; this does not mean there is none.',
    ],
    fix: 'Something is wrong, or your agency is missing? Write to us with the link to your services page, and we correct it:',
    faq: [
      ['Which communication agency should I choose in Constantine?', `We verified ${inW('constantine').length}: ${join(inW('constantine'), 'and')}. Bridgecom, Brand Up and Orca Media state communication across several media; Nazhamane Digital starts with web and digital work; Salam is an advertising and printing workshop. Ask for recent work in your own trade.`],
      ['Which communication or advertising agency in Sétif?', `${join(inW('setif'), 'and')}. ERA Solution states online media buying; MDesign, in El Eulma, signs and printing; Nuance Studio and PULSION Agency, identity, social media and web.`],
      ['Which communication agency in Annaba?', `${join(inW('annaba'), 'and')}, in El Bouni, is the only one we could verify on all four conditions. Other Annaba agencies exist: their site could not be read, was old or led to Facebook.`],
      ['Which communication agency in Tizi Ouzou?', `${join(inW('tizi-ouzou'), 'and')}. For signs and printing, Diamond Agency states its own workshop; for a seminar or a launch, events are Optimal Event’s first trade.`],
      ['And in Béjaïa, Batna or Bordj Bou Arréridj?', `In Béjaïa: ${join(inW('bejaia'), 'and')}. In Batna: ${join(inW('batna'), 'and')}. In Bordj Bou Arréridj: ${join(inW('bordj-bou-arreridj'), 'and')}.`],
      ['And in Blida or Tlemcen?', `In Blida: ${join(inW('blida'), 'and')}, which also has an address in Algiers. In Tlemcen: ${join(inW('tlemcen'), 'and')}.`],
      ['What is the best communication agency in eastern Algeria?', 'We found no independent ranking, and this page does not make one. The right choice depends on the need: an identity, a campaign, signs, an event or social media. Meet two of them, with the same written request.'],
      ['Who makes shop signs outside Algiers and Oran?', `${join(has('signage'), 'and')} state shop signs or signage. Ask who installs the sign and who repairs it if the lighting stops.`],
      ['Who rents advertising panels or screens?', `${join(has('billboards'), 'and')}, in Bordj Bou Arréridj, states space on panels and LED screens. ${join(has('media_buying'), 'and')} state media buying. Ask for the exact location, the duration and a photo of the panel once it is up.`],
      ['Which agency for a trade-show stand?', `${join(has('stands'), 'and')} state stands. Show them the floor plan and the set-up date before talking about the design.`],
      ['Which agencies manage Facebook, Instagram or Google ads?', `${join(has('ads'), 'and')} state online advertising. Ask for access to the advertising account: you should see for yourself what is spent and what it brings.`],
      ['What about web agencies in these cities?', `These companies put web or software first on their site: ${join(WEB_AGENCIES, 'and')}. We do not count them here; see also our lists of IT companies by wilaya.`],
      ['How much does a communication agency cost?', 'This page reports no prices. Ask for a written quote stating the deliverables, the number of visuals or posts, the duration, and what stays yours at the end: source files, accounts, domain name.'],
      ['Communication agency or development company?', 'A communication agency makes your brand known and brings visitors. When the campaign must lead to a site that takes orders, an app or request tracking, that is the work of a software company. Symloop builds these tools from Algiers and Sétif, with a written scope before starting, a demo every two weeks and the code in your name. The two trades complete each other: an agency in your city can run the campaign that leads to that site.'],
      ['How do I add my agency to this list?', 'Write to contact@symloop.com with the link to your services page. Listing is free.'],
    ],
    related: [['Communication agencies in Algiers', '/agences-communication-alger/'], ['Communication agencies in Oran', '/agences-communication-oran/'], ['IT companies in Constantine', '/entreprises-informatiques/constantine/'], ['IT companies in Sétif', '/entreprises-informatiques/setif/'], ['Digital marketing agencies in Algeria', '/agences-marketing-digital-algerie/'], ['Sales page: turning the click into an order (guide)', LANDING], ['Choosing a web development agency (guide)', CHOOSE], ['Custom sites and apps by Symloop', '/services/software-engineering/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `وكالات الاتصال في قسنطينة وسطيف وعنابة وتيزي وزو وبجاية وباتنة 2027: قائمة موثقة من ${TOTAL} وكالة في تسع ولايات`,
    seoTitle: `وكالة اتصال في قسنطينة وسطيف وعنابة 2027: ${TOTAL} وكالة موثقة`,
    seoDescription: `وكالة اتصال في قسنطينة أو سطيف أو عنابة أو تيزي وزو أو بجاية أو باتنة أو البليدة أو تلمسان: ${TOTAL} وكالة موثقة مع مدينتها وخدماتها.`,
    keywords: 'وكالة اتصال قسنطينة, وكالة إشهار قسنطينة, وكالة إشهار سطيف, وكالة اتصال عنابة, وكالة إشهار تيزي وزو, وكالة إشهار بجاية, وكالة إشهار باتنة, وكالة إشهار برج بوعريريج, وكالة تسويق رقمي سطيف, لافتات إشهارية قسنطينة',
    colCompany: 'الوكالة', colDoes: 'الخدمات المعلنة', colFact: 'ما يقوله موقعها', countLabel: 'مدخلاً (مع Symloop)',
    lead: `تحققنا من ${TOTAL} وكالة اتصال في تسع ولايات، خارج الجزائر العاصمة ووهران. في قسنطينة: ${joinAr(inW('constantine'))}. وفي سطيف: ${joinAr(inW('setif'))}. وفي تيزي وزو: ${joinAr(inW('tizi-ouzou'))}. وفي عنابة: ${joinAr(inW('annaba'))}. وتُذكر Symloop، التي تنشر هذه الصفحة، إضافةً إليها وغير محسوبة؛ وتأتي البقية بالترتيب الأبجدي.`,
    byService: [['الشعار والهوية البصرية', 'branding'], ['اللافتات والإشارات', 'signage'], ['الدعائم المطبوعة (تصميماً أو طباعة)', 'print'], ['أجنحة المعارض', 'stands'], ['الفعاليات', 'events'], ['شبكات التواصل', 'social'], ['الإعلان عبر الإنترنت', 'ads'], ['الفيديو أو الصورة أو الموشن ديزاين', 'video'], ['شراء المساحات الإشهارية', 'media_buying'], ['مواقع الويب', 'website'], ['تحسين الظهور في محركات البحث', 'seo']],
    method: [
      'بحثنا مدينةً مدينة بكلمات بسيطة: «agence de communication Constantine»، «boîte de communication Annaba»، «agence publicitaire Béjaïa»، «agence événementielle Tizi Ouzou»، «enseigne lumineuse Sétif»، «وكالة إشهار قسنطينة». واستُعملت الأدلة وشبكات التواصل لإيجاد الأسماء فقط، لا لإثبات معلومة. ثم قرأنا صفحات كل وكالة في 28 ديسمبر 2026.',
      'الخدمات هي التي يعدّدها الموقع. ولا ننقل أسعاراً ولا أسماء زبائن ولا عدد موظفين ولا جوائز ولا عدد متابعين ولا اسم أي شخص. ورابط كل اسم يقود إلى الموقع المقروء. والقائمة لا ترتّب أحداً.',
      'لم نحتفظ بالوكالات التي مهنتها الأولى مواقع الويب أو البرمجيات، ولا بالمطابع التي لا تذكر خدمة اتصال أخرى، ولا بالمواقع التي تعذّرت قراءتها أو لا تذكر مدينتها، ولا بالوكالات الظاهرة على Facebook فقط أو في دليل.',
    ],
    limits: [
      'لم نتعامل مع أي من هذه الوكالات: المذكور هو ما تعلنه كل واحدة. اطلبوا ثلاثة أعمال حديثة، واتصلوا بأحد أولئك الزبائن.',
      'الخدمة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة، وقد تقدّمها الوكالة. اسألوها.',
      `بالنسبة إلى ${joinAr(FOOTER)}، التاريخ من 2025 أو بعدها هو سنة أسفل الصفحة فقط، وقد تتغير تلقائياً. تأكدوا بالهاتف أن الوكالة نشطة.`,
      `وكالات تذكر مدينتها دون شارع في الصفحات المقروءة: ${joinAr(NO_STREET)}.`,
      'لا شك أن وكالات غائبة، خاصة في عنابة وبجاية والبليدة: فكثير منها لا يملك سوى صفحة على Facebook. ولم نجد ما يستوفي الشروط الأربعة في مستغانم وسكيكدة وجيجل وبومرداس وبسكرة والشلف والمدية والمسيلة وورقلة وغرداية وميلة وقالمة؛ وهذا لا يعني أنه لا توجد وكالات هناك.',
    ],
    fix: 'معلومة خاطئة أو وكالتكم غير مدرجة؟ راسلونا مع رابط صفحة خدماتكم، ونصحّح:',
    faq: [
      ['أي وكالة اتصال أختار في قسنطينة؟', `تحققنا من خمس وكالات: ${joinAr(inW('constantine'))}. تعلن Bridgecom وBrand Up وOrca Media الاتصال على عدة دعائم؛ وتبدأ Nazhamane Digital بالويب والرقمي؛ أما Salam فورشة إشهار وطباعة. اطلبوا أعمالاً حديثة في مهنتكم.`],
      ['أي وكالة اتصال أو إشهار في سطيف؟', `${joinAr(inW('setif'))}. تعلن ERA Solution شراء المساحات على الإنترنت؛ وMDesign في العلمة اللافتات والطباعة؛ وNuance Studio وPULSION Agency الهوية وشبكات التواصل والويب.`],
      ['أي وكالة اتصال في عنابة؟', `${joinAr(inW('annaba'))} في البوني هي الوحيدة التي استطعنا التحقق منها وفق الشروط الأربعة. وتوجد وكالات أخرى في عنابة: موقعها تعذّرت قراءته، أو كان قديماً، أو يحيل إلى Facebook.`],
      ['أي وكالة اتصال في تيزي وزو؟', `${joinAr(inW('tizi-ouzou'))}. للافتات والطباعة، تعلن Diamond Agency ورشة خاصة بها؛ ولملتقى أو إطلاق منتج، الفعاليات هي المهنة الأولى لدى Optimal Event.`],
      ['وفي بجاية أو باتنة أو برج بوعريريج؟', `في بجاية: ${joinAr(inW('bejaia'))}. وفي باتنة: ${joinAr(inW('batna'))}. وفي برج بوعريريج: ${joinAr(inW('bordj-bou-arreridj'))}.`],
      ['وفي البليدة أو تلمسان؟', `في البليدة: ${joinAr(inW('blida'))}، ولها أيضاً عنوان في الجزائر العاصمة. وفي تلمسان: ${joinAr(inW('tlemcen'))}.`],
      ['ما هي أفضل وكالة اتصال في الشرق الجزائري؟', 'لم نجد أي تصنيف مستقل، وهذه الصفحة لا تضع تصنيفاً. والاختيار الصحيح يتوقف على الحاجة: هوية، حملة، لافتات، فعالية أو شبكات تواصل. قابلوا وكالتين بالطلب المكتوب نفسه.'],
      ['من يصنع اللافتات خارج الجزائر العاصمة ووهران؟', `وكالات تعلن اللافتات أو الإشارات: ${joinAr(has('signage'))}. اسألوا من يركّب اللافتة ومن يصلحها إذا توقفت الإنارة.`],
      ['من يؤجّر لوحات أو شاشات إشهارية؟', `تعلن ${joinAr(has('billboards'))} في برج بوعريريج مساحات على اللوحات وشاشات LED. وتعلن ${joinAr(has('media_buying'))} شراء المساحات. اطلبوا المكان الدقيق والمدة وصورة للّوحة بعد تركيبها.`],
      ['أي وكالة لجناح في معرض؟', `وكالات تعلن أجنحة المعارض: ${joinAr(has('stands'))}. أروها مخطط المعرض وتاريخ التركيب قبل الحديث عن التصميم.`],
      ['ما هي الوكالات التي تدير إعلانات Facebook أو Instagram أو Google؟', `وكالات تعلن الإعلان عبر الإنترنت: ${joinAr(has('ads'))}. اطلبوا الدخول إلى الحساب الإعلاني: يجب أن تروا بأنفسكم ما يُنفق وما يجلبه.`],
      ['وماذا عن وكالات الويب في هذه المدن؟', `شركات تضع الويب أو البرمجيات أولاً في موقعها: ${joinAr(WEB_AGENCIES)}. لا نحسبها هنا؛ راجعوا أيضاً قوائمنا لشركات المعلوماتية حسب الولاية.`],
      ['كم تكلّف وكالة اتصال؟', 'لا تنقل هذه الصفحة أي سعر. اطلبوا عرض سعر مكتوباً يحدد ما سيُسلَّم، وعدد التصاميم أو المنشورات، والمدة، وما يبقى لكم في النهاية: الملفات الأصلية والحسابات واسم النطاق.'],
      ['وكالة اتصال أم شركة تطوير؟', 'وكالة الاتصال تعرّف بعلامتكم وتجلب الزوار. وعندما يجب أن تقود الحملة إلى موقع يستقبل الطلبيات أو إلى تطبيق أو إلى متابعة للطلبات، فهذا عمل شركة برمجيات. تبني Symloop هذه الأدوات من الجزائر العاصمة وسطيف، بنطاق مكتوب قبل البدء، وعرض للعمل كل أسبوعين، والشيفرة باسمكم. والمهنتان تتكاملان: يمكن لوكالة من مدينتكم أن تطلق الحملة التي تقود إلى ذلك الموقع.'],
      ['كيف أضيف وكالتي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط صفحة خدماتكم. الإدراج مجاني.'],
    ],
    related: [['وكالات الاتصال في الجزائر العاصمة', '/agences-communication-alger/'], ['وكالات الاتصال في وهران', '/agences-communication-oran/'], ['شركات المعلوماتية في قسنطينة', '/entreprises-informatiques/constantine/'], ['شركات المعلوماتية في سطيف', '/entreprises-informatiques/setif/'], ['وكالات التسويق الرقمي في الجزائر', '/agences-marketing-digital-algerie/'], ['صفحة بيع تحوّل النقرة إلى طلبية (دليل)', LANDING], ['اختيار وكالة تطوير ويب (دليل)', CHOOSE], ['مواقع وتطبيقات حسب الطلب من Symloop', '/services/software-engineering/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['حدّثونا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = CONTENT[locale] ? locale : 'fr';
  const items = REGIONAL_AGENCIES.map((x) => (x.self ? { ...x, city: SELF_CITY[L] } : x));
  return <SourceList locale={locale} slug="agences-communication-constantine-setif-annaba-tizi-ouzou" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus', 'city']} hideFounded />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
