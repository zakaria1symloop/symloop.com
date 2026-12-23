// /agences-marketing-digital-algerie/ — source page: digital marketing and SEO agencies in Algeria
// (FR / EN / AR). Data: src/data/sources/algeria-digital-marketing-agencies.js. Alphabetical, no
// ranking, no prices; partner badges reported as each site states them. Symloop is not listed.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList, { CITY_LABELS } from '../components/source/SourceList';
import { AGENCIES, VERIFIED_ON } from '../data/sources/algeria-digital-marketing-agencies';

const kind = (x) => (x.services.includes('seo') && (x.services.includes('ads') || x.services.includes('social')) ? 'full' : x.services.includes('seo') ? 'seo' : 'social');
const DIRW = { fr: 'Profil d’annuaire : ', en: 'Directory profile: ', ar: 'ملف في دليل: ' };
const ITEMS = AGENCIES.map((x) => ({ ...x, focus: kind(x), note: Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, x.dirs ? `${x.note[l]} ${DIRW[l]}${x.dirs.join(', ')}.` : x.note[l]])) }));
const N = ITEMS.length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const has = (k) => ITEMS.filter((x) => x.services.includes(k)).map((x) => x.name);
const tool = (t) => ITEMS.filter((x) => x.tools.some((y) => y.toLowerCase().includes(t))).map((x) => x.name);
const byKind = (k) => ITEMS.filter((x) => x.focus === k).map((x) => x.name);
const inCity = (c) => ITEMS.filter((x) => x.city === c).map((x) => x.name);
const CITIES = [...new Set(ITEMS.map((x) => x.city))];
const cityList = (L) => CITIES.map((c) => `${CITY_LABELS[L][c]} (${inCity(c).length})`);

const KIND_LABELS = {
  fr: { full: 'Référencement et publicité ou réseaux sociaux', seo: 'Référencement d’abord', social: 'Publicité et réseaux sociaux d’abord' },
  en: { full: 'SEO plus ads or social media', seo: 'SEO first', social: 'Ads and social media first' },
  ar: { full: 'تحسين الظهور مع الإعلان أو الشبكات الاجتماعية', seo: 'تحسين الظهور أولاً', social: 'الإعلان والشبكات الاجتماعية أولاً' },
};
const SERVICE = {
  fr: { seo: 'référencement (SEO)', ads: 'publicité en ligne', social: 'réseaux sociaux', content: 'contenu', email: 'emailing', analytics: 'mesure et rapports', web: 'sites web', design: 'identité visuelle', video: 'vidéo', influence: 'créateurs et influence' },
  en: { seo: 'SEO', ads: 'online ads', social: 'social media', content: 'content', email: 'emailing', analytics: 'tracking and reporting', web: 'websites', design: 'branding', video: 'video', influence: 'creators and influence' },
  ar: { seo: 'تحسين الظهور (SEO)', ads: 'الإعلان عبر الإنترنت', social: 'الشبكات الاجتماعية', content: 'المحتوى', email: 'البريد الإلكتروني', analytics: 'القياس والتقارير', web: 'المواقع', design: 'الهوية البصرية', video: 'الفيديو', influence: 'صناع المحتوى والمؤثرون' },
};
const SELECTION = {
  fr: `Nous retenons ${N} agences dont le propre site s’ouvre, indique une ville en Algérie, décrit au moins deux services de marketing digital (référencement, publicité en ligne, réseaux sociaux, contenu, emailing, mesure) et montre une activité depuis 2025. Elles sont classées par ordre alphabétique, sans classement de valeur.`,
  en: `We keep ${N} agencies whose own site loads, states a city in Algeria, describes at least two digital marketing services (SEO, online ads, social media, content, emailing, tracking) and shows activity since 2025. They are in alphabetical order, with no ranking of value.`,
  ar: `نحتفظ بـ ${N} وكالة يفتح موقعها، يذكر مدينة في الجزائر، يصف خدمتين على الأقل من التسويق الرقمي (تحسين الظهور، الإعلان عبر الإنترنت، الشبكات الاجتماعية، المحتوى، البريد الإلكتروني، القياس) ويُظهر نشاطاً منذ 2025. وهي مرتبة أبجدياً، دون ترتيب للقيمة.`,
};

