// /top-agences-creation-site-web-algerie/ — source page: "Top" list of website creation agencies in
// Algeria with at least two delivered client sites that open today (portfolio link or footer
// credit). FR / EN / AR. Alphabetical, no ranking. Data: src/data/sources/algeria-top-web-agencies.js.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList, { CITY_LABELS } from '../components/source/SourceList';
import { WEB, NO_PROOF, VERIFIED_ON } from '../data/sources/algeria-top-web-agencies';

const PW = { fr: 'Sites livrés vérifiables : ', en: 'Checkable delivered sites: ', ar: 'مواقع منجزة يمكن التحقق منها: ' };
const ITEMS = WEB.map((x) => ({ ...x, note: Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, x.proof.length ? `${x.note[l]} ${PW[l]}${x.proof.join(', ')}.` : x.note[l]])) }));
const N = ITEMS.length;
const M = N - 1;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const OTHERS = ITEMS.filter((x) => !x.self);
const does = (k) => OTHERS.filter((x) => x.services.includes(k)).map((x) => x.name);
const tool = (t) => OTHERS.filter((x) => x.platforms.includes(t)).map((x) => x.name);
const CITIES = [...new Set(ITEMS.map((x) => x.city))];
const cityList = (L) => CITIES.map((c) => `${CITY_LABELS[L][c]} (${ITEMS.filter((x) => x.city === c).length})`);
const POST = '/blog/creer-un-site-internet-avec-ia-algerie-2027-outil-gratuit-ou-agence-ce-que-vous-obtenez/';
const AGENCY_POST = '/blog/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom/';

const KIND = {
  fr: { custom: 'Sites et plateformes développés sur mesure', wordpress: 'Sites WordPress et WooCommerce', mixed: 'Sites vitrines et boutiques en ligne' },
  en: { custom: 'Custom-built sites and platforms', wordpress: 'WordPress and WooCommerce sites', mixed: 'Showcase sites and online stores' },
  ar: { custom: 'مواقع ومنصات مطورة على المقاس', wordpress: 'مواقع WordPress و WooCommerce', mixed: 'مواقع تعريفية ومتاجر إلكترونية' },
};
const BUILDS = {
  fr: { showcase: 'sites vitrines', ecommerce: 'boutiques en ligne', web_app: 'applications web', wordpress: 'WordPress', custom_code: 'développement sur mesure', redesign: 'refonte', hosting: 'hébergement', seo: 'référencement' },
  en: { showcase: 'showcase sites', ecommerce: 'online stores', web_app: 'web applications', wordpress: 'WordPress', custom_code: 'custom development', redesign: 'redesign', hosting: 'hosting', seo: 'SEO' },
  ar: { showcase: 'مواقع تعريفية', ecommerce: 'متاجر إلكترونية', web_app: 'تطبيقات ويب', wordpress: 'WordPress', custom_code: 'تطوير على المقاس', redesign: 'إعادة التصميم', hosting: 'استضافة', seo: 'تحسين الظهور' },
};
const SELECTION = {
  fr: `Le Top retient ${M} agences qui remplissent quatre conditions à la date de vérification : leur propre site s’ouvre et indique une ville en Algérie ; il décrit la création de sites ou le développement web pour des clients ; il montre une activité depuis 2025 ; et au moins deux sites de clients livrés s’ouvrent aujourd’hui, en lien depuis le portfolio de l’agence ou crédités à l’agence dans le pied de page du site client. Symloop, qui publie la liste, y figure en plus : elle n’est pas comptée et n’a pas été soumise à la quatrième condition. À l’intérieur du Top, il n’y a pas de classement.`,
  en: `The Top keeps ${M} agencies that meet four conditions on the verification date: their own site loads and states a city in Algeria; it describes website creation or web development for clients; it shows activity since 2025; and at least two delivered client sites open today, linked from the agency’s portfolio or credited to the agency in the client site’s footer. Symloop, which publishes the list, is listed in addition: it is not counted and was not put through the fourth condition. Inside the Top there is no ranking.`,
  ar: `تحتفظ القائمة بـ ${M} وكالة تستوفي أربعة شروط في تاريخ التحقق: موقعها يفتح ويذكر مدينة في الجزائر؛ يصف إنشاء المواقع أو تطوير الويب للزبائن؛ يُظهر نشاطاً منذ 2025؛ وموقعان منجزان لزبائن على الأقل يُفتحان اليوم، برابط من ملف أعمال الوكالة أو بذكر الوكالة في تذييل موقع الزبون. وتُذكر Symloop التي تنشر القائمة إضافةً إليها: فهي غير محسوبة ولم تُخضع للشرط الرابع. ولا يوجد ترتيب داخل القائمة.`,
};

