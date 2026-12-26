// /financement-startup-algerie/ — source page: verified list of the bodies, funds and programmes that finance or
// support startups and small companies in Algeria (FR / EN / AR). Data: src/data/sources/algeria-startup-funding.js.
// Incubators are on /incubateurs-algerie/. No amount, rate, share of capital or legal condition is stated, and
// nothing here is financial advice. Every count covers the checked entries only; Symloop is listed in addition.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { FUNDING, VERIFIED_ON } from '../data/sources/algeria-startup-funding';

const SAAS_IDEA = '/blog/idee-de-saas-algerie-2027-micro-saas-ia-quinze-idees-par-metier-tester-avant-de-construire/';
const APP_IDEA = '/blog/idee-d-application-mobile-algerie-2027-seize-problemes-a-resoudre-tester-avant-de-developper/';
const PLATFORM = '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/';

const CHECKED = FUNDING.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const having = (k) => CHECKED.filter((x) => x.services.includes(k));
const count = (k) => having(k).length;
const list = (rows, L) => { const n = rows.map((x) => x.names[L]); if (n.length < 2) return n[0]; return L === 'ar' ? `${n.slice(0, -1).join('، ')} و${n[n.length - 1]}` : `${n.slice(0, -1).join(', ')} ${L === 'fr' ? 'et' : 'and'} ${n[n.length - 1]}`; };
const withKey = (k, L) => list(having(k), L);
const theme = (k, L) => list(CHECKED.filter((x) => x.focus === k), L);

const THEMES = {
  fr: { builder: 'Construit le produit (ne finance pas)', label: 'Label', equity: 'Fonds et sociétés qui entrent au capital', agency: 'Agences publiques', guarantee: 'Garantie des crédits', bank: 'Banques', leasing: 'Leasing', market: 'Financement participatif et bourse', protect: 'Propriété intellectuelle et recherche', prize: 'Prix' },
  en: { builder: 'Builds the product (does not finance)', label: 'Label', equity: 'Funds and companies that take equity', agency: 'Public agencies', guarantee: 'Credit guarantee', bank: 'Banks', leasing: 'Leasing', market: 'Crowdfunding and stock exchange', protect: 'Intellectual property and research', prize: 'Prize' },
  ar: { builder: 'تبني المنتج (ولا تموّل)', label: 'الوسم', equity: 'صناديق وشركات تدخل في رأس المال', agency: 'وكالات عمومية', guarantee: 'ضمان القروض', bank: 'البنوك', leasing: 'الإيجار المالي', market: 'التمويل التشاركي والبورصة', protect: 'الملكية الفكرية والبحث', prize: 'جائزة' },
};
const FUNCTIONS = {
  fr: { build: 'construit l’application ou la plateforme', label: 'label', equity: 'entrée au capital', loan: 'prêt ou financement bancaire', guarantee: 'garantie de crédit', leasing: 'leasing', crowdfunding: 'financement participatif', listing: 'cotation en bourse', prize: 'prix', ip: 'propriété intellectuelle', prototype: 'aide au prototype', online: 'demande en ligne', to_startup: 'cite les startups', to_project: 'projets innovants ou en démarrage', to_sme: 'PME', to_micro: 'micro-entreprises et jeunes promoteurs' },
  en: { build: 'builds the app or platform', label: 'label', equity: 'equity stake', loan: 'loan or bank financing', guarantee: 'credit guarantee', leasing: 'leasing', crowdfunding: 'crowdfunding', listing: 'stock exchange listing', prize: 'prize', ip: 'intellectual property', prototype: 'help with the prototype', online: 'online request', to_startup: 'names startups', to_project: 'innovative or starting projects', to_sme: 'SMEs', to_micro: 'micro-enterprises and young entrepreneurs' },
  ar: { build: 'تبني التطبيق أو المنصة', label: 'وسم', equity: 'دخول في رأس المال', loan: 'قرض أو تمويل بنكي', guarantee: 'ضمان القرض', leasing: 'إيجار مالي', crowdfunding: 'تمويل تشاركي', listing: 'إدراج في البورصة', prize: 'جائزة', ip: 'ملكية فكرية', prototype: 'مساعدة في النموذج الأولي', online: 'طلب عبر الإنترنت', to_startup: 'تذكر المؤسسات الناشئة', to_project: 'مشاريع مبتكرة أو في بدايتها', to_sme: 'مؤسسات صغيرة ومتوسطة', to_micro: 'مؤسسات مصغرة ومقاولون شباب' },
};
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const BY_FUNCTION = ['to_startup', 'to_project', 'to_sme', 'to_micro', 'online'];
const byFunction = (L) => BY_FUNCTION.map((k) => [cap(FUNCTIONS[L][k]), k]);

