// /top-entreprises-developpement-application-algerie/ — source page: "Top" list of companies that
// develop applications (mobile and web) in Algeria, with a published rule that includes a delivered
// app anyone can check (store listing under the company's name, or portfolio with a working link).
// FR / EN / AR. Alphabetical, no ranking. Data: src/data/sources/algeria-top-app-developers.js.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList, { CITY_LABELS } from '../components/source/SourceList';
import { APP_DEVS, NO_PROOF, VERIFIED_ON } from '../data/sources/algeria-top-app-developers';

const PROOF_WORD = { fr: 'Application livrée vérifiable : ', en: 'Checkable delivered app: ', ar: 'تطبيق منجز يمكن التحقق منه: ' };
const PT = { fr: { play: 'Google Play', appstore: 'App Store', portfolio: 'portfolio' }, en: { play: 'Google Play', appstore: 'App Store', portfolio: 'portfolio' }, ar: { play: 'Google Play', appstore: 'App Store', portfolio: 'ملف الأعمال' } };
const DEV = { fr: 'page développeur', en: 'developer page', ar: 'صفحة المطوّر' };
const lab = (p, L) => (p.label === 'page développeur' ? DEV[L] : p.label);
const ITEMS = APP_DEVS.map((x) => ({ ...x, note: Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, x.proof.length ? `${x.note[l]} ${PROOF_WORD[l]}${x.proof.map((p) => `${lab(p, l)} (${PT[l][p.type]})`).join(', ')}.` : x.note[l]])) }));
const N = ITEMS.length;
const M = N - 1;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const OTHERS = ITEMS.filter((x) => !x.self);
const builds = (k) => OTHERS.filter((x) => x.services.includes(k)).map((x) => x.name);
const stack = (s) => OTHERS.filter((x) => x.platforms.includes(s)).map((x) => x.name);
const onStore = OTHERS.filter((x) => x.proof.some((p) => p.type !== 'portfolio')).map((x) => x.name);
const CITIES = [...new Set(ITEMS.map((x) => x.city))];
const cityList = (L) => CITIES.map((c) => `${CITY_LABELS[L][c]} (${ITEMS.filter((x) => x.city === c).length})`);

const KIND = {
  fr: { both: 'Applications mobiles et web', mobile: 'Applications mobiles d’abord', web: 'Applications web d’abord' },
  en: { both: 'Mobile and web applications', mobile: 'Mobile apps first', web: 'Web applications first' },
  ar: { both: 'تطبيقات الجوال والويب', mobile: 'تطبيقات الجوال أولاً', web: 'تطبيقات الويب أولاً' },
};
const BUILDS = {
  fr: { android: 'Android', ios: 'iOS', cross_platform: 'multiplateforme', web_app: 'applications web', backend: 'serveur et back-office' },
  en: { android: 'Android', ios: 'iOS', cross_platform: 'cross-platform', web_app: 'web applications', backend: 'server and back office' },
  ar: { android: 'Android', ios: 'iOS', cross_platform: 'متعدد المنصات', web_app: 'تطبيقات الويب', backend: 'الخادم وواجهة الإدارة' },
};
const SELECTION = {
  fr: `Le Top retient ${M} entreprises qui remplissent quatre conditions à la date de vérification : leur propre site s’ouvre et indique une ville en Algérie ; il décrit le développement d’applications mobiles ou web pour des clients ; il montre une activité depuis 2025 ; et au moins une application livrée se vérifie publiquement, sur Google Play ou l’App Store au nom de l’entreprise, ou dans son portfolio avec un lien qui fonctionne. Symloop, qui publie la liste, y figure en plus : elle n’est pas comptée et n’a pas été soumise à la quatrième condition. À l’intérieur du Top, il n’y a pas de classement.`,
  en: `The Top keeps ${M} companies that meet four conditions on the verification date: their own site loads and states a city in Algeria; it describes mobile or web application development for clients; it shows activity since 2025; and at least one delivered app can be checked publicly, on Google Play or the App Store under the company’s name, or in its portfolio with a working link. Symloop, which publishes the list, is listed in addition: it is not counted and was not put through the fourth condition. Inside the Top there is no ranking.`,
  ar: `تحتفظ القائمة بـ ${M} شركات تستوفي أربعة شروط في تاريخ التحقق: موقعها يفتح ويذكر مدينة في الجزائر؛ يصف تطوير تطبيقات الجوال أو الويب للزبائن؛ يُظهر نشاطاً منذ 2025؛ وتطبيق منجز واحد على الأقل يمكن التحقق منه علناً، على Google Play أو App Store باسم الشركة، أو في ملف أعمالها برابط يعمل. وتُذكر Symloop التي تنشر القائمة إضافةً إليها: فهي غير محسوبة ولم تُخضع للشرط الرابع. ولا يوجد ترتيب داخل القائمة.`,
};