const CONTENT = {
  fr: {
    title: `Top agences de création de site web en Algérie 2027 : ${M} agences avec des sites livrés vérifiables`,
    seoTitle: `Agence création site web Algérie 2027 : Top ${M} agences vérifiées (sites livrés)`,
    seoDescription: `Top des agences de création de site web en Algérie en 2027 : ${M} agences à Alger, Oran, Tizi Ouzou, Béjaïa, Constantine et Tlemcen, retenues parce qu’au moins deux sites de leurs clients s’ouvrent aujourd’hui (portfolio ou mention dans le pied de page). Vérifié le 29 novembre 2026.`,
    keywords: 'agence création site web algérie, création site internet algérie, création site web alger, conception site web algérie, développement site web algérie, meilleure agence web algérie, agence web oran, agence web tizi ouzou, top agences web algérie 2027',
    colCompany: 'Agence', colDoes: 'Ce qu’elle réalise', colFact: 'Ce que son site indique, et les sites livrés vérifiables', countLabel: 'entrées (Symloop comprise)',
    lead: `Les agences de création de site web du Top 2027 en Algérie sont ${M} agences dont au moins deux sites de clients livrés s’ouvrent aujourd’hui, à Alger, Oran, Tizi Ouzou, Béjaïa, Constantine et Tlemcen, retenues sur quatre critères publiés plutôt que sur un avis. Pour chacune : la ville, ce qu’elle réalise, les outils cités et les sites livrés que vous pouvez ouvrir vous-même.`,
    byService: [['Sites vitrines', 'showcase'], ['Boutiques en ligne', 'ecommerce'], ['Applications web', 'web_app'], ['Refonte', 'redesign'], ['Hébergement', 'hosting']],
    method: [
      'Nous avons cherché avec des mots simples (« agence création site web Algérie », « création site internet Alger », « agence web Oran », « conception site web Sétif », « تصميم مواقع الويب الجزائر ») et repris les agences de notre liste des agences web. Pour chaque agence, nous avons ouvert les sites de clients liés à son portfolio ou qui la mentionnent dans leur pied de page ; seuls les noms de domaine sont repris.',
      'Les sites personnels n’ont pas servi de preuve. Nous ne reprenons ni prix, ni nombre de projets ou d’employés. Le lien de chaque nom mène à la page lue.',
    ],
    limits: [
      'Un site livré qui s’ouvre ne dit pas sa qualité ni la part du travail faite par l’agence. Ouvrez-les sur votre téléphone, regardez la vitesse et l’arabe, et demandez un contact client avant de choisir.',
      'Pour DWS et Asas Digital, les sites clients sont liés depuis le portfolio sans mention dans leur pied de page ; pour SADEEM Informatique, la seule activité datée depuis 2025 est celle de son blog.',
    ],
    fix: 'Votre agence remplit les quatre critères et manque ? Écrivez-nous avec le lien de votre site et de deux sites clients, nous l’ajoutons :',
    faq: [
      ['Quelle est la meilleure agence de création de site web en Algérie ?', `Aucun classement indépendant n’existe. Ce Top présente ${M} agences vérifiées, chacune avec des sites livrés que vous pouvez ouvrir : ${join(OTHERS.map((x) => x.name), 'et')}. Le bon choix dépend du site (vitrine, boutique, application web) et de ce que vous voulez posséder à la fin : le domaine, le code, l’hébergement.`],
      ['Quelles agences créent des boutiques en ligne ?', `${join(does('ecommerce'), 'et')} annoncent des boutiques en ligne.`],
      ['Quelles agences font du développement sur mesure ?', `${join(does('custom_code').concat(tool('Next.js')).filter((v, i, a) => a.indexOf(v) === i), 'et')} annoncent du développement sur mesure ou en Next.js. Symloop développe des sites et des plateformes sur mesure, avec le code et le domaine au nom du client.`],
      ['Quelles agences travaillent avec WordPress et WooCommerce ?', `${join(tool('WordPress'), 'et')} citent WordPress.`],
      ['Qui s’occupe de l’hébergement et de la refonte ?', `Hébergement : ${join(does('hosting'), 'et')}. Refonte : ${join(does('redesign'), 'et')}.`],
      ['Où sont-elles installées ?', `${join(cityList('fr'), 'et')}.`],
      ['Pourquoi certaines agences connues ne figurent-elles pas dans ce Top ?', `${join(NO_PROOF, 'et')} ont été vérifiées, mais nous n’avons pas pu ouvrir deux sites de clients à leur nom à la date de vérification. Elles figurent sur notre liste des agences web.`],
      ['Outil IA gratuit ou agence pour créer mon site ?', 'Notre guide « Créer un site internet avec l’IA ou un outil gratuit en Algérie » indique, selon ce que votre site doit faire, quand un outil suffit et quand il faut un site sur mesure.'],
      ['Combien coûte la création d’un site web en Algérie ?', 'Cette page ne reprend aucun prix. Le coût dépend du nombre de pages, des langues, de la boutique ou de la réservation, des intégrations et de l’hébergement. Demandez un périmètre écrit et vérifiez que le domaine et le code seront à votre nom.'],
      ['Comment entrer dans ce Top ?', 'Écrivez à contact@symloop.com avec le lien de votre site et de deux sites clients. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Agences web en Algérie (liste complète)', '/agences-web-algerie/'], ['Créer un site avec l’IA ou une agence', POST], ['Choisir une agence de développement web', AGENCY_POST]],
  },
  en: {
    title: `Top website creation agencies in Algeria 2027: ${M} agencies with checkable delivered sites`,
    seoTitle: `Website creation agencies in Algeria 2027: Top ${M} verified (delivered sites)`,
    seoDescription: `Top website creation agencies in Algeria in 2027: ${M} agencies in Algiers, Oran, Tizi Ouzou, Béjaïa, Constantine and Tlemcen, selected because at least two of their clients’ sites open today (portfolio link or footer credit). Verified on 29 November 2026.`,
    keywords: 'website creation agency algeria, web design agency algiers, website development algeria, best web agency algeria, web agency oran, top web agencies algeria 2027',
    colCompany: 'Agency', colDoes: 'What it builds', colFact: 'What its site states, and checkable delivered sites', countLabel: 'entries (Symloop included)',
    lead: `The Top 2027 website creation agencies in Algeria are ${M} agencies with at least two delivered client sites that open today, in Algiers, Oran, Tizi Ouzou, Béjaïa, Constantine and Tlemcen, selected on four published criteria rather than an opinion. For each one: the city, what it builds, the tools named and the delivered sites you can open yourself.`,
    byService: [['Showcase sites', 'showcase'], ['Online stores', 'ecommerce'], ['Web applications', 'web_app'], ['Redesign', 'redesign'], ['Hosting', 'hosting']],
    method: [
      'We searched with simple words (“website creation agency Algeria”, “website creation Algiers”, “web agency Oran”) and re-checked the agencies of our web agencies list. For each agency we opened the client sites linked from its portfolio or naming it in their footer; only domain names are shown.',
      'Personal sites were not used as proof. We report no prices, project or employee counts. Each name links to the page read.',
    ],
    limits: [
      'A delivered site that opens says nothing about its quality or how much of the work the agency did. Open them on your phone, check speed and Arabic, and ask for a client contact before choosing.',
      'For DWS and Asas Digital, the client sites are linked from the portfolio without a footer credit; for SADEEM Informatique, the only activity dated since 2025 is on its blog.',
    ],
    fix: 'Your agency meets the four criteria and is missing? Write to us with the link to your site and two client sites, and we add it:',
    faq: [
      ['What is the best website creation agency in Algeria?', `No independent ranking exists. This Top presents ${M} verified agencies, each with delivered sites you can open: ${join(OTHERS.map((x) => x.name), 'and')}. The right choice depends on the site (showcase, store, web application) and on what you want to own at the end: the domain, the code, the hosting.`],
      ['Which agencies build online stores?', `${join(does('ecommerce'), 'and')} announce online stores.`],
      ['Which agencies do custom development?', `${join(does('custom_code').concat(tool('Next.js')).filter((v, i, a) => a.indexOf(v) === i), 'and')} announce custom development or Next.js. Symloop builds custom sites and platforms, with the code and domain in the client’s name.`],
      ['Which agencies work with WordPress and WooCommerce?', `${join(tool('WordPress'), 'and')} name WordPress.`],
      ['Who handles hosting and redesign?', `Hosting: ${join(does('hosting'), 'and')}. Redesign: ${join(does('redesign'), 'and')}.`],
      ['Where are they based?', `${join(cityList('en'), 'and')}.`],
      ['Why are some well-known agencies not in this Top?', `${join(NO_PROOF, 'and')} were checked, but we could not open two client sites under their name on the verification date. They are on our web agencies list.`],
      ['A free AI tool or an agency to build my site?', 'Our guide “Create a website with AI or a free tool in Algeria” shows, depending on what your site must do, when a tool is enough and when a custom site is needed.'],
      ['How much does a website cost in Algeria?', 'This page reports no prices. The cost depends on the number of pages, languages, store or booking, integrations and hosting. Ask for a written scope and check that the domain and code will be in your name.'],
      ['How do I get into this Top?', 'Write to contact@symloop.com with the link to your site and two client sites. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Web agencies in Algeria (full list)', '/agences-web-algerie/'], ['Create a site with AI or an agency', POST], ['Choosing a web development agency', AGENCY_POST]],
  },
  ar: {
    title: `أفضل وكالات إنشاء المواقع في الجزائر 2027: ${M} وكالة بمواقع منجزة يمكن التحقق منها`,
    seoTitle: `وكالات إنشاء المواقع في الجزائر 2027: أفضل ${M} وكالة موثقة (مواقع منجزة)`,
    seoDescription: `أفضل وكالات إنشاء المواقع في الجزائر سنة 2027: ${M} وكالة في الجزائر العاصمة ووهران وتيزي وزو وبجاية وقسنطينة وتلمسان، مختارة لأن موقعين على الأقل من مواقع زبائنها يُفتحان اليوم (رابط في ملف الأعمال أو ذكر في التذييل). تم التحقق في 29 نوفمبر 2026.`,
    keywords: 'وكالة إنشاء مواقع الجزائر, تصميم مواقع الويب الجزائر, إنشاء موقع إنترنت الجزائر, أفضل وكالة ويب الجزائر',
    colCompany: 'الوكالة', colDoes: 'ما تنجزه', colFact: 'ما يذكره موقعها، والمواقع المنجزة القابلة للتحقق', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `وكالات إنشاء المواقع في قائمة 2027 بالجزائر هي ${M} وكالة لها موقعان منجزان لزبائن على الأقل يُفتحان اليوم، في الجزائر العاصمة ووهران وتيزي وزو وبجاية وقسنطينة وتلمسان، مختارة وفق أربعة معايير منشورة لا وفق رأي. لكل واحدة: المدينة، ما تنجزه، الأدوات المذكورة والمواقع المنجزة التي يمكنكم فتحها بأنفسكم.`,
    byService: [['مواقع تعريفية', 'showcase'], ['متاجر إلكترونية', 'ecommerce'], ['تطبيقات ويب', 'web_app'], ['إعادة التصميم', 'redesign'], ['الاستضافة', 'hosting']],
    method: [
      'بحثنا بكلمات بسيطة («تصميم مواقع الويب الجزائر»، «agence création site web Algérie»، «agence web Oran») وأعدنا التحقق من وكالات قائمتنا لوكالات الويب. ولكل وكالة فتحنا مواقع الزبائن المرتبطة بملف أعمالها أو التي تذكرها في تذييلها؛ ولا تُنقل إلا أسماء النطاقات.',
      'لم تُعتمد المواقع الشخصية دليلاً. ولا ننقل أي سعر ولا عدد مشاريع أو موظفين. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
    ],
    limits: [
      'الموقع المنجز الذي يُفتح لا يبيّن جودته ولا حصة الوكالة من العمل. افتحوه على هاتفكم، وانظروا إلى السرعة والعربية، واطلبوا وسيلة اتصال بزبون قبل الاختيار.',
      'بالنسبة لـ DWS و Asas Digital، مواقع الزبائن مرتبطة من ملف الأعمال دون ذكر في تذييلها؛ وبالنسبة لـ SADEEM Informatique، النشاط الوحيد المؤرخ منذ 2025 هو مدونتها.',
    ],
    fix: 'وكالتكم تستوفي المعايير الأربعة وغير مدرجة؟ راسلونا مع رابط موقعكم وموقعين لزبائن، ونضيفها:',
    faq: [
      ['ما هي أفضل وكالة لإنشاء المواقع في الجزائر؟', `لا يوجد ترتيب مستقل. تعرض هذه القائمة ${M} وكالة موثقة، لكل واحدة مواقع منجزة يمكنكم فتحها: ${join(OTHERS.map((x) => x.name), 'و')}. والاختيار الصحيح يتوقف على الموقع (تعريفي، متجر، تطبيق ويب) وعلى ما تريدون امتلاكه في النهاية: النطاق، الشيفرة، الاستضافة.`],
      ['ما هي الوكالات التي تنشئ المتاجر الإلكترونية؟', `${join(does('ecommerce'), 'و')} تعلن المتاجر الإلكترونية.`],
      ['ما هي الوكالات التي تعمل في التطوير على المقاس؟', `${join(does('custom_code').concat(tool('Next.js')).filter((v, i, a) => a.indexOf(v) === i), 'و')} تعلن التطوير على المقاس أو بـ Next.js. وتطور Symloop مواقع ومنصات على المقاس، والشيفرة والنطاق باسم الزبون.`],
      ['ما هي الوكالات التي تعمل بـ WordPress و WooCommerce؟', `${join(tool('WordPress'), 'و')} تذكر WordPress.`],
      ['من يتكفل بالاستضافة وإعادة التصميم؟', `الاستضافة: ${join(does('hosting'), 'و')}. إعادة التصميم: ${join(does('redesign'), 'و')}.`],
      ['أين توجد؟', `${join(cityList('ar'), 'و')}.`],
      ['لماذا لا تظهر بعض الوكالات المعروفة في هذه القائمة؟', `تم التحقق من ${join(NO_PROOF, 'و')}، لكننا لم نستطع فتح موقعين لزبائن باسمها في تاريخ التحقق. وهي مذكورة في قائمتنا لوكالات الويب.`],
      ['أداة ذكاء اصطناعي مجانية أم وكالة لإنشاء موقعي؟', 'يبيّن دليلنا «إنشاء موقع إنترنت بالذكاء الاصطناعي أو بأداة مجانية في الجزائر»، حسب ما يجب أن يقوم به موقعكم، متى تكفي الأداة ومتى يلزم موقع على المقاس.'],
      ['كم يكلف إنشاء موقع في الجزائر؟', 'لا تنقل هذه الصفحة أي سعر. التكلفة تتوقف على عدد الصفحات، اللغات، المتجر أو الحجز، الربط بالأنظمة والاستضافة. اطلبوا نطاقاً مكتوباً وتأكدوا أن النطاق والشيفرة سيكونان باسمكم.'],
      ['كيف أدخل هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط موقعكم وموقعين لزبائن. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['وكالات الويب في الجزائر (القائمة الكاملة)', '/agences-web-algerie/'], ['إنشاء موقع بالذكاء الاصطناعي أو بوكالة', POST], ['اختيار وكالة لتطوير الويب', AGENCY_POST]],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="top-agences-creation-site-web-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={BUILDS} selectionNote={SELECTION} hideFounded />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