const SELECTION = {
  fr: `Nous retenons ${TOTAL} entrées qui remplissent quatre conditions le 26 décembre 2026 : une page propre, ou une page du site de l’organisme, s’ouvre en connexion sécurisée ; elle dit que l’organisme finance, garantit un crédit, ouvre un marché, remet un prix, ou délivre un label ou une protection ; elle s’adresse par écrit à des startups, des projets innovants, des petites entreprises ou de jeunes promoteurs en Algérie ; l’organisme est nommé.`,
  en: `We keep ${TOTAL} entries that meet four conditions on 26 December 2026: a page of their own, or a page on the body’s site, opens over a secure connection; it says that the body finances, guarantees a credit, opens a market, awards a prize, or gives a label or a protection; it addresses in writing startups, innovative projects, small companies or young entrepreneurs in Algeria; the body is named.`,
  ar: `نحتفظ بـ ${TOTAL} مدخلاً تستوفي أربعة شروط في 26 ديسمبر 2026: لها صفحة خاصة، أو صفحة في موقع الهيئة، تُفتح باتصال آمن؛ وتقول الصفحة إن الهيئة تموّل أو تضمن قرضاً أو تفتح سوقاً أو تمنح جائزة أو وسماً أو حماية؛ وتخاطب كتابةً مؤسسات ناشئة أو مشاريع مبتكرة أو مؤسسات صغيرة أو مقاولين شباباً في الجزائر؛ والهيئة مذكورة بالاسم.`,
};
const ORDER = {
  fr: 'Symloop, qui publie cette page, y figure en plus, sur la première ligne : c’est une société de logiciel, elle ne finance personne et n’est pas comptée. Aucun de ces organismes n’a commandé ni relu cette page. Les autres suivent par ordre alphabétique, sans note ni classement.',
  en: 'Symloop, which publishes this page, is listed in addition, on the first line: it is a software company, finances nobody and is not counted. None of these bodies ordered or reviewed this page. The others follow in alphabetical order, with no score and no ranking.',
  ar: 'تُذكر Symloop التي تنشر هذه الصفحة إضافةً في السطر الأول: فهي شركة برمجيات، لا تموّل أحداً، وغير محسوبة. ولم تطلب أي من هذه الهيئات هذه الصفحة ولم تراجعها. وتتبعها الهيئات الأخرى بالترتيب الأبجدي، دون تنقيط ولا تصنيف.',
};

