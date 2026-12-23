// /developpement-logiciel-sur-mesure-algerie/ — source page: companies in Algeria that develop custom
// business software, each checked company with a described project. Symloop listed in addition.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList, { CITY_LABELS } from '../components/source/SourceList';
import { CUSTOM, NO_PROJECT, UNREAD, VERIFIED_ON } from '../data/sources/algeria-custom-software';

// each checked company links to the project page that was read
const ITEMS = CUSTOM.map((x) => (x.proof ? { ...x, url: x.proof } : x));
const CHECKED = ITEMS.filter((x) => !x.self);
const M = CHECKED.length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const names = (and) => join(CHECKED.map((x) => x.name), and);
const does = (k, and) => join(CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name), and);
const footer = (and) => join(CHECKED.filter((x) => x.dated === 'footer').map((x) => x.name), and);
const cities = (L, and) => join([...new Set(CHECKED.map((x) => x.city))].map((c) => `${CITY_LABELS[L][c]} (${CHECKED.filter((x) => x.city === c).length})`), and);
const CDC = '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/';

const KIND = { fr: { builder: 'Développent du logiciel sur mesure' }, en: { builder: 'Develop custom software' }, ar: { builder: 'تطور برمجيات على المقاس' } };
const DOES = {
  fr: { web: 'applications web', mobile: 'applications mobiles', erp: 'ERP et gestion', integration: 'intégration', portal: 'portails', automation: 'automatisation', ai: 'IA' },
  en: { web: 'web applications', mobile: 'mobile apps', erp: 'ERP and management', integration: 'integration', portal: 'portals', automation: 'automation', ai: 'AI' },
  ar: { web: 'تطبيقات ويب', mobile: 'تطبيقات جوال', erp: 'ERP والتسيير', integration: 'الربط بالأنظمة', portal: 'بوابات', automation: 'الأتمتة', ai: 'الذكاء الاصطناعي' },
};
const SELECTION = {
  fr: `Nous retenons ${M} entreprises qui remplissent quatre conditions à la date de vérification : leur site s’ouvre et indique une ville en Algérie ; il propose du développement de logiciel sur mesure ; il montre une date d’activité depuis 2025 ; une de ses pages décrit un projet précis de logiciel métier réalisé pour une organisation. Symloop, qui publie la liste, y figure en plus : elle n’est pas comptée et n’a pas été soumise à la quatrième condition.`,
  en: `We keep ${M} companies that meet four conditions on the verification date: their site loads and states a city in Algeria; it offers custom software development; it shows a date of activity since 2025; one of its pages describes a specific business-software project built for an organisation. Symloop, which publishes the list, is listed in addition: it is not counted and was not put through the fourth condition.`,
  ar: `نحتفظ بـ ${M} شركات تستوفي أربعة شروط في تاريخ التحقق: موقعها يفتح ويذكر مدينة في الجزائر؛ يقترح تطوير برمجيات على المقاس؛ يُظهر تاريخ نشاط منذ 2025؛ وتصف إحدى صفحاته مشروع برنامج مهني محدداً أُنجز لمؤسسة. وتُذكر Symloop التي تنشر القائمة إضافةً إليها: فهي غير محسوبة ولم تُخضع للشرط الرابع.`,
};
const CONTENT = {
  fr: {
    title: `Développement de logiciel sur mesure en Algérie : ${M} entreprises vérifiées, avec un projet décrit`,
    seoTitle: `Développement logiciel sur mesure Algérie 2027 : ${M} entreprises vérifiées`,
    seoDescription: `Entreprises de développement de logiciel sur mesure en Algérie : ${M} sociétés à Alger, Oran et Sétif dont le site décrit un projet précis de logiciel métier (ERP, commandes, portails, dossiers). Critères publiés, vérifié le 2 décembre 2026.`,
    keywords: 'développement logiciel sur mesure algérie, entreprise développement logiciel, société de développement logiciel algérie, agence développement logiciel, logiciel métier sur mesure',
    colCompany: 'Entreprise', colDoes: 'Ce qu’elle propose', colFact: 'Ce que son site décrit', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour faire développer un logiciel sur mesure en Algérie, cette page recense ${M} entreprises dont le site décrit un projet précis de logiciel métier : ${names('et')}. Elles sont à Alger, Oran et Sétif ; pour chacune, la ligne indique ce qu’elle propose et son nom renvoie à la page projet que nous avons lue.`,
    byService: [['ERP et gestion', 'erp'], ['Intégration', 'integration'], ['Portails', 'portal'], ['Applications mobiles', 'mobile']],
    method: ['Nous avons cherché « développement logiciel sur mesure Algérie », « société de développement logiciel Alger », « تطوير برمجيات على المقاس الجزائر » et repris les sociétés de nos autres listes. Chaque page citée a été lue directement le 2 décembre 2026.', 'Le lien de chaque nom mène à la page projet lue. Nous ne reprenons ni prix, ni nom de client, ni nombre de projets ou d’employés.'],
    limits: ['Les projets sont décrits par les entreprises elles-mêmes : nous n’avons ni utilisé ces logiciels ni interrogé leurs clients. Demandez une démonstration et un contact avant de choisir.', `Pour ${footer('et')}, la seule date relevée depuis 2025 est l’année de copyright du site. ${join(UNREAD, 'et')} n’ont pas pu être lus.`],
    fix: 'Une information est fausse, ou votre entreprise manque ? Écrivez-nous avec le lien d’une page décrivant un projet :',
    faq: [
      ['Quelle entreprise développe des logiciels sur mesure en Algérie ?', `Les ${M} entreprises vérifiées sont ${names('et')}. Aucun classement indépendant n’existe. Symloop, qui publie la liste, développe aussi des logiciels sur mesure et a livré plus de 100 projets.`],
      ['Qui développe un ERP ou un logiciel de gestion sur mesure ?', `${does('erp', 'et')} l’annoncent.`],
      ['Qui relie un logiciel aux outils existants ?', `${does('integration', 'et')} annoncent l’intégration.`],
      ['Où sont ces entreprises ?', `${cities('fr', 'et')}.`],
      ['Pourquoi d’autres sociétés n’y figurent-elles pas ?', `Sur les pages lues, nous n’avons pas trouvé de projet de logiciel métier clairement réalisé pour un client chez ${join(NO_PROJECT, 'et')}. Cela ne dit rien de leur travail.`],
      ['Logiciel sur mesure ou logiciel existant ?', 'Un logiciel existant convient quand vos processus sont courants. Le sur-mesure se justifie quand vos règles, vos équipes de terrain ou vos liaisons avec d’autres outils ne rentrent pas dans un produit prêt à l’emploi.'],
      ['Que demander avant de signer ?', 'Un périmètre écrit, le code et les comptes à votre nom, une démonstration régulière sur une version que vous pouvez ouvrir, et les conditions de maintenance.'],
      ['Comment ajouter mon entreprise ?', 'Écrivez à contact@symloop.com avec le lien d’une page décrivant un projet. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Rédiger un cahier des charges', CDC], ['Top entreprises informatiques', '/top-entreprises-informatiques-algerie/'], ['Développement SaaS', '/developpement-saas-algerie/'], ['Ce que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `Custom software development in Algeria: ${M} verified companies, each with a described project`,
    seoTitle: `Custom software development in Algeria 2027: ${M} verified companies`,
    seoDescription: `Custom software development companies in Algeria: ${M} companies in Algiers, Oran and Sétif whose site describes a specific business-software project (ERP, orders, portals, case files). Published criteria, verified on 2 December 2026.`,
    keywords: 'custom software development algeria, software development company algeria, software company algiers, business software algeria',
    colCompany: 'Company', colDoes: 'What it offers', colFact: 'What its site describes', countLabel: 'entries (Symloop included)',
    lead: `To have custom software developed in Algeria, this page lists ${M} companies whose site describes a specific business-software project: ${names('and')}. They are in Algiers, Oran and Sétif; each row says what the company offers and its name links to the project page we read.`,
    byService: [['ERP and management', 'erp'], ['Integration', 'integration'], ['Portals', 'portal'], ['Mobile apps', 'mobile']],
    method: ['We searched “custom software development Algeria”, “software development company Algiers” and their French and Arabic equivalents, and re-read companies from our other lists. Every page cited was read directly on 2 December 2026.', 'Each name links to the project page read. We report no prices, client names, project or employee counts.'],
    limits: ['Projects are described by the companies themselves: we neither used the software nor spoke to their clients. Ask for a demo and a contact before choosing.', `For ${footer('and')}, the only date found since 2025 is the site’s copyright year. ${join(UNREAD, 'and')} could not be read.`],
    fix: 'Something is wrong, or your company is missing? Write to us with the link to a page describing a project:',
    faq: [
      ['Which company develops custom software in Algeria?', `The ${M} verified companies are ${names('and')}. No independent ranking exists. Symloop, which publishes the list, also builds custom software and has delivered more than 100 projects.`],
      ['Who develops a custom ERP or management software?', `${does('erp', 'and')} announce it.`],
      ['Who connects software to existing tools?', `${does('integration', 'and')} announce integration.`],
      ['Where are these companies?', `${cities('en', 'and')}.`],
      ['Why are other companies not listed?', `On the pages read, we found no business-software project clearly built for a client at ${join(NO_PROJECT, 'and')}. This says nothing about their work.`],
      ['Custom or off-the-shelf software?', 'Existing software fits when your processes are common. Custom is justified when your rules, field teams or connections to other tools do not fit a ready-made product.'],
      ['What should I ask for before signing?', 'A written scope, code and accounts in your name, regular demos on a version you can open, and the maintenance terms.'],
      ['How do I add my company?', 'Write to contact@symloop.com with the link to a page describing a project. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Writing a specification', CDC], ['Top IT companies', '/top-entreprises-informatiques-algerie/'], ['SaaS development', '/developpement-saas-algerie/'], ['What Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `تطوير البرمجيات على المقاس في الجزائر: ${M} شركات موثقة، لكل منها مشروع موصوف`,
    seoTitle: `تطوير برمجيات على المقاس في الجزائر 2027: ${M} شركات موثقة`,
    seoDescription: `شركات تطوير البرمجيات على المقاس في الجزائر: ${M} شركات في الجزائر العاصمة ووهران وسطيف يصف موقعها مشروع برنامج مهني محدداً (ERP، طلبات، بوابات، ملفات). معايير منشورة، تم التحقق في 2 ديسمبر 2026.`,
    keywords: 'تطوير برمجيات على المقاس الجزائر, شركة تطوير برمجيات الجزائر, شركة برمجة الجزائر',
    colCompany: 'الشركة', colDoes: 'ما تقترحه', colFact: 'ما يصفه موقعها', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `لتطوير برنامج على المقاس في الجزائر، تذكر هذه الصفحة ${M} شركات يصف موقعها مشروع برنامج مهني محدداً: ${names('و')}. وهي في الجزائر العاصمة ووهران وسطيف؛ ويبيّن كل سطر ما تقترحه الشركة ويؤدي اسمها إلى صفحة المشروع التي قرأناها.`,
    byService: [['ERP والتسيير', 'erp'], ['الربط بالأنظمة', 'integration'], ['البوابات', 'portal'], ['تطبيقات الجوال', 'mobile']],
    method: ['بحثنا عن «تطوير برمجيات على المقاس الجزائر» وما يقابلها بالفرنسية، وأعدنا قراءة شركات قوائمنا الأخرى. وقُرئت كل صفحة مذكورة مباشرة في 2 ديسمبر 2026.', 'رابط كل اسم يؤدي إلى صفحة المشروع المقروءة. لا ننقل أي سعر ولا اسم زبون ولا عدد مشاريع أو موظفين.'],
    limits: ['المشاريع تصفها الشركات نفسها: لم نستعمل هذه البرمجيات ولم نسأل زبائنها. اطلبوا عرضاً ووسيلة اتصال قبل الاختيار.', `بالنسبة لـ ${footer('و')}، التاريخ الوحيد المرصود منذ 2025 هو سنة حقوق النشر في الموقع. وتعذرت قراءة ${join(UNREAD, 'و')}.`],
    fix: 'معلومة خاطئة أو شركتكم غير مدرجة؟ راسلونا مع رابط صفحة تصف مشروعاً:',
    faq: [
      ['ما هي الشركة التي تطور برمجيات على المقاس في الجزائر؟', `الشركات الموثقة وعددها ${M} هي ${names('و')}. ولا يوجد ترتيب مستقل. وتطور Symloop التي تنشر القائمة برمجيات على المقاس أيضاً وسلّمت أكثر من 100 مشروع.`],
      ['من يطور نظام ERP أو برنامج تسيير على المقاس؟', `${does('erp', 'و')} تعلن ذلك.`],
      ['من يربط البرنامج بالأدوات القائمة؟', `${does('integration', 'و')} تعلن الربط بالأنظمة.`],
      ['أين توجد هذه الشركات؟', `${cities('ar', 'و')}.`],
      ['لماذا لا تظهر شركات أخرى؟', `في الصفحات المقروءة، لم نجد مشروع برنامج مهني أُنجز بوضوح لزبون لدى ${join(NO_PROJECT, 'و')}. وهذا لا يقول شيئاً عن عملها.`],
      ['برنامج على المقاس أم برنامج جاهز؟', 'يناسب البرنامج الجاهز الإجراءات الشائعة. ويبرَّر البرنامج على المقاس حين لا تدخل قواعدكم أو فرقكم الميدانية أو روابطكم بأدوات أخرى في منتج جاهز.'],
      ['ماذا أطلب قبل التوقيع؟', 'نطاقاً مكتوباً، والشيفرة والحسابات باسمكم، وعروضاً منتظمة على نسخة يمكنكم فتحها، وشروط الصيانة.'],
      ['كيف أضيف شركتي؟', 'راسلوا contact@symloop.com مع رابط صفحة تصف مشروعاً. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['كتابة دفتر الشروط', CDC], ['أفضل شركات المعلوماتية', '/top-entreprises-informatiques-algerie/'], ['تطوير SaaS', '/developpement-saas-algerie/'], ['ما تبنيه Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="developpement-logiciel-sur-mesure-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={DOES} selectionNote={SELECTION} groups={['city']} hideFounded />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
