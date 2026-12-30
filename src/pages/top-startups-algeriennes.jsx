// /top-startups-algeriennes/ — source page: "Top" list of Algerian tech startups with a published
// selection rule (own product page, a tech product used by customers, activity since 2025, a named
// outside source). FR / EN / AR. Alphabetical, no ranking. The wider list stays on /startups-algeriennes/.
// Data: src/data/sources/algeria-top-startups.js.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { STARTUPS, LEFT_OUT, VERIFIED_ON } from '../data/sources/algeria-top-startups';

const MONTHS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ar: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
};
const SRC = { fr: 'Source extérieure : ', en: 'Outside source: ', ar: 'مصدر خارجي: ' };
const when = (d, L) => (d ? ` (${MONTHS[L][Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)})` : '');
const ITEMS = STARTUPS.map((x) => ({ ...x, services: [x.name], note: Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, `${x.note[l]} ${SRC[l]}${x.trace.map((t) => `${t.name}${when(t.date, l)}`).join(', ')}.`])) }));
const PRODUCT = Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, Object.fromEntries(STARTUPS.map((x) => [x.name, x.product[l]]))]));
const N = ITEMS.length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const inSector = (s) => ITEMS.filter((x) => x.focus === s).map((x) => x.name);
const FUNDED = ITEMS.filter((x) => x.trace.some((t) => t.type === 'funding')).map((x) => x.name);
const AWARDED = ITEMS.filter((x) => x.trace.some((t) => t.type === 'award')).map((x) => x.name);
const MOBILE = ITEMS.filter((x) => x.platforms.includes('android') || x.platforms.includes('ios')).map((x) => x.name);

const SECTORS = {
  fr: { fintech: 'Paiement et fintech', logistics: 'Livraison et logistique', ecommerce: 'Commerce, annonces et livraison de repas', health: 'Santé', education: 'Éducation', jobs: 'Emploi', realestate: 'Immobilier', legal: 'Droit', travel: 'Voyage', mobility: 'Mobilité', saas: 'Logiciels pour les entreprises' },
  en: { fintech: 'Payments and fintech', logistics: 'Delivery and logistics', ecommerce: 'Commerce, classifieds and food delivery', health: 'Health', education: 'Education', jobs: 'Jobs', realestate: 'Real estate', legal: 'Legal', travel: 'Travel', mobility: 'Mobility', saas: 'Software for businesses' },
  ar: { fintech: 'الدفع والتكنولوجيا المالية', logistics: 'التوصيل والإمداد', ecommerce: 'التجارة والإعلانات وتوصيل الوجبات', health: 'الصحة', education: 'التعليم', jobs: 'التشغيل', realestate: 'العقار', legal: 'القانون', travel: 'السفر', mobility: 'التنقل', saas: 'برمجيات للمؤسسات' },
};
const SELECTION = {
  fr: `Le Top retient ${N} startups qui remplissent quatre conditions à la date de vérification : la page de leur produit s’ouvre et elles se disent algériennes ou installées en Algérie ; elles vendent un produit technologique utilisé par des clients (application, plateforme, logiciel en ligne, place de marché), pas un service d’agence ; elles montrent une activité depuis 2025 ; une source extérieure nommée les cite (presse, levée de fonds, prix, incubateur). Les startups sont classées par ordre alphabétique, sans classement de valeur.`,
  en: `The Top keeps ${N} startups that meet four conditions on the verification date: their product page loads and they say they are Algerian or based in Algeria; they sell a technology product used by customers (app, platform, online software, marketplace), not an agency service; they show activity since 2025; a named outside source mentions them (press, funding round, award, incubator). The startups are in alphabetical order, with no ranking of value.`,
  ar: `تحتفظ القائمة بـ ${N} شركة ناشئة تستوفي أربعة شروط في تاريخ التحقق: صفحة منتجها تفتح وتقدم نفسها كجزائرية أو مقيمة في الجزائر؛ تبيع منتجاً تكنولوجياً يستعمله الزبائن (تطبيق، منصة، برنامج عبر الإنترنت، سوق إلكترونية)، لا خدمة وكالة؛ تُظهر نشاطاً منذ 2025؛ ويذكرها مصدر خارجي مسمّى (صحافة، جولة تمويل، جائزة، حاضنة). والشركات مرتبة أبجدياً، دون ترتيب للقيمة.`,
};