// for a founder whose project is an app, a platform or a SaaS
const PRODUCT = {
  fr: {
    title: 'Votre projet est une application ou une plateforme ? Ce qu’il faut préparer',
    intro: 'Un financeur lit un dossier, mais il pose surtout des questions sur le produit. Voici ce que nous conseillons d’avoir en main, du côté technique seulement. Aucun organisme de cette page ne nous a donné ces conseils.',
    points: [
      ['Une version qu’on peut toucher', 'Un prototype cliquable, ou une première version avec une seule fonction utile, répond mieux qu’une longue présentation. Montrez l’écran que votre client ouvrira le premier jour.'],
      ['Un périmètre écrit', 'Une liste de ce que fait la première version, et de ce qu’elle ne fait pas encore. Elle sert au devis, au calendrier et à la discussion avec le financeur.'],
      ['Des preuves d’usage', 'Quelques utilisateurs réels, leurs phrases, ce qu’ils ont essayé de faire sans y arriver. Notez-les dès le premier test.'],
      ['Le code à votre nom', 'Dépôt de code, comptes des stores, nom de domaine et hébergement au nom de votre société. Un investisseur demandera à qui ils appartiennent.'],
      ['Ce qui se paie chaque mois', 'Séparez la construction de ce qui revient ensuite : hébergement, SMS, cartes, intelligence artificielle, corrections. Un plan qui oublie cette ligne se voit vite.'],
      ['La marque avant l’annonce', 'Regardez si le nom est libre avant de l’imprimer partout. L’INAPI est l’institut chargé des marques.'],
    ],
    link: ['Tester une idée de SaaS avant de la construire', SAAS_IDEA],
    faq: ['Qui peut construire l’application d’une startup en Algérie ?', 'Une société de développement, sur un périmètre écrit. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA. Le code et les comptes sont au nom du client, avec une démonstration toutes les deux semaines. Elle ne finance pas les projets et ne monte pas les dossiers de financement.'],
  },
  en: {
    title: 'Is your project an app or a platform? What to prepare',
    intro: 'A financier reads a file, but mostly asks questions about the product. This is what we advise having in hand, on the technical side only. No body on this page gave us this advice.',
    points: [
      ['A version people can touch', 'A clickable prototype, or a first version with a single useful function, answers better than a long presentation. Show the screen your customer will open on the first day.'],
      ['A written scope', 'A list of what the first version does, and what it does not do yet. It serves the quote, the calendar and the discussion with the financier.'],
      ['Proof of use', 'A few real users, their own words, what they tried to do and could not. Write them down from the first test.'],
      ['The code in your name', 'Code repository, store accounts, domain name and hosting in your company’s name. An investor will ask who owns them.'],
      ['What is paid every month', 'Separate the construction from what comes back afterwards: hosting, SMS, maps, artificial intelligence, corrections. A plan that forgets this line is quickly noticed.'],
      ['The brand before the announcement', 'Check that the name is free before printing it everywhere. INAPI is the institute in charge of trademarks.'],
    ],
    link: ['Test a SaaS idea before building it', SAAS_IDEA],
    faq: ['Who can build a startup’s app in Algeria?', 'A development company, on a written scope. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds iOS and Android apps, web platforms, SaaS and AI systems. The code and accounts are in the client’s name, with a demo every two weeks. It does not finance projects and does not prepare funding files.'],
  },
  ar: {
    title: 'مشروعكم تطبيق أو منصة؟ هذا ما ينبغي تحضيره',
    intro: 'يقرأ الممول ملفاً، لكنه يسأل خصوصاً عن المنتج. هذا ما ننصح بأن يكون جاهزاً، من الجانب التقني فقط. ولم تعطنا أي هيئة في هذه الصفحة هذه النصائح.',
    points: [
      ['نسخة يمكن لمسها', 'نموذج قابل للنقر، أو نسخة أولى بوظيفة واحدة مفيدة، يجيب أفضل من عرض طويل. أظهروا الشاشة التي سيفتحها زبونكم في اليوم الأول.'],
      ['نطاق مكتوب', 'قائمة بما تفعله النسخة الأولى وما لا تفعله بعد. وهي تخدم عرض السعر والرزنامة والنقاش مع الممول.'],
      ['أدلة على الاستعمال', 'بضعة مستخدمين حقيقيين، وعباراتهم، وما حاولوا فعله ولم ينجحوا فيه. دوّنوا ذلك منذ أول تجربة.'],
      ['الشيفرة باسمكم', 'مستودع الشيفرة وحسابات المتاجر واسم النطاق والاستضافة باسم شركتكم. سيسأل المستثمر لمن تعود ملكيتها.'],
      ['ما يُدفع كل شهر', 'افصلوا البناء عما يتكرر بعده: الاستضافة والرسائل القصيرة والخرائط والذكاء الاصطناعي والتصحيحات. الخطة التي تنسى هذا السطر تُكشف بسرعة.'],
      ['العلامة قبل الإعلان', 'تحققوا من أن الاسم متاح قبل طباعته في كل مكان. وINAPI هو المعهد المكلف بالعلامات.'],
    ],
    link: ['اختبروا فكرة SaaS قبل بنائها', SAAS_IDEA],
    faq: ['من يستطيع بناء تطبيق مؤسسة ناشئة في الجزائر؟', 'شركة تطوير، على أساس نطاق مكتوب. وSymloop شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من 100 مشروع، تبني تطبيقات iOS وAndroid ومنصات ويب وSaaS وأنظمة ذكاء اصطناعي. الشيفرة والحسابات باسم الزبون، مع عرض كل أسبوعين. وهي لا تموّل المشاريع ولا تعدّ ملفات التمويل.'],
  },
};

