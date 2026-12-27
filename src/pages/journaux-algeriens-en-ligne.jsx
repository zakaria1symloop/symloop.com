// /journaux-algeriens-en-ligne/ — source page: verified list of Algerian newspapers and their own websites (FR / EN / AR).
// Data: src/data/sources/algerian-newspapers.js. No circulation, audience, price, ranking or opinion on content, and no
// copy of any issue: every link goes to the newspaper's own site. Every count covers the checked titles only; Symloop is
// listed in addition and is not a newspaper.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { NEWSPAPERS, VERIFIED_ON } from '../data/sources/algerian-newspapers';

const BUILD = '/blog/creer-un-journal-en-ligne-algerie-2027-site-d-actualite-magazine-application-redaction/';

const CHECKED = NEWSPAPERS.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const having = (...k) => CHECKED.filter((x) => k.every((y) => x.services.includes(y)));
const count = (...k) => having(...k).length;
const themeCount = (k) => CHECKED.filter((x) => x.focus === k).length;
const inCity = (c) => CHECKED.filter((x) => x.city === c);
const list = (rows, L) => { const n = rows.map((x) => x.names[L]).sort((a, b) => a.localeCompare(b, L)); if (n.length < 2) return n[0]; return L === 'ar' ? `${n.slice(0, -1).join('، ')} و${n[n.length - 1]}` : `${n.slice(0, -1).join(', ')} ${L === 'fr' ? 'et' : 'and'} ${n[n.length - 1]}`; };
const theme = (k, L) => list(CHECKED.filter((x) => x.focus === k), L);
const several = CHECKED.filter((x) => ['ar', 'fr', 'en'].filter((l) => x.services.includes(l)).length > 1);
const outside = CHECKED.filter((x) => x.city && !['alger', 'oran', 'constantine', 'annaba'].includes(x.city));

const THEMES = {
  fr: { builder: 'Construit des sites et des applications (n’est pas un journal)', arabic: 'Journaux d’information en arabe', french: 'Journaux d’information en français', sport: 'Journaux sportifs', economy: 'Journaux économiques' },
  en: { builder: 'Builds websites and apps (not a newspaper)', arabic: 'General newspapers in Arabic', french: 'General newspapers in French', sport: 'Sports papers', economy: 'Business papers' },
  ar: { builder: 'تبني المواقع والتطبيقات (وليست جريدة)', arabic: 'الجرائد الإخبارية بالعربية', french: 'الجرائد الإخبارية بالفرنسية', sport: 'الجرائد الرياضية', economy: 'الجرائد الاقتصادية' },
};
const FUNCTIONS = {
  fr: { build: 'construit des plateformes web et des applications', ar: 'arabe', fr: 'français', en: 'anglais', daily: 'quotidien', weekly: 'hebdomadaire', open: 'numéro imprimé ouvert sans compte', issue: 'numéros imprimés sur le site', account: 'numéro imprimé sur abonnement ou compte', archive: 'anciens numéros', feed: 'flux RSS', app: 'application Android' },
  en: { build: 'builds web platforms and apps', ar: 'Arabic', fr: 'French', en: 'English', daily: 'daily', weekly: 'weekly', open: 'printed issue opens with no account', issue: 'printed issues on the site', account: 'printed issue for subscribers or account holders', archive: 'past issues', feed: 'RSS feed', app: 'Android app' },
  ar: { build: 'تبني منصات ويب وتطبيقات', ar: 'العربية', fr: 'الفرنسية', en: 'الإنجليزية', daily: 'يومية', weekly: 'أسبوعية', open: 'العدد المطبوع يُفتح دون حساب', issue: 'أعداد مطبوعة في الموقع', account: 'العدد المطبوع باشتراك أو حساب', archive: 'أعداد سابقة', feed: 'خلاصة RSS', app: 'تطبيق أندرويد' },
};