const CONTENT = {
  fr: {
    title: `Top startups algériennes 2027 : ${N} startups tech vérifiées (fintech, livraison, santé, éducation)`,
    seoTitle: `Top startups algériennes 2027 : ${N} startups tech vérifiées`,
    seoDescription: `Top des startups algériennes en 2027 : ${N} startups technologiques retenues sur des critères publiés (produit en ligne, activité depuis 2025, source extérieure nommée) : paiement, livraison, santé, éducation, voyage, emploi, logiciels. Vérifié le 29 novembre 2026.`,
    keywords: 'top startups algériennes, meilleures startups algérie 2027, startup algérienne, startups tech algérie, fintech algérie startup, startup livraison algérie, startup santé algérie, startups qui ont levé des fonds algérie',
    colCompany: 'Startup', colDoes: 'Produit', colFact: 'Ce que sa page indique, et la source extérieure', countLabel: 'startups vérifiées',
    lead: `Les startups algériennes du Top 2027 sont ${N} entreprises technologiques dont le produit est utilisé aujourd’hui, en paiement, livraison, santé, éducation, voyage, emploi et logiciels pour les entreprises, retenues sur quatre critères publiés plutôt que sur un avis. Pour chacune : le produit, les plateformes, ce que sa page indique et la source extérieure qui la cite.`,
    byService: [],
    method: [
      'Nous avons cherché avec des mots simples (« startup algérienne », « startup Algérie 2026 », « startup algérienne lève des fonds »), dans la presse tech et économique algérienne et dans les pages de prix et d’incubateurs. Les faits viennent de la page du produit (site ou fiche de l’App Store quand le site n’affiche rien) et de la source extérieure nommée dans sa ligne.',
      'Nous ne reprenons ni montant levé, ni nombre d’utilisateurs, de téléchargements ou d’employés, ni nom de fondateur. Le lien de chaque nom mène à la page lue.',
    ],
    limits: [
      'Ce Top ne mesure ni la taille, ni la croissance, ni la valeur des startups : il dit lesquelles remplissent des critères vérifiables. Plusieurs sources extérieures datent d’avant 2025 ; l’activité depuis 2025 est alors vérifiée sur le produit lui-même (version de l’application, date du site).',
      'Pour Gifty, Namlatic, VÖLZ et Wajeez, le site n’affichait que son titre à la date de vérification : la fiche de l’App Store a servi de page du produit.',
    ],
    fix: 'Votre startup remplit les quatre critères et manque ? Écrivez-nous avec le lien de votre produit et de la source extérieure, nous l’ajoutons :',
    faq: [
      ['Quelles sont les meilleures startups algériennes en 2027 ?', `Ce Top présente ${N} startups vérifiées sur des critères publiés : ${join(ITEMS.map((x) => x.name), 'et')}. Il n’existe pas de classement officiel ; la liste suit l’ordre alphabétique.`],
      ['Quelles startups algériennes ont levé des fonds ?', `Une levée de fonds est rapportée par une source nommée pour ${join(FUNDED, 'et')}. La page ne reprend aucun montant.`],
      ['Quelles sont les startups fintech et de paiement en Algérie ?', `${join(inSector('fintech'), 'et')}.`],
      ['Quelles startups font de la livraison en Algérie ?', `Logistique pour les boutiques en ligne : ${join(inSector('logistics'), 'et')}. Livraison de repas et de courses : Qooxy et Wajeez. Super-application : Yassir.`],
      ['Quelles startups de santé existent en Algérie ?', `${join(inSector('health'), 'et')} proposent la recherche de médecins et la prise de rendez-vous.`],
      ['Quelles startups d’éducation existent en Algérie ?', `${join(inSector('education'), 'et')}.`],
      ['Quelles startups algériennes ont reçu un prix ?', `${join(AWARDED, 'et')} sont citées pour un prix par une source nommée.`],
      ['Quelles startups algériennes ont une application mobile ?', `${join(MOBILE, 'et')} ont une application Android ou iOS.`],
      ['Pourquoi certaines startups connues ne figurent-elles pas dans ce Top ?', `${join(LEFT_OUT, 'et')} ont été vérifiées mais ne remplissaient pas l’un des critères à la date de vérification (activité depuis 2025 ou source extérieure nommée). La liste plus large se trouve sur notre page des startups algériennes.`],
      ['Comment créer une startup tech en Algérie ?', 'Cette page ne traite pas des démarches administratives ni du label. Pour le produit lui-même, nos pages sur la création d’une application mobile et d’une plateforme web décrivent les choix techniques à faire.'],
      ['Comment entrer dans ce Top ?', 'Écrivez à contact@symloop.com avec le lien de votre produit et de la source extérieure. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Startups algériennes (liste complète)', '/startups-algeriennes/'], ['Fintech en Algérie', '/fintech-algerie/'], ['Incubateurs en Algérie', '/incubateurs-algerie/'], ['Top entreprises d’IA', '/top-entreprises-ia-algerie/']],
  },
  en: {
    title: `Top Algerian startups 2027: ${N} verified tech startups (fintech, delivery, health, education)`,
    seoTitle: `Top Algerian startups 2027: ${N} verified tech startups`,
    seoDescription: `Top Algerian startups in 2027: ${N} technology startups selected on published criteria (product online, activity since 2025, a named outside source): payments, delivery, health, education, travel, jobs, software. Verified on 29 November 2026.`,
    keywords: 'top algerian startups, best startups algeria 2027, algerian tech startups, fintech startups algeria, delivery startups algeria, health startups algeria, funded startups algeria',
    colCompany: 'Startup', colDoes: 'Product', colFact: 'What its page states, and the outside source', countLabel: 'verified startups',
    lead: `The Top 2027 Algerian startups are ${N} technology companies whose product is in use today, in payments, delivery, health, education, travel, jobs and business software, selected on four published criteria rather than an opinion. For each one: the product, platforms, what its page states and the outside source that mentions it.`,
    byService: [],
    method: [
      'We searched with simple words (“Algerian startup”, “startup Algeria 2026”, “Algerian startup raises funds”), in the Algerian tech and business press and on award and incubator pages. The facts come from the product page (site, or App Store page when the site shows nothing) and from the outside source named in its row.',
      'We report no amounts raised, no user, download or employee counts, and no founders’ names. Each name links to the page read.',
    ],
    limits: [
      'This Top does not measure size, growth or value: it says which startups meet verifiable criteria. Several outside sources predate 2025; activity since 2025 is then checked on the product itself (app version, site date).',
      'For Gifty, Namlatic, VÖLZ and Wajeez, the site showed only its title on the verification date: the App Store page served as the product page.',
    ],
    fix: 'Your startup meets the four criteria and is missing? Write to us with the link to your product and the outside source, and we add it:',
    faq: [
      ['What are the best Algerian startups in 2027?', `This Top presents ${N} startups verified on published criteria: ${join(ITEMS.map((x) => x.name), 'and')}. There is no official ranking; the list is alphabetical.`],
      ['Which Algerian startups have raised funds?', `A funding round is reported by a named source for ${join(FUNDED, 'and')}. The page reports no amounts.`],
      ['Which are the fintech and payment startups in Algeria?', `${join(inSector('fintech'), 'and')}.`],
      ['Which startups do delivery in Algeria?', `Logistics for online stores: ${join(inSector('logistics'), 'and')}. Food and grocery delivery: Qooxy and Wajeez. Super-app: Yassir.`],
      ['Which health startups exist in Algeria?', `${join(inSector('health'), 'and')} offer doctor search and booking.`],
      ['Which education startups exist in Algeria?', `${join(inSector('education'), 'and')}.`],
      ['Which Algerian startups received an award?', `${join(AWARDED, 'and')} are mentioned for an award by a named source.`],
      ['Which Algerian startups have a mobile app?', `${join(MOBILE, 'and')} have an Android or iOS app.`],
      ['Why are some well-known startups not in this Top?', `${join(LEFT_OUT, 'and')} were checked but did not meet one of the criteria on the verification date (activity since 2025 or a named outside source). The wider list is on our Algerian startups page.`],
      ['How do I build a tech startup in Algeria?', 'This page does not cover administrative steps or the label. For the product itself, our pages on building a mobile app and a web platform describe the technical choices to make.'],
      ['How do I get into this Top?', 'Write to contact@symloop.com with the link to your product and the outside source. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Algerian startups (full list)', '/startups-algeriennes/'], ['Fintech in Algeria', '/fintech-algerie/'], ['Incubators in Algeria', '/incubateurs-algerie/'], ['Top AI companies', '/top-entreprises-ia-algerie/']],
  },
  ar: {
    title: `أفضل الشركات الناشئة الجزائرية 2027: ${N} شركة ناشئة تقنية موثقة (التكنولوجيا المالية، التوصيل، الصحة، التعليم)`,
    seoTitle: `أفضل الشركات الناشئة الجزائرية 2027: ${N} شركة ناشئة موثقة`,
    seoDescription: `أفضل الشركات الناشئة الجزائرية سنة 2027: ${N} شركة ناشئة تكنولوجية مختارة وفق معايير منشورة (منتج متاح، نشاط منذ 2025، مصدر خارجي مسمّى): الدفع، التوصيل، الصحة، التعليم، السفر، التشغيل، البرمجيات. تم التحقق في 29 نوفمبر 2026.`,
    keywords: 'أفضل الشركات الناشئة الجزائرية, الشركات الناشئة في الجزائر 2027, شركة ناشئة جزائرية, شركات ناشئة تكنولوجيا مالية الجزائر, شركات ناشئة توصيل الجزائر',
    colCompany: 'الشركة الناشئة', colDoes: 'المنتج', colFact: 'ما تذكره صفحتها، والمصدر الخارجي', countLabel: 'شركة ناشئة موثقة',
    lead: `الشركات الناشئة الجزائرية في قائمة 2027 هي ${N} مؤسسة تكنولوجية منتجها مستعمل اليوم، في الدفع والتوصيل والصحة والتعليم والسفر والتشغيل والبرمجيات للمؤسسات، مختارة وفق أربعة معايير منشورة لا وفق رأي. لكل واحدة: المنتج، المنصات، ما تذكره صفحتها والمصدر الخارجي الذي يذكرها.`,
    byService: [],
    method: [
      'بحثنا بكلمات بسيطة («شركة ناشئة جزائرية»، «startup Algérie 2026»، «شركة ناشئة جزائرية تجمع تمويلاً») في الصحافة التقنية والاقتصادية الجزائرية وفي صفحات الجوائز والحاضنات. والمعلومات من صفحة المنتج (الموقع، أو صفحة App Store حين لا يعرض الموقع شيئاً) ومن المصدر الخارجي المذكور في سطرها.',
      'لا ننقل أي مبلغ تمويل ولا عدد مستخدمين أو تنزيلات أو موظفين ولا أسماء المؤسسين. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
    ],
    limits: [
      'لا تقيس هذه القائمة الحجم ولا النمو ولا القيمة: فهي تذكر الشركات التي تستوفي معايير قابلة للتحقق. وعدة مصادر خارجية سابقة لسنة 2025؛ فيُتحقق حينها من النشاط منذ 2025 على المنتج نفسه (إصدار التطبيق، تاريخ الموقع).',
      'بالنسبة لـ Gifty و Namlatic و VÖLZ و Wajeez، لم يعرض الموقع سوى عنوانه في تاريخ التحقق: فاعتُمدت صفحة App Store صفحةً للمنتج.',
    ],
    fix: 'شركتكم الناشئة تستوفي المعايير الأربعة وغير مدرجة؟ راسلونا مع رابط منتجكم والمصدر الخارجي، ونضيفها:',
    faq: [
      ['ما هي أفضل الشركات الناشئة الجزائرية سنة 2027؟', `تعرض هذه القائمة ${N} شركة ناشئة موثقة وفق معايير منشورة: ${join(ITEMS.map((x) => x.name), 'و')}. ولا يوجد ترتيب رسمي؛ والقائمة مرتبة أبجدياً.`],
      ['ما هي الشركات الناشئة الجزائرية التي جمعت تمويلاً؟', `يذكر مصدر مسمّى جولة تمويل لـ ${join(FUNDED, 'و')}. ولا تنقل الصفحة أي مبلغ.`],
      ['ما هي الشركات الناشئة في الدفع والتكنولوجيا المالية في الجزائر؟', `${join(inSector('fintech'), 'و')}.`],
      ['ما هي الشركات الناشئة في التوصيل بالجزائر؟', `الإمداد للمتاجر الإلكترونية: ${join(inSector('logistics'), 'و')}. توصيل الوجبات والمشتريات: Qooxy و Wajeez. التطبيق الشامل: Yassir.`],
      ['ما هي الشركات الناشئة في الصحة بالجزائر؟', `${join(inSector('health'), 'و')} تقترح البحث عن الأطباء وحجز المواعيد.`],
      ['ما هي الشركات الناشئة في التعليم بالجزائر؟', `${join(inSector('education'), 'و')}.`],
      ['ما هي الشركات الناشئة الجزائرية التي نالت جائزة؟', `${join(AWARDED, 'و')} مذكورة لجائزة من طرف مصدر مسمّى.`],
      ['ما هي الشركات الناشئة الجزائرية التي لها تطبيق جوال؟', `${join(MOBILE, 'و')} لها تطبيق Android أو iOS.`],
      ['لماذا لا تظهر بعض الشركات الناشئة المعروفة في هذه القائمة؟', `تم التحقق من ${join(LEFT_OUT, 'و')} لكنها لم تستوفِ أحد المعايير في تاريخ التحقق (النشاط منذ 2025 أو مصدر خارجي مسمّى). والقائمة الأوسع في صفحتنا للشركات الناشئة الجزائرية.`],
      ['كيف أنشئ شركة ناشئة تقنية في الجزائر؟', 'لا تتناول هذه الصفحة الإجراءات الإدارية ولا العلامة. أما المنتج نفسه، فصفحاتنا حول إنشاء تطبيق جوال ومنصة ويب تصف الخيارات التقنية الواجب اتخاذها.'],
      ['كيف أدخل هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط منتجكم والمصدر الخارجي. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['الشركات الناشئة الجزائرية (القائمة الكاملة)', '/startups-algeriennes/'], ['التكنولوجيا المالية في الجزائر', '/fintech-algerie/'], ['الحاضنات في الجزائر', '/incubateurs-algerie/'], ['أفضل شركات الذكاء الاصطناعي', '/top-entreprises-ia-algerie/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="top-startups-algeriennes" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={SECTORS} serviceLabels={PRODUCT} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