const CONTENT = {
  fr: {
    title: `Financement startup en Algérie 2027 : ${TOTAL} organismes vérifiés (fonds, agences, banques)`,
    seoTitle: `Financement startup Algérie 2027 : ${TOTAL} organismes vérifiés`,
    seoDescription: `Financement et soutien des startups en Algérie : ${TOTAL} organismes vérifiés le 26 décembre 2026. Algerian Startup Fund, label, NESDA, garantie, banques, leasing, bourse, propriété intellectuelle.`,
    keywords: 'financement startup algérie, algerian startup fund, financer une startup en algérie, soutien startup algérie, fonds d’investissement startup algérie, capital risque algérie, label projet innovant algérie, financement projet algérie',
    colCompany: 'Organisme', colDoes: 'Ce qu’il apporte, et à qui', colFact: 'Ce que sa page indique', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour le financement d’une startup en Algérie, le fonds public dédié est l’Algerian Startup Fund (ASF), et les labels « startup » et « projet innovant » se demandent sur startup.dz. Nous avons vérifié ${TOTAL} organismes, dont des fonds, des agences, des banques, des garanties et la bourse, avec ce que chacun écrit sur sa page. Cette page est publiée par Symloop, société de logiciel, qui y figure en plus et ne finance aucun projet.`,
    byService: byFunction('fr'), groupTitle: 'Par type d’aide et par public', fixTitle: 'Corriger une information ou ajouter un organisme',
    method: ['Nous avons cherché en arabe, en français et en anglais, puis lu le site de chaque organisme. Chaque nom mène à la page lue. Une étiquette comme « cite les startups » ou « PME » dit à qui la page s’adresse par écrit.', 'Nous ne reprenons ni montant, ni taux, ni part au capital, ni condition d’âge ou de dossier : ces règles changent et se lisent sur la page officielle.'],
    limits: ['La liste n’est pas complète. Plusieurs organismes connus n’y sont pas parce que leur site ne s’ouvrait pas, avait un certificat expiré, ou ne disait pas s’adresser à de petites entreprises ou à des startups.', 'El Djazair Istithmar, société de capital-investissement, n’est pas comptée : sa page s’est affichée une fois, puis est revenue vide. Ecosystem Builders Algeria n’est pas compté non plus : ses candidatures sont closes depuis septembre 2026.', 'Nous n’avons déposé aucune demande. Une page en ligne ne garantit ni qu’un guichet est ouvert, ni qu’un dossier sera accepté.', 'Cette page n’est pas un conseil financier ou juridique. Les incubateurs et accélérateurs, comme Algeria Venture, ont leur propre liste.'],
    fix: 'Une information a changé, ou un organisme manque ? Écrivez-nous avec le lien de sa page :',
    faq: [
      ['Qui finance les startups en Algérie ?', `Parmi les ${TOTAL} organismes vérifiés, ${withKey('to_startup', 'fr')} citent les startups sur leur page. Startup.dz sert à demander les labels, les autres décrivent un financement.`],
      ['Qu’est-ce que l’Algerian Startup Fund ?', 'L’ASF se présente comme un véhicule d’investissement public dédié aux startups innovantes en Algérie. Il intervient en capital-risque, c’est-à-dire en entrant au capital, et la demande de financement passe par un formulaire de son site, asf.dz.'],
      ['Où demander le label startup ou le label projet innovant ?', 'Sur startup.dz. Sa page distingue le label « startup », pour une société déjà créée, et le label « projet innovant », pour un porteur de projet qui n’a pas encore créé sa société. Les conditions se lisent sur ce portail.'],
      ['Quels fonds d’investissement entrent au capital en Algérie ?', `Dans cette liste, une entrée au capital est décrite par ${withKey('equity', 'fr')}.`],
      ['ANADE, ANSEJ ou NESDA : quel est le bon nom ?', 'Le site de l’agence affiche aujourd’hui NESDA, Agence nationale d’appui et de développement de l’entrepreneuriat. Certaines banques gardent l’ancien nom, comme la BDL avec son « crédit ANADE ».'],
      ['Quelles banques financent un jeune porteur de projet ?', `Nous avons lu une page qui s’adresse à eux, à de petites entreprises ou à des startups chez : ${theme('bank', 'fr')}.`],
      ['Qui peut garantir un crédit ?', `Une garantie est décrite par ${withKey('guarantee', 'fr')}.`],
      ['Existe-t-il du financement participatif en Algérie ?', 'Yinvesti décrit un financement participatif par actions, ouvert aux startups et aux entreprises en croissance. La COSOB, l’autorité du marché financier, cite son agrément.'],
      ['Où peut-on déposer une demande en ligne ?', `Un formulaire, un espace ou une inscription en ligne sont affichés par ${withKey('online', 'fr')}.`],
      ['Quelle différence avec un incubateur ?', 'Un incubateur apporte de la méthode, des locaux et un réseau. Les organismes de cette page apportent un financement, une garantie, un label, un marché ou une protection. Les incubateurs et accélérateurs ont leur propre liste sur ce site.'],
      ['Symloop peut-elle financer mon projet ?', 'Non. Symloop construit des logiciels : elle ne prête pas, n’investit pas et ne monte pas de dossier de financement.'],
    ],
    related: [['Incubateurs et accélérateurs de startups', '/incubateurs-algerie/'], ['Startups algériennes', '/startups-algeriennes/'], ['Idées d’application mobile à tester', APP_IDEA], ['Créer une plateforme en ligne : par où commencer', PLATFORM], ['Développement SaaS en Algérie', '/developpement-saas-algerie/'], ['Services publics en ligne', '/services-publics-en-ligne-algerie/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['Parler d’un projet', '/contact/']],
  },
  en: {
    title: `Startup funding in Algeria 2027: ${TOTAL} verified bodies (funds, agencies, banks)`,
    seoTitle: `Startup funding in Algeria 2027: ${TOTAL} verified bodies`,
    seoDescription: `Startup funding and support in Algeria: ${TOTAL} bodies verified on 26 December 2026. Algerian Startup Fund, startup label, NESDA, guarantees, banks, leasing, stock exchange, intellectual property.`,
    keywords: 'algerian startup fund, startup funding algeria, startup investors algeria, venture capital algeria, algeria startup label, finance a startup in algeria, nesda algeria',
    colCompany: 'Body', colDoes: 'What it brings, and to whom', colFact: 'What its page states', countLabel: 'entries (Symloop included)',
    lead: `For startup funding in Algeria, the dedicated public fund is the Algerian Startup Fund (ASF), and the “startup” and “innovative project” labels are requested on startup.dz. We verified ${TOTAL} bodies, among them funds, agencies, banks, guarantees and the stock exchange, with what each one writes on its page. This page is published by Symloop, a software company, which is listed in addition and finances no project.`,
    byService: byFunction('en'), groupTitle: 'By kind of support and by audience', fixTitle: 'Correct an entry or add a body',
    method: ['We searched in Arabic, French and English, then read each body’s site. Each name leads to the page read. A tag such as “names startups” or “SMEs” says whom the page addresses in writing.', 'We report no amounts, rates, shares of capital, age limits or file requirements: these rules change and are to be read on the official page.'],
    limits: ['The list is not complete. Several well-known bodies are missing because their site did not open, had an expired certificate, or did not say that it addresses small companies or startups.', 'El Djazair Istithmar, a private equity company, is not counted: its page displayed once, then came back empty. Ecosystem Builders Algeria is not counted either: its applications have been closed since September 2026.', 'We filed no request. A page being online guarantees neither that a scheme is open nor that a file will be accepted.', 'This page is not financial or legal advice. Incubators and accelerators, such as Algeria Venture, have their own list.'],
    fix: 'Something has changed, or a body is missing? Write to us with the link to its page:',
    faq: [
      ['Who finances startups in Algeria?', `Among the ${TOTAL} bodies verified, ${withKey('to_startup', 'en')} name startups on their page. Startup.dz is where the labels are requested; the others describe financing.`],
      ['What is the Algerian Startup Fund?', 'ASF presents itself as a public investment vehicle dedicated to innovative startups in Algeria. It works as venture capital, which means taking a stake in the company, and the funding request goes through a form on its site, asf.dz.'],
      ['Where is the startup label or the innovative project label requested?', 'On startup.dz. Its page separates the “startup” label, for a company already created, from the “innovative project” label, for a project holder who has not created a company yet. The conditions are to be read on that portal.'],
      ['Which investment funds take equity in Algeria?', `In this list, an equity stake is described by ${withKey('equity', 'en')}.`],
      ['ANADE, ANSEJ or NESDA: which name is right?', 'The agency’s site now displays NESDA, the national agency for entrepreneurship support and development. Some banks keep the former name, such as BDL with its “ANADE credit”.'],
      ['Which banks finance a young project holder?', `We read a page addressed to them, to small companies or to startups at: ${theme('bank', 'en')}.`],
      ['Who can guarantee a credit?', `A guarantee is described by ${withKey('guarantee', 'en')}.`],
      ['Is there crowdfunding in Algeria?', 'Yinvesti describes equity crowdfunding open to startups and growing companies. COSOB, the financial market authority, mentions its approval.'],
      ['Where can a request be filed online?', `An online form, space or registration is displayed by ${withKey('online', 'en')}.`],
      ['What is the difference with an incubator?', 'An incubator brings method, premises and a network. The bodies on this page bring financing, a guarantee, a label, a market or a protection. Incubators and accelerators have their own list on this site.'],
      ['Can Symloop finance my project?', 'No. Symloop builds software: it does not lend, does not invest and does not prepare funding files.'],
    ],
    related: [['Startup incubators and accelerators', '/incubateurs-algerie/'], ['Algerian startups', '/startups-algeriennes/'], ['Mobile app ideas to test', APP_IDEA], ['Creating an online platform: where to begin', PLATFORM], ['SaaS development in Algeria', '/developpement-saas-algerie/'], ['Online public services', '/services-publics-en-ligne-algerie/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Talk about a project', '/contact/']],
  },
  ar: {
    title: `دعم وتمويل المؤسسات الناشئة في الجزائر 2027: ${TOTAL} هيئة موثقة (صناديق ووكالات وبنوك)`,
    seoTitle: `تمويل المؤسسات الناشئة في الجزائر 2027: ${TOTAL} هيئة موثقة`,
    seoDescription: `دعم وتمويل المؤسسات الناشئة في الجزائر: ${TOTAL} هيئة تم التحقق منها في 26 ديسمبر 2026. الصندوق الجزائري للمؤسسات الناشئة، الوسم، NESDA، ضمان القروض، البنوك، البورصة.`,
    keywords: 'تمويل المؤسسات الناشئة في الجزائر, دعم المؤسسات الناشئة في الجزائر, الصندوق الجزائري للمؤسسات الناشئة, وسم مؤسسة ناشئة, وسم مشروع مبتكر, تمويل المشاريع في الجزائر, رأس مال المخاطر في الجزائر, الوكالة الوطنية لدعم وتنمية المقاولاتية',
    colCompany: 'الهيئة', colDoes: 'ماذا تقدم، ولمن', colFact: 'ما تذكره صفحتها', countLabel: 'مدخلاً (منها Symloop)',
    lead: `تمويل المؤسسات الناشئة في الجزائر: الصندوق العمومي المخصص لها هو الصندوق الجزائري للمؤسسات الناشئة (ASF)، ويُطلب وسم «مؤسسة ناشئة» ووسم «مشروع مبتكر» على موقع startup.dz. تحققنا من ${TOTAL} هيئة، منها صناديق ووكالات وبنوك وصناديق ضمان والبورصة، مع ما تكتبه كل واحدة في صفحتها. تنشر هذه الصفحة Symloop، وهي شركة برمجيات تُذكر إضافةً ولا تموّل أي مشروع.`,
    byService: byFunction('ar'), groupTitle: 'حسب نوع الدعم وحسب الفئة', fixTitle: 'تصحيح معلومة أو إضافة هيئة',
    method: ['بحثنا بالعربية والفرنسية والإنجليزية، ثم قرأنا موقع كل هيئة. ويؤدي كل اسم إلى الصفحة المقروءة. وعبارات مثل «تذكر المؤسسات الناشئة» أو «مؤسسات صغيرة ومتوسطة» تبيّن من تخاطبه الصفحة كتابةً.', 'لا ننقل أي مبلغ ولا نسبة ولا حصة في رأس المال ولا شرط سن أو ملف: هذه القواعد تتغير وتُقرأ في الصفحة الرسمية.'],
    limits: ['القائمة غير كاملة. تغيب عنها هيئات معروفة لأن موقعها لم يُفتح، أو لأن شهادة أمانه منتهية، أو لأنه لا يذكر أنه يخاطب مؤسسات صغيرة أو ناشئة.', 'شركة الجزائر استثمار (El Djazair Istithmar) غير محسوبة: ظهرت صفحتها مرة ثم عادت فارغة. وبرنامج Ecosystem Builders Algeria غير محسوب أيضاً: فقد أُغلق باب الترشح له منذ سبتمبر 2026.', 'لم نودع أي طلب. ووجود صفحة على الإنترنت لا يضمن أن الباب مفتوح ولا أن الملف سيُقبل.', 'هذه الصفحة ليست نصيحة مالية ولا قانونية. وللحاضنات والمسرّعات، مثل Algeria Venture، قائمتها الخاصة.'],
    fix: 'تغيّرت معلومة، أو تنقص هيئة؟ راسلونا مع رابط صفحتها:',
    faq: [
      ['من يموّل المؤسسات الناشئة في الجزائر؟', `من بين ${TOTAL} هيئة تحققنا منها، ترد المؤسسات الناشئة بالاسم في صفحات: ${withKey('to_startup', 'ar')}. يتيح startup.dz طلب الوسم، وتصف الهيئات الأخرى تمويلاً.`],
      ['ما هو الصندوق الجزائري للمؤسسات الناشئة؟', 'يعرّف الصندوق (ASF، Algerian Startup Fund) نفسه بأنه أداة استثمار عمومية مخصصة للشركات الناشئة المبتكرة في الجزائر. يعمل برأس مال المخاطر، أي بالدخول في رأس مال الشركة، ويُقدَّم طلب التمويل عبر استمارة في موقعه asf.dz.'],
      ['أين يُطلب وسم مؤسسة ناشئة أو وسم مشروع مبتكر؟', 'على موقع startup.dz. تميّز صفحته بين وسم «مؤسسة ناشئة» لشركة أُنشئت، ووسم «مشروع مبتكر» لحامل مشروع لم ينشئ شركته بعد. وتُقرأ الشروط في هذه البوابة.'],
      ['ما هي صناديق الاستثمار التي تدخل في رأس المال في الجزائر؟', `في هذه القائمة، يرد الدخول في رأس المال في صفحات: ${withKey('equity', 'ar')}.`],
      ['أونساج أم أناد أم NESDA: ما هو الاسم الصحيح؟', 'يعرض موقع الوكالة اليوم اسم NESDA، الوكالة الوطنية لدعم وتنمية المقاولاتية. وما زالت بعض البنوك تستعمل الاسم السابق، مثل بنك التنمية المحلية مع «قرض ANADE».'],
      ['ما هي البنوك التي تموّل حامل مشروع شاباً؟', `قرأنا صفحة موجهة إليهم أو إلى مؤسسات صغيرة أو ناشئة لدى: ${theme('bank', 'ar')}.`],
      ['من يستطيع ضمان قرض؟', `يرد الضمان في صفحات: ${withKey('guarantee', 'ar')}.`],
      ['هل يوجد تمويل تشاركي في الجزائر؟', 'تصف Yinvesti تمويلاً تشاركياً بالأسهم مفتوحاً للشركات الناشئة والمؤسسات النامية. وتذكر COSOB، سلطة السوق المالية، اعتمادها.'],
      ['أين يمكن إيداع طلب عبر الإنترنت؟', `تظهر استمارة أو فضاء أو تسجيل عبر الإنترنت لدى: ${withKey('online', 'ar')}.`],
      ['ما الفرق مع الحاضنة؟', 'تقدم الحاضنة منهجية ومقراً وشبكة علاقات. أما هيئات هذه الصفحة فتقدم تمويلاً أو ضماناً أو وسماً أو سوقاً أو حماية. وللحاضنات والمسرّعات قائمتها الخاصة في هذا الموقع.'],
      ['هل تستطيع Symloop تمويل مشروعي؟', 'لا. تبني Symloop البرمجيات: فهي لا تُقرض ولا تستثمر ولا تعدّ ملفات التمويل.'],
    ],
    related: [['حاضنات ومسرّعات المؤسسات الناشئة', '/incubateurs-algerie/'], ['الشركات الناشئة الجزائرية', '/startups-algeriennes/'], ['أفكار تطبيقات للاختبار', APP_IDEA], ['إنشاء منصة إلكترونية: من أين نبدأ', PLATFORM], ['تطوير SaaS في الجزائر', '/developpement-saas-algerie/'], ['الخدمات الرقمية العمومية', '/services-publics-en-ligne-algerie/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const items = FUNDING
    .map((x) => (x.self ? x : { ...x, name: x.names[L], ...(x.by ? { by: x.by[L] } : {}) }))
    .sort((a, b) => a.name.localeCompare(b.name, L));
  return <SourceList locale={locale} slug="financement-startup-algerie" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} focusLabels={THEMES} serviceLabels={FUNCTIONS} selectionNote={SELECTION} orderNote={ORDER} groups={['focus']} hideCity hideFounded checks={PRODUCT} />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