const SELECTION = {
  fr: `Nous retenons ${TOTAL} titres qui remplissent quatre conditions sur leur propre site le 27 décembre 2026 : le site s’ouvre en connexion sécurisée ; il dit que le titre est un journal ou propose son numéro imprimé ; il indique son éditeur ou une adresse en Algérie ; il porte un contenu daté de décembre 2026.`,
  en: `We keep ${TOTAL} titles that meet four conditions on their own website on 27 December 2026: the site opens over a secure connection; it says that the title is a newspaper or offers its printed issue; it states its publisher or an address in Algeria; it carries content dated December 2026.`,
  ar: `نحتفظ بـ ${TOTAL} عنواناً تستوفي أربعة شروط في مواقعها الخاصة يوم 27 ديسمبر 2026: يُفتح الموقع باتصال آمن؛ ويقول إن العنوان جريدة أو يعرض عدده المطبوع؛ ويذكر الناشر أو عنواناً في الجزائر؛ وفيه محتوى مؤرخ في ديسمبر 2026.`,
};
const ORDER = {
  fr: 'Symloop, qui publie cette page, y figure en plus, sur la première ligne : c’est une société de logiciel, pas un journal, et elle n’est pas comptée. Aucun de ces journaux n’a commandé ni relu cette page. Les titres suivent par ordre alphabétique, sans note ni classement.',
  en: 'Symloop, which publishes this page, is listed in addition, on the first line: it is a software company, not a newspaper, and is not counted. None of these newspapers ordered or reviewed this page. The titles follow in alphabetical order, with no score and no ranking.',
  ar: 'تُذكر Symloop التي تنشر هذه الصفحة إضافةً في السطر الأول: فهي شركة برمجيات وليست جريدة، وغير محسوبة. ولم تطلب أي من هذه الجرائد هذه الصفحة ولم تراجعها. وتتبعها العناوين بالترتيب الأبجدي، دون تنقيط ولا تصنيف.',
};