const CONTENT = {
  fr: {
    title: `Top entreprises de développement d’application en Algérie 2027 : ${M} sociétés avec des applications livrées vérifiables`,
    seoTitle: `Entreprise développement application Algérie 2027 : Top ${M} sociétés vérifiées (mobile et web)`,
    seoDescription: `Top des entreprises de développement d’application en Algérie en 2027 : ${M} sociétés qui développent des applications mobiles (Android, iOS) et web, retenues sur des critères publiés dont une application livrée vérifiable sur Google Play, l’App Store ou leur portfolio. Vérifié le 29 novembre 2026.`,
    keywords: 'entreprise développement application algérie, entreprise développement application mobile algérie, entreprise pour développer une application, société développement application alger, développeur application algérie, entreprise développement application web algérie, meilleure entreprise développement application algérie, top développeurs application algérie 2027',
    colCompany: 'Entreprise', colDoes: 'Ce qu’elle développe', colFact: 'Ce que son site indique, et l’application vérifiable', countLabel: 'entrées (Symloop comprise)',
    lead: `Les entreprises de développement d’application du Top 2027 en Algérie sont ${M} sociétés qui développent des applications mobiles (Android, iOS) et des applications web pour des clients, retenues sur quatre critères publiés dont une application livrée que chacun peut vérifier. Pour chacune : la ville, ce qu’elle développe, les technologies citées et l’application qui sert de preuve.`,
    byService: [['Android', 'android'], ['iOS', 'ios'], ['Multiplateforme', 'cross_platform'], ['Applications web', 'web_app']],
    method: [
      'Nous avons cherché avec des mots simples (« entreprise développement application Algérie », « société développement application mobile Alger », « développeur application Oran », « شركة تطوير تطبيقات الجزائر ») et repris les sociétés de nos listes existantes. Les faits viennent du site de chaque entreprise ; la preuve est une fiche Google Play ou App Store au nom de l’entreprise, ou une page de son portfolio avec un lien qui fonctionne.',
      'Une fiche de store dont le vendeur est une personne n’a pas servi de preuve. Nous ne reprenons ni prix, ni nombre de téléchargements, d’utilisateurs ou d’employés. Le lien de chaque nom mène à la page lue.',
    ],
    limits: [
      'Ce Top ne mesure ni la qualité, ni la taille : il dit quelles entreprises remplissent des critères vérifiables, dont une application livrée visible. Une application montrée en portfolio ne dit pas quelle part du travail l’entreprise a faite : demandez une démonstration et un contact client avant de choisir.',
      'Plusieurs sites ne s’ouvraient pas à la date de vérification (HelpYotek, InStack, Pixel Creative Agency, Webshore Algeria) ; ils ne figurent pas ici.',
    ],
    fix: 'Votre entreprise remplit les quatre critères et manque ? Écrivez-nous avec le lien de votre site et d’une application livrée, nous l’ajoutons :',
    faq: [
      ['Quelle est la meilleure entreprise pour développer une application en Algérie ?', `Aucun classement indépendant n’existe. Ce Top présente ${M} entreprises vérifiées, chacune avec une application livrée visible : ${join(OTHERS.map((x) => x.name), 'et')}. Le bon choix dépend de l’application (mobile, web, les deux) et de ce que vous voulez posséder à la fin : le code, les comptes des stores, le serveur.`],
      ['Quelles entreprises développent des applications Android et iOS ?', `Android : ${join(builds('android'), 'et')}. iOS : ${join(builds('ios'), 'et')}. Symloop conçoit des applications iOS et Android.`],
      ['Qui développe en Flutter ou en React Native en Algérie ?', `Flutter : ${join(stack('Flutter'), 'et')}. React Native : ${join(stack('React Native'), 'et')}.`],
      ['Qui développe des applications web et des plateformes ?', `${join(builds('web_app'), 'et')} annoncent des applications web.`],
      ['Quelles entreprises publient leurs applications sous leur propre nom sur les stores ?', `${join(onStore, 'et')} ont une fiche ou une page développeur sur Google Play ou l’App Store à leur nom ; les autres montrent leurs applications dans leur portfolio.`],
      ['Où sont-elles installées ?', `${join(cityList('fr'), 'et')}.`],
      ['Pourquoi certaines sociétés connues ne figurent-elles pas dans ce Top ?', `${join(NO_PROOF, 'et')} décrivent le développement d’applications, mais nous n’avons pas trouvé d’application livrée vérifiable à leur nom à la date de vérification. Elles figurent sur nos autres listes.`],
      ['Comment vérifier une entreprise avant de lui confier une application ?', 'Ouvrez une application qu’elle a livrée, sur le store ou dans son portfolio ; demandez à quel nom sont les comptes Google Play et Apple, où est le code et qui le possède ; demandez une version installable sur votre téléphone toutes les deux semaines.'],
      ['Combien coûte le développement d’une application en Algérie ?', 'Cette page ne reprend aucun prix. Le coût dépend des écrans, des plateformes (Android, iOS, web), du serveur et des services reliés (paiement, cartes, notifications). Demandez un périmètre écrit avant le devis.'],
      ['Comment entrer dans ce Top ?', 'Écrivez à contact@symloop.com avec le lien de votre site et d’une application livrée. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Développeurs d’applications mobiles (liste complète)', '/entreprises-developpement-application-mobile-algerie/'], ['Top entreprises informatiques', '/top-entreprises-informatiques-algerie/'], ['Choisir une société de développement mobile', '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/']],
  },
  en: {
    title: `Top app development companies in Algeria 2027: ${M} companies with checkable delivered apps`,
    seoTitle: `App development companies in Algeria 2027: Top ${M} verified (mobile and web)`,
    seoDescription: `Top app development companies in Algeria in 2027: ${M} companies building mobile (Android, iOS) and web applications, selected on published criteria including a delivered app you can check on Google Play, the App Store or their portfolio. Verified on 29 November 2026.`,
    keywords: 'app development company algeria, mobile app development company algeria, app developers algiers, best app development company algeria, web application development algeria, top app developers algeria 2027',
    colCompany: 'Company', colDoes: 'What it builds', colFact: 'What its site states, and the checkable app', countLabel: 'entries (Symloop included)',
    lead: `The Top 2027 app development companies in Algeria are ${M} companies that build mobile (Android, iOS) and web applications for clients, selected on four published criteria including a delivered app anyone can check. For each one: the city, what it builds, the frameworks named and the app that serves as proof.`,
    byService: [['Android', 'android'], ['iOS', 'ios'], ['Cross-platform', 'cross_platform'], ['Web applications', 'web_app']],
    method: [
      'We searched with simple words (“app development company Algeria”, “mobile app development company Algiers”, “app developer Oran”) and re-checked the companies of our existing lists. The facts come from each company’s site; the proof is a Google Play or App Store listing under the company’s name, or a portfolio page with a working link.',
      'A store listing whose seller is a person was not used as proof. We report no prices, download, user or employee counts. Each name links to the page read.',
    ],
    limits: [
      'This Top does not measure quality or size: it says which companies meet verifiable criteria, including a visible delivered app. An app shown in a portfolio does not say how much of the work the company did: ask for a demo and a client contact before choosing.',
      'Several sites did not load on the verification date (HelpYotek, InStack, Pixel Creative Agency, Webshore Algeria); they are not here.',
    ],
    fix: 'Your company meets the four criteria and is missing? Write to us with the link to your site and a delivered app, and we add it:',
    faq: [
      ['What is the best company to develop an app in Algeria?', `No independent ranking exists. This Top presents ${M} verified companies, each with a visible delivered app: ${join(OTHERS.map((x) => x.name), 'and')}. The right choice depends on the app (mobile, web, both) and on what you want to own at the end: the code, the store accounts, the server.`],
      ['Which companies build Android and iOS apps?', `Android: ${join(builds('android'), 'and')}. iOS: ${join(builds('ios'), 'and')}. Symloop builds iOS and Android apps.`],
      ['Who develops in Flutter or React Native in Algeria?', `Flutter: ${join(stack('Flutter'), 'and')}. React Native: ${join(stack('React Native'), 'and')}.`],
      ['Who builds web applications and platforms?', `${join(builds('web_app'), 'and')} announce web applications.`],
      ['Which companies publish apps under their own name on the stores?', `${join(onStore, 'and')} have a listing or developer page on Google Play or the App Store under their name; the others show their apps in their portfolio.`],
      ['Where are they based?', `${join(cityList('en'), 'and')}.`],
      ['Why are some well-known companies not in this Top?', `${join(NO_PROOF, 'and')} describe app development, but we found no checkable delivered app under their name on the verification date. They are on our other lists.`],
      ['How do I check a company before giving it an app?', 'Open an app it delivered, on the store or in its portfolio; ask whose name the Google Play and Apple accounts are in, where the code is and who owns it; ask for a build installable on your phone every two weeks.'],
      ['How much does app development cost in Algeria?', 'This page reports no prices. The cost depends on the screens, platforms (Android, iOS, web), the server and connected services (payment, maps, notifications). Ask for a written scope before the quote.'],
      ['How do I get into this Top?', 'Write to contact@symloop.com with the link to your site and a delivered app. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Mobile app developers (full list)', '/entreprises-developpement-application-mobile-algerie/'], ['Top IT companies', '/top-entreprises-informatiques-algerie/'], ['Choosing a mobile development company', '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/']],
  },
  ar: {
    title: `أفضل شركات تطوير التطبيقات في الجزائر 2027: ${M} شركات بتطبيقات منجزة يمكن التحقق منها`,
    seoTitle: `شركات تطوير التطبيقات في الجزائر 2027: أفضل ${M} شركات موثقة (جوال وويب)`,
    seoDescription: `أفضل شركات تطوير التطبيقات في الجزائر سنة 2027: ${M} شركات تطور تطبيقات الجوال (Android، iOS) والويب، مختارة وفق معايير منشورة منها تطبيق منجز يمكن التحقق منه على Google Play أو App Store أو ملف أعمالها. تم التحقق في 29 نوفمبر 2026.`,
    keywords: 'شركة تطوير تطبيقات الجزائر, شركة برمجة تطبيقات الجوال الجزائر, أفضل شركة تطوير تطبيقات الجزائر, مطور تطبيقات الجزائر, تطوير تطبيقات الويب الجزائر',
    colCompany: 'الشركة', colDoes: 'ما تطوره', colFact: 'ما يذكره موقعها، والتطبيق القابل للتحقق', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `شركات تطوير التطبيقات في قائمة 2027 بالجزائر هي ${M} شركات تطور تطبيقات الجوال (Android، iOS) وتطبيقات الويب للزبائن، مختارة وفق أربعة معايير منشورة منها تطبيق منجز يستطيع أي أحد التحقق منه. لكل واحدة: المدينة، ما تطوره، التقنيات المذكورة والتطبيق الذي يُعتمد دليلاً.`,
    byService: [['Android', 'android'], ['iOS', 'ios'], ['متعدد المنصات', 'cross_platform'], ['تطبيقات الويب', 'web_app']],
    method: [
      'بحثنا بكلمات بسيطة («شركة تطوير تطبيقات الجزائر»، «entreprise développement application Algérie»، «développeur application Oran») وأعدنا التحقق من شركات قوائمنا الحالية. والمعلومات من موقع كل شركة؛ والدليل صفحة على Google Play أو App Store باسم الشركة، أو صفحة من ملف أعمالها برابط يعمل.',
      'لم تُعتمد صفحة متجر بائعها شخص دليلاً. ولا ننقل أي سعر ولا عدد تنزيلات أو مستخدمين أو موظفين. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
    ],
    limits: [
      'لا تقيس هذه القائمة الجودة ولا الحجم: فهي تذكر الشركات التي تستوفي معايير قابلة للتحقق، منها تطبيق منجز ظاهر. والتطبيق المعروض في ملف أعمال لا يبيّن حصة الشركة من العمل: اطلبوا عرضاً تجريبياً ووسيلة اتصال بزبون قبل الاختيار.',
      'عدة مواقع لم تفتح في تاريخ التحقق (HelpYotek و InStack و Pixel Creative Agency و Webshore Algeria)؛ فهي غير مذكورة هنا.',
    ],
    fix: 'شركتكم تستوفي المعايير الأربعة وغير مدرجة؟ راسلونا مع رابط موقعكم وتطبيق منجز، ونضيفها:',
    faq: [
      ['ما هي أفضل شركة لتطوير تطبيق في الجزائر؟', `لا يوجد ترتيب مستقل. تعرض هذه القائمة ${M} شركات موثقة، لكل واحدة تطبيق منجز ظاهر: ${join(OTHERS.map((x) => x.name), 'و')}. والاختيار الصحيح يتوقف على التطبيق (جوال، ويب، كلاهما) وعلى ما تريدون امتلاكه في النهاية: الشيفرة، حسابات المتاجر، الخادم.`],
      ['ما هي الشركات التي تطور تطبيقات Android و iOS؟', `Android: ${join(builds('android'), 'و')}. iOS: ${join(builds('ios'), 'و')}. و Symloop تصمم تطبيقات iOS و Android.`],
      ['من يطور بـ Flutter أو React Native في الجزائر؟', `Flutter: ${join(stack('Flutter'), 'و')}. React Native: ${join(stack('React Native'), 'و')}.`],
      ['من يطور تطبيقات الويب والمنصات؟', `${join(builds('web_app'), 'و')} تعلن تطبيقات الويب.`],
      ['ما هي الشركات التي تنشر تطبيقاتها باسمها في المتاجر؟', `${join(onStore, 'و')} لها صفحة تطبيق أو صفحة مطوّر على Google Play أو App Store باسمها؛ والأخرى تعرض تطبيقاتها في ملف أعمالها.`],
      ['أين توجد؟', `${join(cityList('ar'), 'و')}.`],
      ['لماذا لا تظهر بعض الشركات المعروفة في هذه القائمة؟', `${join(NO_PROOF, 'و')} تصف تطوير التطبيقات، لكننا لم نجد تطبيقاً منجزاً يمكن التحقق منه باسمها في تاريخ التحقق. وهي مذكورة في قوائمنا الأخرى.`],
      ['كيف أتحقق من شركة قبل أن أعهد إليها بتطبيق؟', 'افتحوا تطبيقاً أنجزته، في المتجر أو في ملف أعمالها؛ اسألوا باسم من حسابا Google Play و Apple، وأين الشيفرة ومن يملكها؛ واطلبوا نسخة قابلة للتثبيت على هاتفكم كل أسبوعين.'],
      ['كم يكلف تطوير تطبيق في الجزائر؟', 'لا تنقل هذه الصفحة أي سعر. التكلفة تتوقف على الشاشات، المنصات (Android، iOS، الويب)، الخادم والخدمات المرتبطة (الدفع، الخرائط، الإشعارات). اطلبوا نطاقاً مكتوباً قبل عرض السعر.'],
      ['كيف أدخل هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط موقعكم وتطبيق منجز. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['مطورو تطبيقات الجوال (القائمة الكاملة)', '/entreprises-developpement-application-mobile-algerie/'], ['أفضل شركات المعلوماتية', '/top-entreprises-informatiques-algerie/'], ['اختيار شركة لتطوير الجوال', '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="top-entreprises-developpement-application-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={BUILDS} selectionNote={SELECTION} hideFounded whySymloop />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