const CONTENT = {
  fr: {
    title: `Agences de marketing digital et SEO en Algérie 2027 : ${N} agences vérifiées (référencement, publicité, réseaux sociaux)`,
    seoTitle: `Agence marketing digital Algérie 2027 : ${N} agences SEO et publicité vérifiées`,
    seoDescription: `Agences de marketing digital et de référencement (SEO) en Algérie en 2027 : ${N} agences vérifiées à Alger, Oran, Béjaïa, Constantine, Blida et Tizi Ouzou, avec leurs services (SEO, Google Ads, Meta, TikTok, réseaux sociaux, contenu, mesure). Vérifié le 29 novembre 2026.`,
    keywords: 'agence marketing digital algérie, agence marketing digital alger, agence seo algérie, référencement naturel algérie, agence digitale algérie, agence social media algérie, agence google ads algérie, agence publicité facebook algérie, agence marketing oran, agence marketing béjaïa',
    colCompany: 'Agence', colDoes: 'Services', colFact: 'Ce que son site indique', countLabel: 'agences vérifiées',
    lead: `Les agences de marketing digital en Algérie, selon leur propre site : cette liste présente ${N} agences à Alger, Oran, Béjaïa, Constantine, Blida et Tizi Ouzou qui font du référencement, de la publicité en ligne (Google, Meta, TikTok), de la gestion de réseaux sociaux, du contenu et de la mesure. Pour chacune : la ville, les services, et ce que son site en dit.`,
    byService: [['Référencement (SEO)', 'seo'], ['Publicité en ligne', 'ads'], ['Réseaux sociaux', 'social'], ['Emailing', 'email'], ['Mesure et rapports', 'analytics']],
    method: [
      'Nous avons cherché avec des mots simples : « agence marketing digital Algérie », « agence marketing digital Alger », « agence SEO Algérie », « référencement naturel Algérie », « agence digitale Oran », « وكالة تسويق رقمي الجزائر », et dans les listes Algérie de Clutch et Sortlist. Les faits viennent du site de chaque agence.',
      'Nous ne reprenons ni prix, ni nom de client, ni chiffre de résultats, d’abonnés ou d’employés. Les mentions de partenariat (Google, Meta) sont reprises comme le site les affiche, sans vérification auprès de Google ou de Meta. Le lien de chaque nom mène à la page lue.',
    ],
    limits: [
      'Nous n’avons fait appel à aucune de ces agences : ce qui est indiqué est ce que chacune annonce. Demandez des exemples de campagnes, l’accès à vos propres comptes publicitaires et un rapport type avant de choisir.',
      'Ads Momentum indique sur son site appartenir au même groupe qu’Optiimyzer. Plusieurs pages « Top 10 » publiées en ligne citent des agences introuvables ; nous ne les avons pas utilisées. Aucune agence vérifiée n’indique Sétif ou Annaba comme ville à la date de vérification.',
    ],
    fix: 'Une information est fausse, ou votre agence manque ? Écrivez-nous avec le lien de la page qui décrit vos services, nous corrigeons :',
    faq: [
      ['Quelle est la meilleure agence de marketing digital en Algérie ?', `Aucun classement indépendant n’existe. Cette liste présente ${N} agences vérifiées : ${join(ITEMS.map((x) => x.name), 'et')}. Le bon choix dépend de votre besoin (référencement, publicité, réseaux sociaux) et de votre ville.`],
      ['Quelles agences font du référencement (SEO) en Algérie ?', `${join(has('seo'), 'et')} annoncent le référencement. ${join(byKind('seo'), 'et')} en font leur activité principale.`],
      ['Quelles agences gèrent la publicité Google Ads ?', `${join(tool('google'), 'et')} citent Google Ads ou Google sur leur site.`],
      ['Quelles agences gèrent la publicité Facebook, Instagram ou TikTok ?', `Meta, Facebook ou Instagram : ${join(tool('meta').concat(tool('facebook')).filter((v, i, a) => a.indexOf(v) === i), 'et')}. TikTok : ${join(tool('tiktok'), 'et')}.`],
      ['Quelles agences gèrent les réseaux sociaux (community management) ?', `${join(has('social'), 'et')}.`],
      ['Quelles agences font de l’emailing ?', `${join(has('email'), 'et')}.`],
      ['Où sont-elles installées ?', `${join(cityList('fr'), 'et')}.`],
      ['Quelles agences affichent un partenariat Google ou Meta ?', 'WEBMINDS affiche les mentions Google Partner et Meta Business Partner sur son site. Nous ne les avons pas vérifiées auprès de Google ou de Meta ; ces deux sociétés publient leurs propres annuaires de partenaires.'],
      ['Combien coûte une agence de marketing digital en Algérie ?', 'Cette page ne reprend aucun prix. Le coût dépend des services, du nombre de réseaux, de la production de contenu et du budget publicitaire, qui se paie à part. Demandez une offre qui sépare les honoraires de l’agence et le budget versé aux plateformes.'],
      ['Que vérifier avant de choisir une agence ?', 'Que les comptes publicitaires, les pages et les outils de mesure sont à votre nom, que le rapport mensuel montre les demandes ou les ventes obtenues et pas seulement les vues, et que vous pouvez arrêter le contrat sans perdre vos comptes.'],
      ['Comment ajouter mon agence ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit vos services. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Agences de communication à Alger', '/agences-communication-alger/'], ['Agences web en Algérie', '/agences-web-algerie/'], ['Choisir une agence de développement web', '/blog/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom/']],
  },
  en: {
    title: `Digital marketing and SEO agencies in Algeria 2027: ${N} verified agencies (SEO, ads, social media)`,
    seoTitle: `Digital marketing agencies in Algeria 2027: ${N} verified SEO and ads agencies`,
    seoDescription: `Digital marketing and SEO agencies in Algeria in 2027: ${N} verified agencies in Algiers, Oran, Béjaïa, Constantine, Blida and Tizi Ouzou, with their services (SEO, Google Ads, Meta, TikTok, social media, content, tracking). Verified on 29 November 2026.`,
    keywords: 'digital marketing agency algeria, digital marketing agency algiers, seo agency algeria, social media agency algeria, google ads agency algeria, facebook ads agency algeria',
    colCompany: 'Agency', colDoes: 'Services', colFact: 'What its site says', countLabel: 'verified agencies',
    lead: `Digital marketing agencies in Algeria, according to their own sites: this list presents ${N} agencies in Algiers, Oran, Béjaïa, Constantine, Blida and Tizi Ouzou doing SEO, online ads (Google, Meta, TikTok), social media management, content and tracking. For each one: the city, services and what its site says.`,
    byService: [['SEO', 'seo'], ['Online ads', 'ads'], ['Social media', 'social'], ['Emailing', 'email'], ['Tracking and reporting', 'analytics']],
    method: [
      'We searched with simple words such as “digital marketing agency Algeria”, “SEO agency Algeria”, “social media agency Algeria”, and in the Algeria listings of Clutch and Sortlist. The facts come from each agency’s own site.',
      'We report no prices, client names, result, follower or employee figures. Partner labels (Google, Meta) are reported as each site shows them, not checked with Google or Meta. Each name links to the page read.',
    ],
    limits: [
      'We hired none of these agencies: what is shown is what each one announces. Ask for campaign examples, access to your own ad accounts and a sample report before choosing.',
      'Ads Momentum states on its site that it belongs to the same group as Optiimyzer. Several “Top 10” pages online name agencies that cannot be found; we did not use them. No verified agency names Sétif or Annaba as its city on the verification date.',
    ],
    fix: 'Something is wrong, or your agency is missing? Write to us with the link to the page describing your services, and we correct it:',
    faq: [
      ['What is the best digital marketing agency in Algeria?', `No independent ranking exists. This list presents ${N} verified agencies: ${join(ITEMS.map((x) => x.name), 'and')}. The right choice depends on your need (SEO, ads, social media) and your city.`],
      ['Which agencies do SEO in Algeria?', `${join(has('seo'), 'and')} announce SEO. ${join(byKind('seo'), 'and')} make it their main activity.`],
      ['Which agencies manage Google Ads?', `${join(tool('google'), 'and')} name Google Ads or Google on their sites.`],
      ['Which agencies manage Facebook, Instagram or TikTok ads?', `Meta, Facebook or Instagram: ${join(tool('meta').concat(tool('facebook')).filter((v, i, a) => a.indexOf(v) === i), 'and')}. TikTok: ${join(tool('tiktok'), 'and')}.`],
      ['Which agencies manage social media (community management)?', `${join(has('social'), 'and')}.`],
      ['Which agencies do emailing?', `${join(has('email'), 'and')}.`],
      ['Where are they based?', `${join(cityList('en'), 'and')}.`],
      ['Which agencies show a Google or Meta partnership?', 'WEBMINDS shows Google Partner and Meta Business Partner labels on its site. We did not check them with Google or Meta; both companies publish their own partner directories.'],
      ['How much does a digital marketing agency cost in Algeria?', 'This page reports no prices. The cost depends on the services, the number of networks, content production and the ad budget, which is paid separately. Ask for an offer separating the agency’s fees from the budget paid to the platforms.'],
      ['What should I check before choosing an agency?', 'That the ad accounts, pages and tracking tools are in your name, that the monthly report shows the requests or sales obtained and not only views, and that you can end the contract without losing your accounts.'],
      ['How do I add my agency?', 'Write to contact@symloop.com with the link to the page describing your services. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Communication agencies in Algiers', '/agences-communication-alger/'], ['Web agencies in Algeria', '/agences-web-algerie/'], ['Choosing a web development agency', '/blog/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom/']],
  },
  ar: {
    title: `وكالات التسويق الرقمي وتحسين الظهور في الجزائر 2027: ${N} وكالة موثقة (SEO، الإعلان، الشبكات الاجتماعية)`,
    seoTitle: `وكالات التسويق الرقمي في الجزائر 2027: ${N} وكالة موثقة`,
    seoDescription: `وكالات التسويق الرقمي وتحسين الظهور في الجزائر سنة 2027: ${N} وكالة موثقة في الجزائر العاصمة ووهران وبجاية وقسنطينة والبليدة وتيزي وزو، مع خدماتها (SEO، Google Ads، Meta، TikTok، الشبكات الاجتماعية، المحتوى، القياس). تم التحقق في 29 نوفمبر 2026.`,
    keywords: 'وكالة تسويق رقمي الجزائر, وكالة تسويق رقمي الجزائر العاصمة, وكالة SEO الجزائر, تحسين الظهور الجزائر, وكالة إعلانات فيسبوك الجزائر',
    colCompany: 'الوكالة', colDoes: 'الخدمات', colFact: 'ما يذكره موقعها', countLabel: 'وكالة موثقة',
    lead: `وكالات التسويق الرقمي في الجزائر، حسب مواقعها: تعرض هذه القائمة ${N} وكالة في الجزائر العاصمة ووهران وبجاية وقسنطينة والبليدة وتيزي وزو تعمل في تحسين الظهور، الإعلان عبر الإنترنت (Google، Meta، TikTok)، تسيير الشبكات الاجتماعية، المحتوى والقياس. لكل واحدة: المدينة، الخدمات وما يذكره موقعها.`,
    byService: [['تحسين الظهور (SEO)', 'seo'], ['الإعلان عبر الإنترنت', 'ads'], ['الشبكات الاجتماعية', 'social'], ['البريد الإلكتروني', 'email'], ['القياس والتقارير', 'analytics']],
    method: [
      'بحثنا بكلمات بسيطة مثل «وكالة تسويق رقمي الجزائر» و«agence marketing digital Algérie» و«agence SEO Algérie»، وفي قوائم الجزائر لدى Clutch و Sortlist. والمعلومات من موقع كل وكالة.',
      'لا ننقل أي سعر ولا اسم زبون ولا أرقام نتائج أو متابعين أو موظفين. وتُنقل إشارات الشراكة (Google، Meta) كما يعرضها الموقع، دون التحقق منها لدى Google أو Meta. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
    ],
    limits: [
      'لم نتعامل مع أي من هذه الوكالات: المذكور هو ما تعلنه كل واحدة. اطلبوا أمثلة عن حملات، والوصول إلى حساباتكم الإعلانية، وتقريراً نموذجياً قبل الاختيار.',
      'تذكر Ads Momentum في موقعها أنها تنتمي إلى المجموعة نفسها مع Optiimyzer. وعدة صفحات «أفضل 10» منشورة على الإنترنت تذكر وكالات لا أثر لها؛ فلم نعتمدها. ولا تذكر أي وكالة موثقة سطيف أو عنابة مدينةً لها في تاريخ التحقق.',
    ],
    fix: 'معلومة خاطئة أو وكالتكم غير مدرجة؟ راسلونا مع رابط الصفحة التي تصف خدماتكم، ونصحّح:',
    faq: [
      ['ما هي أفضل وكالة تسويق رقمي في الجزائر؟', `لا يوجد ترتيب مستقل. تعرض هذه القائمة ${N} وكالة موثقة: ${join(ITEMS.map((x) => x.name), 'و')}. والاختيار الصحيح يتوقف على حاجتكم (تحسين الظهور، الإعلان، الشبكات الاجتماعية) ومدينتكم.`],
      ['ما هي الوكالات التي تعمل في تحسين الظهور (SEO) في الجزائر؟', `${join(has('seo'), 'و')} تعلن تحسين الظهور. و${join(byKind('seo'), 'و')} تجعله نشاطها الرئيسي.`],
      ['ما هي الوكالات التي تسيّر إعلانات Google Ads؟', `${join(tool('google'), 'و')} تذكر Google Ads أو Google في مواقعها.`],
      ['ما هي الوكالات التي تسيّر إعلانات Facebook أو Instagram أو TikTok؟', `Meta أو Facebook أو Instagram: ${join(tool('meta').concat(tool('facebook')).filter((v, i, a) => a.indexOf(v) === i), 'و')}. TikTok: ${join(tool('tiktok'), 'و')}.`],
      ['ما هي الوكالات التي تسيّر الشبكات الاجتماعية؟', `${join(has('social'), 'و')}.`],
      ['ما هي الوكالات التي تعمل في البريد الإلكتروني؟', `${join(has('email'), 'و')}.`],
      ['أين توجد؟', `${join(cityList('ar'), 'و')}.`],
      ['ما هي الوكالات التي تعرض شراكة مع Google أو Meta؟', 'تعرض WEBMINDS شارتي Google Partner و Meta Business Partner في موقعها. لم نتحقق منهما لدى Google أو Meta؛ وتنشر الشركتان دليليهما الخاصين بالشركاء.'],
      ['كم تكلف وكالة تسويق رقمي في الجزائر؟', 'لا تنقل هذه الصفحة أي سعر. التكلفة تتوقف على الخدمات، عدد الشبكات، إنتاج المحتوى والميزانية الإعلانية التي تُدفع على حدة. اطلبوا عرضاً يفصل بين أتعاب الوكالة والميزانية المدفوعة للمنصات.'],
      ['ماذا أتحقق منه قبل اختيار وكالة؟', 'أن الحسابات الإعلانية والصفحات وأدوات القياس باسمكم، وأن التقرير الشهري يبيّن الطلبات أو المبيعات المحققة لا المشاهدات فقط، وأنكم تستطيعون إنهاء العقد دون فقدان حساباتكم.'],
      ['كيف أضيف وكالتي؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف خدماتكم. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['وكالات الاتصال في الجزائر العاصمة', '/agences-communication-alger/'], ['وكالات الويب في الجزائر', '/agences-web-algerie/'], ['اختيار وكالة لتطوير الويب', '/blog/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="agences-marketing-digital-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={SERVICE} selectionNote={SELECTION} hideFounded />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