// what the reading of these sites teaches to somebody who publishes a newspaper
const CHOICE = {
  fr: {
    title: 'Vous publiez un journal ? Cinq points à regarder sur votre propre site',
    intro: 'Lire ces sites l’un après l’autre fait apparaître les mêmes questions. Ces conseils viennent de nous, pas des journaux de la liste.',
    points: [
      ['Dites qui publie', 'Le nom de l’éditeur et l’adresse, sur une page facile à trouver. Un lecteur, un annonceur ou un moteur de recherche les cherche pour savoir à qui il a affaire.'],
      ['Le PDF ne remplace pas la page', 'Un numéro en PDF se lit mal sur un téléphone et se partage mal, article par article. Gardez-le pour les fidèles, et donnez à chaque article sa propre page.'],
      ['Une date écrite sur le numéro', 'Affichez la date du dernier numéro à côté du lien. « Télécharger » sans date oblige à ouvrir le fichier pour savoir s’il est du jour.'],
      ['Deux langues, deux vraies éditions', 'Un menu en français devant des articles anciens déçoit le lecteur. Mieux vaut peu d’articles, mais à jour, dans la seconde langue.'],
      ['Un flux qui répond', 'Le flux RSS sert aux applications, aux lecteurs d’actualité et à vos propres alertes. Ouvrez son adresse vous-même : elle doit montrer les derniers articles.'],
    ],
    link: ['Créer un journal en ligne en Algérie : le guide complet', BUILD],
    faq: ['Qui peut créer le site ou l’application d’un journal en Algérie ?', 'Une société de développement, sur un périmètre écrit. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des plateformes web, des applications iOS et Android et des logiciels sur mesure. Le code et les comptes sont au nom du client, avec une démonstration toutes les deux semaines.'],
  },
  en: {
    title: 'Do you publish a newspaper? Five things to look at on your own site',
    intro: 'Reading these sites one after the other brings up the same questions. The advice is ours, not that of the newspapers on the list.',
    points: [
      ['Say who publishes', 'The publisher’s name and address, on a page that is easy to find. A reader, an advertiser or a search engine looks for them to know who they are dealing with.'],
      ['The PDF does not replace the page', 'A PDF issue is hard to read on a phone and hard to share article by article. Keep it for the faithful, and give each article its own page.'],
      ['A date written on the issue', 'Show the date of the newest issue next to the link. “Download” with no date forces people to open the file to know whether it is today’s.'],
      ['Two languages, two real editions', 'A French menu in front of old articles disappoints the reader. A few articles that are up to date are better in the second language.'],
      ['A feed that answers', 'The RSS feed serves apps, news readers and your own alerts. Open its address yourself: it must show the latest articles.'],
    ],
    link: ['Create an online newspaper in Algeria: the full guide', BUILD],
    faq: ['Who can build a newspaper’s website or app in Algeria?', 'A development company, on a written scope. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds web platforms, iOS and Android apps and custom software. The code and accounts are in the client’s name, with a demo every two weeks.'],
  },
  ar: {
    title: 'هل تنشرون جريدة؟ خمس نقاط تراجعونها في موقعكم',
    intro: 'قراءة هذه المواقع واحداً بعد الآخر تُظهر الأسئلة نفسها. وهذه نصائح منا، وليست من الجرائد المذكورة في القائمة.',
    points: [
      ['اذكروا من ينشر', 'اسم الناشر والعنوان، في صفحة يسهل العثور عليها. فالقارئ والمعلن ومحرك البحث يبحثون عنهما لمعرفة من يتعاملون معه.'],
      ['ملف PDF لا يعوض الصفحة', 'يصعب قراءة عدد بصيغة PDF على الهاتف، ويصعب تقاسمه مقالاً بمقال. احتفظوا به للأوفياء، وأعطوا كل مقال صفحته الخاصة.'],
      ['تاريخ مكتوب على العدد', 'أظهروا تاريخ آخر عدد بجانب الرابط. فزر «تحميل» دون تاريخ يجبر القارئ على فتح الملف ليعرف هل هو عدد اليوم.'],
      ['لغتان تعني طبعتين حقيقيتين', 'قائمة بالفرنسية أمام مقالات قديمة تخيّب القارئ. والأفضل مقالات قليلة لكنها محيّنة في اللغة الثانية.'],
      ['خلاصة تستجيب', 'تفيد خلاصة RSS التطبيقات وقارئات الأخبار وتنبيهاتكم الخاصة. افتحوا عنوانها بأنفسكم: يجب أن تُظهر آخر المقالات.'],
    ],
    link: ['إنشاء جريدة إلكترونية في الجزائر: الدليل الكامل', BUILD],
    faq: ['من يستطيع إنشاء موقع أو تطبيق جريدة في الجزائر؟', 'شركة تطوير، على أساس نطاق مكتوب. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع، وتبني منصات ويب وتطبيقات iOS وأندرويد وبرمجيات على المقاس. الكود والحسابات باسم الزبون، مع عرض كل أسبوعين.'],
  },
};

