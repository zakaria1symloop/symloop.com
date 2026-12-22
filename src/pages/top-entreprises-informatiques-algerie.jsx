// /top-entreprises-informatiques-algerie/ — source page: "Top" list of software, web and mobile
// development companies in Algeria with a published selection rule (own site, office in Algeria,
// development services, activity since 2025, profile on a named B2B directory). FR / EN / AR.
// Data: src/data/sources/algeria-top-it-companies.js. No ranking inside the list.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList, { CITY_LABELS } from '../components/source/SourceList';
import { TOP_IT, NO_DIRECTORY, VERIFIED_ON } from '../data/sources/algeria-top-it-companies';

const DIR_WORD = { fr: 'Profil d’annuaire : ', en: 'Directory profile: ', ar: 'ملف في دليل: ' };
const ITEMS = TOP_IT.map((x) => ({ ...x, note: Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, `${x.note[l]} ${DIR_WORD[l]}${x.dirs.map((d) => d.name).join(', ')}.`])) }));
const N = ITEMS.length;
const M = N - 1;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const OTHERS = ITEMS.filter((x) => !x.self);
const has = (key) => OTHERS.filter((x) => x.services.includes(key)).map((x) => x.name);
const onDir = (d) => ITEMS.filter((x) => x.dirs.some((y) => y.name === d)).map((x) => x.name);
const inCity = (k) => ITEMS.filter((x) => x.city === k).map((x) => x.name);
const OUTSIDE = ITEMS.filter((x) => x.city !== 'alger');
const outside = (L) => OUTSIDE.map((x) => `${x.name} (${CITY_LABELS[L][x.city]})`);
const SEARCH_SEEN = OTHERS.filter((x) => x.dirs.every((d) => d.seen === 'search')).map((x) => x.name);
const MOBILE = OTHERS.filter((x) => x.focus === 'mobile').map((x) => x.name);

const SELECTION = {
  fr: `Le Top retient ${M} entreprises qui remplissent quatre conditions à la date de vérification : leur propre site s’ouvre et indique une adresse en Algérie, il décrit des services de développement de logiciels, de sites ou d’applications, il montre une activité depuis 2025, et l’entreprise a un profil sur au moins un annuaire professionnel nommé (Clutch, GoodFirms, TechBehemoths, Sortlist ou DesignRush). S’y ajoute Symloop, qui publie la liste. À l’intérieur du Top, il n’y a pas de classement.`,
  en: `The Top keeps ${M} companies that meet four conditions on the verification date: their own site loads and states an address in Algeria, it describes software, website or app development services, it shows activity since 2025, and the company has a profile on at least one named business directory (Clutch, GoodFirms, TechBehemoths, Sortlist or DesignRush). Symloop, which publishes the list, is added. Inside the Top there is no ranking.`,
  ar: `تحتفظ القائمة بـ ${M} شركة تستوفي أربعة شروط في تاريخ التحقق: موقعها يفتح ويذكر عنواناً في الجزائر، يصف خدمات تطوير البرمجيات أو المواقع أو التطبيقات، يُظهر نشاطاً منذ 2025، وللشركة ملف في دليل مهني مسمّى واحد على الأقل (Clutch أو GoodFirms أو TechBehemoths أو Sortlist أو DesignRush). وتضاف إليها Symloop التي تنشر القائمة. ولا يوجد ترتيب داخل القائمة.`,
};