const CONTENT = {
  fr: {
    title: 'Journaux algériens en ligne (2027) : sites officiels, langues et numéros en PDF',
    seoTitle: `Journaux algériens en ligne 2027 : ${TOTAL} sites et PDF`,
    seoDescription: `Journaux algériens en français et en arabe : ${TOTAL} titres avec leur site officiel, leurs langues et l’accès au numéro imprimé en PDF. Presse générale, sport, économie. Vérifié le 27 décembre 2026.`,
    keywords: 'journaux algériens, journaux algériens en ligne, journaux algériens en français, journaux algériens en arabe, journaux algériens pdf, presse algérienne, quotidien algérien, journal algérien, الجرائد الجزائرية',
    colCompany: 'Journal', colDoes: 'Langues et accès', colFact: 'Relevé sur son site', countLabel: `lignes : ${TOTAL} journaux vérifiés et Symloop`,
    lead: `Les journaux algériens se lisent sur leurs propres sites : cette page en relie ${TOTAL}, dont ${themeCount('arabic')} journaux d’information en arabe, ${themeCount('french')} en français, ${themeCount('sport')} journaux sportifs et ${themeCount('economy')} journaux économiques. ${count('open')} laissent ouvrir leur numéro imprimé sans demander de compte. Chaque site a été lu le 27 décembre 2026.`,
    byService: [['Numéro imprimé ouvert sans compte', 'open'], ['Numéro imprimé sur abonnement ou compte', 'account'], ['Édition en anglais', 'en'], ['Hebdomadaires', 'weekly'], ['Application Android', 'app'], ['Flux RSS qui a répondu', 'feed']],
    groupTitle: 'Par langue et par sujet',
    method: ['Nous avons cherché les titres en arabe, en français et en anglais, puis ouvert le site de chacun, et lu sa page d’accueil, sa page de contact ou ses mentions. Une langue n’est notée que si l’édition porte de vrais articles ou un numéro. Quand le site n’écrit pas son nom en lettres latines, l’orthographe latine est la nôtre.', 'Ont été écartés la presse uniquement en ligne, les radios, les télévisions, les magazines, les agences et les sites qui republient les numéros des autres. Nous avons testé près de 200 adresses.'],
    limits: ['Une absence ne dit rien du journal. Ennahar et Compétition, par exemple, sont actifs, mais nous n’avons pas trouvé l’éditeur ou l’adresse sur les pages lues. Les sites de L’Expression, de La Nouvelle République, du Quotidien d’Oran, du Courrier d’Algérie et de Reporters n’ont pas pu être lus ce jour-là avec notre méthode.', 'L’accès au numéro imprimé peut changer d’un jour à l’autre. Plusieurs sites d’un même hébergeur n’ont pas répondu à notre demande de flux RSS : l’absence de flux dans le tableau ne prouve pas qu’il n’existe pas. Nous ne donnons ni tirage, ni audience, ni avis sur le contenu, et nous ne copions aucun numéro.'],
    fix: 'Votre journal manque, ou une information a changé ? Écrivez-nous avec le lien de la page :',
    faq: [
      ['Quels sont les journaux algériens en français ?', `Journaux d’information en français de cette liste : ${theme('french', 'fr')}. S’y ajoutent des titres spécialisés en français, comme ${list(CHECKED.filter((x) => ['sport', 'economy'].includes(x.focus) && x.services[0] === 'fr'), 'fr')}.`],
      ['Quels sont les journaux algériens en arabe ?', `Journaux d’information en arabe de cette liste : ${theme('arabic', 'fr')}.`],
      ['Où lire les journaux algériens en PDF ?', `Sur le site de chaque journal. Le 27 décembre 2026, ${count('open')} titres laissaient ouvrir leur numéro imprimé sans demander de compte, par exemple ${list(['el-djoumhouria', 'ech-chaab', 'le-jeune-independant', 'le-carrefour-dalgerie', 'echorouk'].map((i) => CHECKED.find((x) => x.id === i)), 'fr')}. Le tableau donne le lien et l’accès de chacun.`],
      ['Quels journaux réservent leur PDF aux abonnés ?', `${list(having('account'), 'fr')} : leur site propose le numéro imprimé aux abonnés ou aux titulaires d’un compte.`],
      ['Quels sont les journaux sportifs algériens ?', `${theme('sport', 'fr')}. Compétition est aussi un titre actif, absent du tableau parce que nous n’avons trouvé ni éditeur ni adresse sur les pages lues.`],
      ['Quels journaux algériens parlent d’économie ?', `${theme('economy', 'fr')}.`],
      ['Existe-t-il un journal algérien en anglais ?', `Aucun titre de cette liste n’est uniquement en anglais, mais ${list(having('en'), 'fr')} ont une édition en anglais avec de vrais articles.`],
      ['Quels journaux sont publiés à Oran, à Constantine et à Annaba ?', `D’après l’adresse écrite sur leur site : à Oran, ${list(inCity('oran'), 'fr')} ; à Constantine, ${list(inCity('constantine'), 'fr')} ; à Annaba, ${list(inCity('annaba'), 'fr')}.`],
      ['Quels journaux ont plusieurs langues ?', `${several.length} titres : ${list(several, 'fr')}.`],
      ['Pourquoi Ennahar ou L’Expression ne sont-ils pas dans le tableau ?', 'À cause de notre règle, pas du journal. Sur le site d’Ennahar, nous n’avons pas trouvé l’éditeur ou l’adresse. Celui de L’Expression protège l’accès par une vérification que nous ne contournons pas.'],
    ],
    related: [['Créer un journal en ligne en Algérie', BUILD], ['Sites algériens par usage', '/sites-algeriens/'], ['Applications algériennes', '/applications-algeriennes/'], ['Agences web en Algérie', '/agences-web-algerie/'], ['Agences de communication à Alger', '/agences-communication-alger/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: 'Algerian newspapers online (2027): official websites, languages and PDF issues',
    seoTitle: `Algerian newspapers online 2027: ${TOTAL} websites and PDF`,
    seoDescription: `Algerian newspapers in French and Arabic: ${TOTAL} titles with their official website, languages and access to the printed issue in PDF. General news, sport, business. Checked on 27 December 2026.`,
    keywords: 'Algerian newspapers, Algerian newspapers online, Algerian newspapers in French, Algerian newspapers in Arabic, Algeria newspapers PDF, Algerian press, Algerian daily, journaux algériens, الجرائد الجزائرية',
    colCompany: 'Newspaper', colDoes: 'Languages and access', colFact: 'Read on its site', countLabel: `rows: ${TOTAL} newspapers checked, plus Symloop`,
    lead: `Algerian newspapers can be read on their own websites: this page links ${TOTAL} of them, including ${themeCount('arabic')} general newspapers in Arabic, ${themeCount('french')} in French, ${themeCount('sport')} sports papers and ${themeCount('economy')} business papers. ${count('open')} let you open their printed issue with no account asked. Each site was read on 27 December 2026.`,
    byService: [['Printed issue opens with no account', 'open'], ['Printed issue for subscribers or account holders', 'account'], ['English edition', 'en'], ['Weeklies', 'weekly'], ['Android app', 'app'], ['RSS feed that answered', 'feed']],
    groupTitle: 'By language and subject',
    method: ['We searched for titles in Arabic, French and English, then opened each one’s website and read its home page, its contact page or its legal notice. A language is noted only if the edition carries real articles or an issue. When the site does not write its name in Latin letters, the Latin spelling is ours.', 'Left out: online-only media, radio, television, magazines, agencies and sites that republish other people’s issues. We tested nearly 200 addresses.'],
    limits: ['Being absent says nothing about a newspaper. Ennahar and Compétition, for example, are active, but we did not find the publisher or the address on the pages we read. The sites of L’Expression, La Nouvelle République, Le Quotidien d’Oran, Le Courrier d’Algérie and Reporters could not be read that day with our method.', 'Access to the printed issue can change from one day to the next. Several sites on one same host did not answer our request for an RSS feed: a feed missing from the table is no proof that it does not exist. We give no circulation, no audience and no opinion on content, and we copy no issue.'],
    fix: 'Is your newspaper missing, or has something changed? Write to us with the link to the page:',
    faq: [
      ['Which Algerian newspapers are in French?', `General newspapers in French on this list: ${theme('french', 'en')}. There are also specialised titles in French, such as ${list(CHECKED.filter((x) => ['sport', 'economy'].includes(x.focus) && x.services[0] === 'fr'), 'en')}.`],
      ['Which Algerian newspapers are in Arabic?', `General newspapers in Arabic on this list: ${theme('arabic', 'en')}.`],
      ['Where can I read Algerian newspapers in PDF?', `On each newspaper’s own site. On 27 December 2026, ${count('open')} titles let you open their printed issue with no account asked, for example ${list(['el-djoumhouria', 'ech-chaab', 'le-jeune-independant', 'le-carrefour-dalgerie', 'echorouk'].map((i) => CHECKED.find((x) => x.id === i)), 'en')}. The table gives the link and the access for each one.`],
      ['Which newspapers keep their PDF for subscribers?', `${list(having('account'), 'en')}: their site offers the printed issue to subscribers or account holders.`],
      ['Which are the Algerian sports newspapers?', `${theme('sport', 'en')}. Compétition is also an active title, missing from the table because we found neither publisher nor address on the pages we read.`],
      ['Which Algerian newspapers cover business?', `${theme('economy', 'en')}.`],
      ['Is there an Algerian newspaper in English?', `No title on this list is in English only, but ${list(having('en'), 'en')} have an English edition with real articles.`],
      ['Which newspapers are published in Oran, Constantine and Annaba?', `According to the address written on their site: in Oran, ${list(inCity('oran'), 'en')}; in Constantine, ${list(inCity('constantine'), 'en')}; in Annaba, ${list(inCity('annaba'), 'en')}.`],
      ['Which newspapers have several languages?', `${several.length} titles: ${list(several, 'en')}.`],
      ['Why are Ennahar and L’Expression not in the table?', 'Because of our rule, not because of the newspaper. On Ennahar’s site we did not find the publisher or the address. L’Expression’s site protects access with a check that we do not get around.'],
    ],
    related: [['Create an online newspaper in Algeria', BUILD], ['Algerian websites by use', '/sites-algeriens/'], ['Algerian apps', '/applications-algeriennes/'], ['Web agencies in Algeria', '/agences-web-algerie/'], ['Communication agencies in Algiers', '/agences-communication-alger/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: 'الجرائد الجزائرية على الإنترنت (2027): المواقع الرسمية واللغات ونسخ PDF',
    seoTitle: `الجرائد الجزائرية 2027: ${TOTAL} موقعاً ونسخ PDF`,
    seoDescription: `الجرائد الجزائرية اليومية بالعربية والفرنسية: ${TOTAL} عنواناً مع الموقع الرسمي واللغات وطريقة فتح العدد المطبوع PDF. أخبار عامة ورياضة واقتصاد. تم التحقق في 27 ديسمبر 2026.`,
    keywords: 'الجرائد الجزائرية, الصحف الجزائرية, الجرائد الجزائرية اليومية, الصحف الجزائرية اليومية pdf, الجرائد الجزائرية باللغة العربية, جرائد جزائرية pdf, جريدة جزائرية, مواقع الجرائد الجزائرية, journaux algériens',
    colCompany: 'الجريدة', colDoes: 'اللغات وطريقة القراءة', colFact: 'ما ورد في موقعها', countLabel: `سطراً: ${TOTAL} جريدة تم التحقق منها، إضافة إلى Symloop`,
    lead: `تُقرأ الجرائد الجزائرية في مواقعها الخاصة: تربطكم هذه الصفحة بـ ${TOTAL} منها. الجرائد الإخبارية بالعربية: ${themeCount('arabic')}، وبالفرنسية: ${themeCount('french')}، والرياضية: ${themeCount('sport')}، والاقتصادية: ${themeCount('economy')}. وعدد الجرائد التي يُفتح عددها المطبوع دون طلب حساب: ${count('open')}. قرأنا كل موقع يوم 27 ديسمبر 2026.`,
    byService: [['العدد المطبوع يُفتح دون حساب', 'open'], ['العدد المطبوع باشتراك أو حساب', 'account'], ['طبعة بالإنجليزية', 'en'], ['الأسبوعيات', 'weekly'], ['تطبيق أندرويد', 'app'], ['خلاصة RSS استجابت', 'feed']],
    groupTitle: 'حسب اللغة والموضوع',
    method: ['بحثنا عن العناوين بالعربية والفرنسية والإنجليزية، ثم فتحنا موقع كل واحد وقرأنا صفحته الرئيسية وصفحة الاتصال أو البيانات القانونية. ولا تُسجَّل لغة إلا إذا كانت الطبعة تحمل مقالات حقيقية أو عدداً. وحين لا يكتب الموقع اسمه بالحروف اللاتينية، فالكتابة اللاتينية في النسختين الفرنسية والإنجليزية من عندنا.', 'استُبعدت الصحافة الإلكترونية فقط، والإذاعات والقنوات والمجلات والوكالات، والمواقع التي تعيد نشر أعداد غيرها. وقد جرّبنا ما يقارب 200 عنوان.'],
    limits: ['غياب جريدة عن الجدول لا يقول شيئاً عنها. فجريدتا النهار وCompétition مثلاً نشطتان، لكننا لم نجد الناشر أو العنوان في الصفحات التي قرأناها. أما مواقع L’Expression وLa Nouvelle République وLe Quotidien d’Oran وLe Courrier d’Algérie وReporters فلم نتمكن من قراءتها ذلك اليوم بطريقتنا.', 'قد تتغير طريقة فتح العدد المطبوع من يوم إلى آخر. ولم تستجب عدة مواقع لدى المستضيف نفسه لطلب خلاصة RSS: فغيابها في الجدول لا يثبت أنها غير موجودة. ولا نذكر عدد النسخ ولا عدد القراء ولا رأياً في المحتوى، ولا ننسخ أي عدد.'],
    fix: 'تنقص جريدتكم، أو تغيّرت معلومة؟ راسلونا مع رابط الصفحة:',
    faq: [
      ['ما هي الجرائد الجزائرية باللغة العربية؟', `الجرائد الإخبارية بالعربية في هذه القائمة: ${theme('arabic', 'ar')}.`],
      ['ما هي الجرائد الجزائرية بالفرنسية؟', `الجرائد الإخبارية بالفرنسية في هذه القائمة: ${theme('french', 'ar')}. وهناك عناوين متخصصة بالفرنسية: ${list(CHECKED.filter((x) => ['sport', 'economy'].includes(x.focus) && x.services[0] === 'fr'), 'ar')}.`],
      ['أين أقرأ الجرائد الجزائرية اليومية PDF؟', `في موقع كل جريدة. يوم 27 ديسمبر 2026 بلغ عدد الجرائد التي يُفتح عددها المطبوع دون طلب حساب ${count('open')}، ومنها: ${list(['el-djoumhouria', 'ech-chaab', 'el-massar-el-arabi', 'el-maouid-el-yaoumi', 'echorouk'].map((i) => CHECKED.find((x) => x.id === i)), 'ar')}. ويعطي الجدول الرابط وطريقة القراءة لكل واحدة.`],
      ['ما هي الجرائد التي تخصص نسخة PDF للمشتركين؟', `${list(having('account'), 'ar')}: تعرض مواقعها العدد المطبوع للمشتركين أو لأصحاب الحسابات.`],
      ['ما هي الجرائد الرياضية الجزائرية؟', `${theme('sport', 'ar')}. وجريدة Compétition نشطة أيضاً، وهي غائبة عن الجدول لأننا لم نجد الناشر ولا العنوان في الصفحات التي قرأناها.`],
      ['ما هي الجرائد الاقتصادية الجزائرية؟', `${theme('economy', 'ar')}.`],
      ['هل توجد جريدة جزائرية بالإنجليزية؟', `لا يوجد في هذه القائمة عنوان بالإنجليزية فقط، لكن هذه الجرائد لها طبعة إنجليزية بمقالات حقيقية: ${list(having('en'), 'ar')}.`],
      ['ما هي الجرائد التي تصدر في وهران وقسنطينة وعنابة؟', `حسب العنوان المكتوب في مواقعها: في وهران: ${list(inCity('oran'), 'ar')}؛ وفي قسنطينة: ${list(inCity('constantine'), 'ar')}؛ وفي عنابة: ${list(inCity('annaba'), 'ar')}.`],
      ['ما هي الجرائد التي تصدر في الجنوب والولايات الأخرى؟', `حسب العنوان المكتوب في مواقعها، خارج الجزائر العاصمة ووهران وقسنطينة وعنابة: ${list(outside, 'ar')}.`],
      ['لماذا لا تظهر جريدة النهار في الجدول؟', 'بسبب قاعدتنا، لا بسبب الجريدة: لم نجد الناشر أو العنوان في صفحات موقعها التي قرأناها.'],
    ],
    related: [['إنشاء جريدة إلكترونية في الجزائر', BUILD], ['مواقع جزائرية حسب الاستعمال', '/sites-algeriens/'], ['تطبيقات جزائرية', '/applications-algeriennes/'], ['وكالات الويب في الجزائر', '/agences-web-algerie/'], ['وكالات الاتصال في الجزائر العاصمة', '/agences-communication-alger/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const items = NEWSPAPERS
    .map((x) => (x.self ? x : { ...x, name: x.names[L] }))
    .sort((a, b) => a.name.localeCompare(b.name, L));
  return <SourceList locale={locale} slug="journaux-algeriens-en-ligne" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} focusLabels={THEMES} serviceLabels={FUNCTIONS} selectionNote={SELECTION} orderNote={ORDER} itemType="Newspaper" wrapNames hideFounded checks={CHOICE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