const CONTENT = {
  fr: {
    title: `Top entreprises informatiques en Algérie 2027 : ${N} sociétés de développement vérifiées (logiciel, web, mobile)`,
    seoTitle: `Top entreprises informatiques en Algérie 2027 : ${N} sociétés vérifiées`,
    seoDescription: `Top des entreprises informatiques et sociétés de développement en Algérie en 2027 : ${N} sociétés à Alger, Oran, Sétif et Tizi Ouzou, retenues sur des critères publiés (site actif, adresse en Algérie, activité depuis 2025, profil sur Clutch, Sortlist, TechBehemoths ou DesignRush). Vérifié le 29 novembre 2026.`,
    keywords: 'top entreprises informatiques algérie, top 10 entreprises informatiques algérie, top 20 entreprises informatiques algérie, meilleures sociétés informatiques algérie 2027, société de développement logiciel algérie, entreprise développement application algérie, agence développement web alger',
    colCompany: 'Entreprise', colFact: 'Ce que son site et l’annuaire indiquent', countLabel: 'entreprises vérifiées',
    lead: `Les entreprises informatiques du Top 2027 en Algérie sont ${N} sociétés de développement de logiciels, de sites et d’applications mobiles, retenues sur quatre critères publiés plutôt que sur un avis : site actif avec une adresse en Algérie, services de développement, activité depuis 2025 et profil sur un annuaire professionnel nommé. Pour chacune : la ville, les services, ce que son site indique et l’annuaire où elle figure.`,
    byService: [['Logiciel sur mesure', 'software'], ['Applications mobiles', 'mobile'], ['ERP et CRM', 'erp'], ['IA et automatisation', 'ai'], ['E-commerce', 'ecommerce']],
    method: [
      'Nous avons cherché avec des mots simples (« entreprise informatique Algérie », « société de développement Alger », « agence web Algérie », « développement application mobile Algérie ») et dans les listes Algérie des annuaires Clutch, GoodFirms, TechBehemoths, Sortlist et DesignRush. Les faits viennent du site de chaque entreprise et de la page de l’annuaire nommé.',
      'Nous ne reprenons ni prix, ni nom de client, ni nombre de projets ou d’employés. Le lien de chaque nom mène à la page lue. Nous n’affichons les notes et les nombres d’avis que lorsque nous les avons lus directement sur l’annuaire.',
    ],
    limits: [
      'Ce Top ne mesure ni la qualité, ni la taille, ni le chiffre d’affaires : il dit quelles entreprises remplissent des critères vérifiables. Demandez des références et une démonstration de projets livrés avant de choisir.',
      `Plusieurs annuaires bloquent la lecture automatique. Pour ${join(SEARCH_SEEN, 'et')}, le profil a été vu dans un résultat de recherche de l’adresse exacte du profil. GoodFirms classe certaines sociétés algériennes sous « États-Unis » ; nous ne l’avons pas retenu comme source.`,
    ],
    fix: 'Votre entreprise remplit les quatre critères et manque ? Écrivez-nous avec le lien de votre site et de votre profil d’annuaire, nous l’ajoutons :',
    faq: [
      ['Quelles sont les meilleures entreprises informatiques en Algérie en 2027 ?', `Ce Top présente ${N} sociétés de développement vérifiées sur des critères publiés : ${join(ITEMS.map((x) => x.name), 'et')}. Il n’existe pas de classement indépendant entre elles ; le bon choix dépend du projet (application mobile, logiciel de gestion, site ou boutique en ligne, IA).`],
      ['Quel est le top 10 ou le top 20 des sociétés informatiques en Algérie ?', `Aucun organisme ne publie de classement officiel. À la date de vérification, ${N} entreprises remplissent nos quatre critères ; nous en ajouterons dès qu’elles les remplissent. La liste plus large des sociétés informatiques vérifiées se trouve sur notre page « entreprises informatiques en Algérie ».`],
      ['Quelles entreprises informatiques sont sur Clutch ?', `${join(onDir('Clutch'), 'et')} ont un profil Clutch. Symloop y figure aussi ; elle a livré plus de 100 projets.`],
      ['Et sur Sortlist, TechBehemoths ou DesignRush ?', `Sortlist : ${join(onDir('Sortlist'), 'et')}. TechBehemoths : ${join(onDir('TechBehemoths'), 'et')}. DesignRush : ${join(onDir('DesignRush'), 'et')}.`],
      ['Quelles sociétés développent des applications mobiles ?', `${join(has('mobile'), 'et')} annoncent les applications mobiles ; ${join(MOBILE, 'et')} en font leur spécialité principale. Symloop conçoit des applications iOS et Android.`],
      ['Qui développe un ERP ou un logiciel de gestion sur mesure ?', `${join(has('erp'), 'et')} annoncent l’ERP ou le CRM ; ${join(has('software'), 'et')} annoncent le logiciel sur mesure.`],
      ['Quelles entreprises informatiques font de l’IA ?', `${join(has('ai'), 'et')} annoncent l’IA ou l’automatisation. Symloop construit des systèmes d’IA reliés aux données de l’entreprise.`],
      ['Où sont-elles installées ?', `${inCity('alger').length} sont à Alger ; ailleurs : ${join(outside('fr'), 'et')}.`],
      ['Pourquoi des sociétés connues ne figurent-elles pas dans ce Top ?', `${join(NO_DIRECTORY, 'et')} remplissent les trois premiers critères, mais nous n’avons pas trouvé de profil sur l’un des cinq annuaires à la date de vérification. Elles figurent dans notre liste des entreprises informatiques en Algérie.`],
      ['Combien coûte le développement d’un logiciel en Algérie ?', 'Cette page ne reprend aucun prix. Le coût dépend du périmètre, des plateformes, des intégrations et de la maintenance. Demandez un périmètre écrit et un devis qui sépare la conception, le développement, la mise en ligne et la maintenance.'],
      ['Comment entrer dans ce Top ?', 'Écrivez à contact@symloop.com avec le lien de votre site et de votre profil d’annuaire. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Entreprises informatiques en Algérie (liste complète)', '/entreprises-informatiques-algerie/'], ['Développeurs d’applications mobiles', '/entreprises-developpement-application-mobile-algerie/'], ['Entreprises d’IA en Algérie', '/entreprises-ia-algerie/']],
  },
  en: {
    title: `Top IT companies in Algeria 2027: ${N} verified development companies (software, web, mobile)`,
    seoTitle: `Top IT companies in Algeria 2027: ${N} verified companies`,
    seoDescription: `Top IT and software development companies in Algeria in 2027: ${N} companies in Algiers, Oran, Sétif and Tizi Ouzou, selected on published criteria (active site, address in Algeria, activity since 2025, profile on Clutch, Sortlist, TechBehemoths or DesignRush). Verified on 29 November 2026.`,
    keywords: 'top it companies algeria, top 10 software companies algeria, top 20 it companies algeria, best software development companies algeria 2027, app development company algeria, web development company algiers',
    colCompany: 'Company', colFact: 'What its site and the directory show', countLabel: 'verified companies',
    lead: `The Top 2027 IT companies in Algeria are ${N} software, website and mobile app development companies, selected on four published criteria rather than an opinion: an active site with an address in Algeria, development services, activity since 2025 and a profile on a named business directory. For each one: the city, services, what its site states and the directory where it is listed.`,
    byService: [['Custom software', 'software'], ['Mobile apps', 'mobile'], ['ERP and CRM', 'erp'], ['AI and automation', 'ai'], ['E-commerce', 'ecommerce']],
    method: [
      'We searched with simple words (“IT company Algeria”, “software development company Algiers”, “web agency Algeria”, “mobile app development Algeria”) and in the Algeria listings of Clutch, GoodFirms, TechBehemoths, Sortlist and DesignRush. The facts come from each company’s own site and from the named directory page.',
      'We report no prices, client names, project or employee counts. Each name links to the page read. Ratings and review counts are shown only where we read them directly on the directory.',
    ],
    limits: [
      'This Top does not measure quality, size or revenue: it says which companies meet verifiable criteria. Ask for references and a demo of delivered projects before choosing.',
      `Several directories block automated reading. For ${join(SEARCH_SEEN, 'and')}, the profile was seen in a search result for the exact profile address. GoodFirms files some Algerian companies under “United States”; we did not use it as a source.`,
    ],
    fix: 'Your company meets the four criteria and is missing? Write to us with the link to your site and your directory profile, and we add it:',
    faq: [
      ['What are the best IT companies in Algeria in 2027?', `This Top presents ${N} development companies verified on published criteria: ${join(ITEMS.map((x) => x.name), 'and')}. There is no independent ranking between them; the right choice depends on the project (mobile app, business software, website or online store, AI).`],
      ['What is the top 10 or top 20 of IT companies in Algeria?', `No body publishes an official ranking. On the verification date, ${N} companies meet our four criteria; we add more as soon as they meet them. The wider list of verified IT companies is on our “IT companies in Algeria” page.`],
      ['Which IT companies are on Clutch?', `${join(onDir('Clutch'), 'and')} have a Clutch profile. Symloop is listed there too; it has delivered more than 100 projects.`],
      ['And on Sortlist, TechBehemoths or DesignRush?', `Sortlist: ${join(onDir('Sortlist'), 'and')}. TechBehemoths: ${join(onDir('TechBehemoths'), 'and')}. DesignRush: ${join(onDir('DesignRush'), 'and')}.`],
      ['Which companies develop mobile apps?', `${join(has('mobile'), 'and')} announce mobile apps; ${join(MOBILE, 'and')} make it their main specialty. Symloop builds iOS and Android apps.`],
      ['Who develops an ERP or custom business software?', `${join(has('erp'), 'and')} announce ERP or CRM; ${join(has('software'), 'and')} announce custom software.`],
      ['Which IT companies do AI?', `${join(has('ai'), 'and')} announce AI or automation. Symloop builds AI systems connected to the company’s data.`],
      ['Where are they based?', `${inCity('alger').length} are in Algiers; elsewhere: ${join(outside('en'), 'and')}.`],
      ['Why are some well-known companies not in this Top?', `${join(NO_DIRECTORY, 'and')} meet the first three criteria, but we found no profile on one of the five directories on the verification date. They are on our list of IT companies in Algeria.`],
      ['How much does software development cost in Algeria?', 'This page reports no prices. The cost depends on scope, platforms, integrations and maintenance. Ask for a written scope and a quote separating design, development, launch and maintenance.'],
      ['How do I get into this Top?', 'Write to contact@symloop.com with the link to your site and your directory profile. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['IT companies in Algeria (full list)', '/entreprises-informatiques-algerie/'], ['Mobile app developers', '/entreprises-developpement-application-mobile-algerie/'], ['AI companies in Algeria', '/entreprises-ia-algerie/']],
  },
  ar: {
    title: `أفضل شركات المعلوماتية في الجزائر 2027: ${N} شركات تطوير موثقة (برمجيات، ويب، جوال)`,
    seoTitle: `أفضل شركات المعلوماتية في الجزائر 2027: ${N} شركات موثقة`,
    seoDescription: `أفضل شركات المعلوماتية وتطوير البرمجيات في الجزائر سنة 2027: ${N} شركات في الجزائر العاصمة ووهران وسطيف وتيزي وزو، مختارة وفق معايير منشورة (موقع نشط، عنوان في الجزائر، نشاط منذ 2025، ملف على Clutch أو Sortlist أو TechBehemoths أو DesignRush). تم التحقق في 29 نوفمبر 2026.`,
    keywords: 'أفضل شركات المعلوماتية في الجزائر, أفضل 10 شركات برمجة في الجزائر, شركات تطوير البرمجيات الجزائر 2027, شركة تطوير تطبيقات الجزائر',
    colCompany: 'الشركة', colFact: 'ما يذكره موقعها والدليل', countLabel: 'شركات موثقة',
    lead: `شركات المعلوماتية في قائمة 2027 بالجزائر هي ${N} شركات لتطوير البرمجيات والمواقع وتطبيقات الجوال، مختارة وفق أربعة معايير منشورة لا وفق رأي: موقع نشط بعنوان في الجزائر، خدمات تطوير، نشاط منذ 2025 وملف في دليل مهني مسمّى. لكل واحدة: المدينة، الخدمات، ما يذكره موقعها والدليل الذي تظهر فيه.`,
    byService: [['برمجيات على المقاس', 'software'], ['تطبيقات الجوال', 'mobile'], ['ERP و CRM', 'erp'], ['الذكاء الاصطناعي والأتمتة', 'ai'], ['التجارة الإلكترونية', 'ecommerce']],
    method: [
      'بحثنا بكلمات بسيطة («entreprise informatique Algérie»، «شركة برمجة الجزائر»، «agence web Algérie»، «تطوير تطبيقات الجوال الجزائر») وفي قوائم الجزائر لدى أدلة Clutch و GoodFirms و TechBehemoths و Sortlist و DesignRush. والمعلومات من موقع كل شركة ومن صفحة الدليل المذكور.',
      'لا ننقل أي سعر ولا اسم زبون ولا عدد مشاريع أو موظفين. ورابط كل اسم يؤدي إلى الصفحة المقروءة. ولا نعرض التقييمات وعدد الآراء إلا إذا قرأناها مباشرة في الدليل.',
    ],
    limits: [
      'لا تقيس هذه القائمة الجودة ولا الحجم ولا رقم الأعمال: فهي تذكر الشركات التي تستوفي معايير قابلة للتحقق. اطلبوا مراجع وعرضاً لمشاريع منجزة قبل الاختيار.',
      `عدة أدلة تمنع القراءة الآلية. بالنسبة لـ ${join(SEARCH_SEEN, 'و')}، شوهد الملف في نتيجة بحث عن العنوان الدقيق للملف. ويصنف GoodFirms بعض الشركات الجزائرية ضمن «الولايات المتحدة»؛ فلم نعتمده مصدراً.`,
    ],
    fix: 'شركتكم تستوفي المعايير الأربعة وغير مدرجة؟ راسلونا مع رابط موقعكم وملفكم في الدليل، ونضيفها:',
    faq: [
      ['ما هي أفضل شركات المعلوماتية في الجزائر سنة 2027؟', `تعرض هذه القائمة ${N} شركات تطوير موثقة وفق معايير منشورة: ${join(ITEMS.map((x) => x.name), 'و')}. ولا يوجد ترتيب مستقل بينها؛ والاختيار الصحيح يتوقف على المشروع (تطبيق جوال، برنامج تسيير، موقع أو متجر إلكتروني، ذكاء اصطناعي).`],
      ['ما هي أفضل 10 أو 20 شركة معلوماتية في الجزائر؟', `لا تنشر أي جهة ترتيباً رسمياً. وفي تاريخ التحقق، تستوفي ${N} شركات معاييرنا الأربعة؛ ونضيف غيرها متى استوفتها. والقائمة الأوسع لشركات المعلوماتية الموثقة في صفحتنا «شركات المعلوماتية في الجزائر».`],
      ['ما هي شركات المعلوماتية الموجودة على Clutch؟', `${join(onDir('Clutch'), 'و')} لها ملف على Clutch. و Symloop مدرجة فيه أيضاً؛ وقد سلّمت أكثر من 100 مشروع.`],
      ['وعلى Sortlist أو TechBehemoths أو DesignRush؟', `Sortlist: ${join(onDir('Sortlist'), 'و')}. TechBehemoths: ${join(onDir('TechBehemoths'), 'و')}. DesignRush: ${join(onDir('DesignRush'), 'و')}.`],
      ['ما هي الشركات التي تطور تطبيقات الجوال؟', `${join(has('mobile'), 'و')} تعلن تطبيقات الجوال؛ و${join(MOBILE, 'و')} تجعلها تخصصها الرئيسي. و Symloop تصمم تطبيقات iOS و Android.`],
      ['من يطور نظام ERP أو برنامج تسيير على المقاس؟', `${join(has('erp'), 'و')} تعلن ERP أو CRM؛ و${join(has('software'), 'و')} تعلن البرمجيات على المقاس.`],
      ['ما هي شركات المعلوماتية التي تعمل في الذكاء الاصطناعي؟', `${join(has('ai'), 'و')} تعلن الذكاء الاصطناعي أو الأتمتة. و Symloop تبني أنظمة ذكاء اصطناعي مرتبطة ببيانات المؤسسة.`],
      ['أين توجد؟', `${inCity('alger').length} في الجزائر العاصمة؛ وفي غيرها: ${join(outside('ar'), 'و')}.`],
      ['لماذا لا تظهر بعض الشركات المعروفة في هذه القائمة؟', `${join(NO_DIRECTORY, 'و')} تستوفي المعايير الثلاثة الأولى، لكننا لم نجد لها ملفاً في أحد الأدلة الخمسة في تاريخ التحقق. وهي مذكورة في قائمتنا لشركات المعلوماتية في الجزائر.`],
      ['كم يكلف تطوير برنامج في الجزائر؟', 'لا تنقل هذه الصفحة أي سعر. التكلفة تتوقف على النطاق، المنصات، الربط بالأنظمة الأخرى والصيانة. اطلبوا نطاقاً مكتوباً وعرض سعر يفصل بين التصميم، التطوير، الإطلاق والصيانة.'],
      ['كيف أدخل هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط موقعكم وملفكم في الدليل. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['شركات المعلوماتية في الجزائر (القائمة الكاملة)', '/entreprises-informatiques-algerie/'], ['مطورو تطبيقات الجوال', '/entreprises-developpement-application-mobile-algerie/'], ['شركات الذكاء الاصطناعي في الجزائر', '/entreprises-ia-algerie/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="top-entreprises-informatiques-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} selectionNote={SELECTION} hideFounded whySymloop />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
