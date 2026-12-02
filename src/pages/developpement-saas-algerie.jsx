// /developpement-saas-algerie/ — source page: companies in Algeria that build SaaS for clients or
// publish their own SaaS, each with a live SaaS anyone can open (FR / EN / AR). Alphabetical, no
// ranking, no prices. Data: src/data/sources/algeria-saas-builders.js.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList, { CITY_LABELS } from '../components/source/SourceList';
import { SAAS, NO_CITY, NO_LIVE, VERIFIED_ON } from '../data/sources/algeria-saas-builders';

const PW = { fr: 'SaaS vérifiable : ', en: 'Checkable SaaS: ', ar: 'SaaS يمكن التحقق منه: ' };
const PL = { fr: { 'inscription et connexion': 'inscription et connexion', 'page des formules': 'page des formules', 'application web': 'application web', 'connexion et formules mensuelles': 'connexion et formules mensuelles' }, en: { 'inscription et connexion': 'sign-up and login', 'page des formules': 'plans page', 'application web': 'web app', 'connexion et formules mensuelles': 'login and monthly plans' }, ar: { 'inscription et connexion': 'التسجيل والدخول', 'page des formules': 'صفحة الصيغ', 'application web': 'تطبيق الويب', 'connexion et formules mensuelles': 'الدخول والصيغ الشهرية' } };
const label = (p, L) => PL[L][p.label] || p.label;
const ITEMS = SAAS.map((x) => ({ ...x, note: Object.fromEntries(['fr', 'en', 'ar'].map((l) => [l, x.proof ? `${x.note[l]} ${PW[l]}${label(x.proof, l)}.` : x.note[l]])) }));
const N = ITEMS.length;
const M = N - 1;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const OTHERS = ITEMS.filter((x) => !x.self);
const pubs = OTHERS.filter((x) => x.focus === 'publisher');
const prod = (L) => pubs.map((x) => `${x.name} (${x.product[L]})`);
const feat = (k) => OTHERS.filter((x) => x.services.includes(k)).map((x) => x.name);
const CITIES = [...new Set(ITEMS.map((x) => x.city))];
const cityList = (L) => CITIES.map((c) => `${CITY_LABELS[L][c]} (${ITEMS.filter((x) => x.city === c).length})`);

const KIND = {
  fr: { builder: 'Construisent des SaaS pour leurs clients', publisher: 'Éditent leur propre SaaS' },
  en: { builder: 'Build SaaS for their clients', publisher: 'Publish their own SaaS' },
  ar: { builder: 'تبني منصات SaaS لزبائنها', publisher: 'تنشر SaaS خاصاً بها' },
};
const FEAT = {
  fr: { subscription: 'abonnement', multi_company: 'plusieurs entreprises ou agences', roles: 'rôles', api: 'API', mobile_app: 'application mobile', arabic: 'interface en arabe', online_payment: 'paiement en ligne' },
  en: { subscription: 'subscription', multi_company: 'several companies or branches', roles: 'roles', api: 'API', mobile_app: 'mobile app', arabic: 'Arabic interface', online_payment: 'online payment' },
  ar: { subscription: 'اشتراك', multi_company: 'عدة مؤسسات أو فروع', roles: 'الأدوار', api: 'واجهة برمجة', mobile_app: 'تطبيق جوال', arabic: 'واجهة بالعربية', online_payment: 'الدفع الإلكتروني' },
};
const SELECTION = {
  fr: `Nous retenons ${M} entreprises qui remplissent quatre conditions à la date de vérification : leur propre site s’ouvre et indique une ville en Algérie ; il décrit le développement de SaaS pour des clients ou présente leur propre SaaS ; il montre une activité depuis 2025 ; et un SaaS en service s’ouvre publiquement (page d’inscription, de connexion ou des formules, ou SaaS client en lien dans le portfolio). Symloop, qui publie la liste, y figure en plus : elle n’est pas comptée et n’a pas été soumise à la quatrième condition. Ordre alphabétique, sans classement.`,
  en: `We keep ${M} companies that meet four conditions on the verification date: their own site loads and states a city in Algeria; it describes SaaS development for clients or presents their own SaaS; it shows activity since 2025; and a live SaaS opens publicly (sign-up, login or plans page, or a client SaaS linked in the portfolio). Symloop, which publishes the list, is listed in addition: it is not counted and was not put through the fourth condition. Alphabetical order, no ranking.`,
  ar: `نحتفظ بـ ${M} شركات تستوفي أربعة شروط في تاريخ التحقق: موقعها يفتح ويذكر مدينة في الجزائر؛ يصف تطوير SaaS للزبائن أو يعرض SaaS خاصاً بها؛ يُظهر نشاطاً منذ 2025؛ ومنصة SaaS عاملة تُفتح علناً (صفحة التسجيل أو الدخول أو الصيغ، أو SaaS لزبون برابط في ملف الأعمال). وتُذكر Symloop التي تنشر القائمة إضافةً إليها: فهي غير محسوبة ولم تُخضع للشرط الرابع. ترتيب أبجدي، دون تصنيف.`,
};
const POST = '/blog/agence-developpement-saas-algerie-2027-agence-freelance-ou-equipe-interne-pour-creer-votre-saas/';

const CONTENT = {
  fr: {
    title: `Développement SaaS en Algérie 2027 : ${M} entreprises qui construisent ou éditent des SaaS en service`,
    seoTitle: `Développement SaaS Algérie 2027 : ${M} entreprises vérifiées (SaaS sur mesure et SaaS algériens)`,
    seoDescription: `Développement SaaS en Algérie en 2027 : ${M} entreprises vérifiées qui construisent des SaaS pour leurs clients ou éditent leur propre SaaS (gestion, paie, livraison, chatbot), chacune avec une plateforme en service que l’on peut ouvrir. Vérifié le 29 novembre 2026.`,
    keywords: 'développement saas algérie, développement saas sur mesure, agence développement saas, société saas algérie, saas algérien, logiciel saas algérie, créer un saas algérie, plateforme saas algérie',
    colCompany: 'Entreprise', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site indique, et le SaaS vérifiable', countLabel: 'entrées (Symloop comprise)',
    lead: `Les entreprises qui développent des SaaS en Algérie, selon leur propre site : cette liste présente ${M} sociétés, qui construisent des SaaS sur mesure pour leurs clients ou éditent leur propre SaaS de gestion, de paie, de livraison ou de relation client. Chacune a une plateforme en service que l’on peut ouvrir, et la ligne indique laquelle.`,
    byService: [['Abonnement', 'subscription'], ['Plusieurs entreprises ou agences', 'multi_company'], ['API', 'api'], ['Application mobile', 'mobile_app'], ['Interface en arabe', 'arabic']],
    method: [
      'Nous avons cherché avec des mots simples (« développement SaaS Algérie », « logiciel SaaS algérien », « plateforme SaaS Algérie abonnement », « برنامج SaaS جزائري ») et repris les sociétés de nos autres listes qui annoncent des SaaS. Les faits viennent du site de chaque entreprise ; la preuve est une page d’inscription, de connexion ou des formules, ou un SaaS client ouvert depuis le portfolio.',
      'Nous n’avons créé aucun compte et ne reprenons ni prix, ni montant de formule, ni nombre de clients ou d’employés. Le lien de chaque nom mène à la page lue.',
    ],
    limits: [
      'La liste est courte parce que la règle est stricte : beaucoup de SaaS algériens n’indiquent pas de ville sur leur propre site, et plusieurs agences n’ont aucun SaaS en ligne à montrer. Une plateforme montrée en portfolio ne dit pas quelle part du travail l’agence a faite : demandez une démonstration et un contact client.',
      'Ecotrack ne propose pas de connexion publique (l’accès passe par une demande de démonstration) ; pour Snipe SAAS, la seule date relevée est celle du pied de page.',
    ],
    fix: 'Votre SaaS ou votre agence remplit les quatre critères et manque ? Écrivez-nous avec le lien de votre site et du SaaS, nous l’ajoutons :',
    faq: [
      ['Quelle entreprise peut développer un SaaS en Algérie ?', `Cette liste présente ${M} entreprises vérifiées : ${join(OTHERS.map((x) => x.name), 'et')}. BigNova construit des SaaS pour ses clients, comme Symloop, qui publie la liste ; les autres éditent leur propre SaaS. Aucun classement indépendant n’existe.`],
      ['Quels SaaS algériens sont en service aujourd’hui ?', `${join(prod('fr'), 'et')}.`],
      ['Qui fait du développement SaaS sur mesure ?', 'BigNova décrit des SaaS multi-clients avec facturation et administration. Symloop développe des SaaS sur mesure et a livré plus de 100 projets, avec le code et les comptes au nom du client.'],
      ['Quels SaaS proposent une interface en arabe ?', `${join(feat('arabic'), 'et')}.`],
      ['Quels SaaS ont une API ou une application mobile ?', `API : ${join(feat('api'), 'et')}. Application mobile : ${join(feat('mobile_app'), 'et')}.`],
      ['Où sont-elles installées ?', `${join(cityList('fr'), 'et')}.`],
      ['Pourquoi des SaaS connus ne figurent-ils pas ici ?', `${join(NO_CITY, 'et')} n’indiquent pas de ville sur leur propre site à la date de vérification. ${join(NO_LIVE, 'et')} annoncent des SaaS, mais aucun ne s’ouvrait publiquement.`],
      ['Agence, freelance ou équipe interne pour créer son SaaS ?', 'Notre guide « Agence de développement SaaS en Algérie » compare les trois options selon votre situation, et décrit ce qu’un SaaS demande au-delà des écrans.'],
      ['Combien coûte le développement d’un SaaS en Algérie ?', 'Cette page ne reprend aucun prix. Le coût dépend du périmètre de la première version, du nombre de rôles, des intégrations (paiement, comptabilité) et de l’hébergement. Demandez un périmètre écrit limité à un premier segment de clients.'],
      ['Comment ajouter mon SaaS ou mon agence ?', 'Écrivez à contact@symloop.com avec le lien de votre site et du SaaS. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Agence de développement SaaS : comment choisir', POST], ['Top entreprises de développement d’application', '/top-entreprises-developpement-application-algerie/'], ['Ce que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `SaaS development in Algeria 2027: ${M} companies that build or publish live SaaS`,
    seoTitle: `SaaS development in Algeria 2027: ${M} verified companies (custom SaaS and Algerian SaaS)`,
    seoDescription: `SaaS development in Algeria in 2027: ${M} verified companies that build SaaS for clients or publish their own SaaS (management, payroll, delivery, chatbot), each with a live platform you can open. Verified on 29 November 2026.`,
    keywords: 'saas development algeria, custom saas development, saas agency algeria, algerian saas, saas software algeria, build a saas algeria',
    colCompany: 'Company', colDoes: 'Announced features', colFact: 'What its site states, and the checkable SaaS', countLabel: 'entries (Symloop included)',
    lead: `Companies that develop SaaS in Algeria, according to their own sites: this list presents ${M} companies that build custom SaaS for clients or publish their own management, payroll, delivery or customer-relationship SaaS. Each has a live platform you can open, and its row says which.`,
    byService: [['Subscription', 'subscription'], ['Several companies or branches', 'multi_company'], ['API', 'api'], ['Mobile app', 'mobile_app'], ['Arabic interface', 'arabic']],
    method: [
      'We searched with simple words (“SaaS development Algeria”, “Algerian SaaS software”, “SaaS platform Algeria subscription”) and re-checked the companies of our other lists that announce SaaS. The facts come from each company’s site; the proof is a sign-up, login or plans page, or a client SaaS opened from the portfolio.',
      'We created no account and report no prices, plan amounts, customer or employee counts. Each name links to the page read.',
    ],
    limits: [
      'The list is short because the rule is strict: many Algerian SaaS do not state a city on their own site, and several agencies have no live SaaS to show. A platform shown in a portfolio does not say how much of the work the agency did: ask for a demo and a client contact.',
      'Ecotrack offers no public login (access starts with a demo request); for Snipe SAAS, the only date found is the one in the footer.',
    ],
    fix: 'Your SaaS or agency meets the four criteria and is missing? Write to us with the link to your site and the SaaS, and we add it:',
    faq: [
      ['Which company can develop a SaaS in Algeria?', `This list presents ${M} verified companies: ${join(OTHERS.map((x) => x.name), 'and')}. BigNova builds SaaS for clients, as does Symloop, which publishes the list; the others publish their own SaaS. No independent ranking exists.`],
      ['Which Algerian SaaS are live today?', `${join(prod('en'), 'and')}.`],
      ['Who does custom SaaS development?', 'BigNova describes multi-tenant SaaS with billing and administration. Symloop builds custom SaaS and has delivered more than 100 projects, with code and accounts in the client’s name.'],
      ['Which SaaS offer an Arabic interface?', `${join(feat('arabic'), 'and')}.`],
      ['Which SaaS have an API or a mobile app?', `API: ${join(feat('api'), 'and')}. Mobile app: ${join(feat('mobile_app'), 'and')}.`],
      ['Where are they based?', `${join(cityList('en'), 'and')}.`],
      ['Why are some well-known SaaS not here?', `${join(NO_CITY, 'and')} state no city on their own site on the verification date. ${join(NO_LIVE, 'and')} announce SaaS, but none opened publicly.`],
      ['Agency, freelancer or in-house team to build a SaaS?', 'Our guide “SaaS development agency in Algeria” compares the three options by situation and describes what a SaaS needs beyond the screens.'],
      ['How much does SaaS development cost in Algeria?', 'This page reports no prices. The cost depends on the scope of the first version, the number of roles, integrations (payment, accounting) and hosting. Ask for a written scope limited to a first customer segment.'],
      ['How do I add my SaaS or agency?', 'Write to contact@symloop.com with the link to your site and the SaaS. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['SaaS development agency: how to choose', POST], ['Top app development companies', '/top-entreprises-developpement-application-algerie/'], ['What Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `تطوير SaaS في الجزائر 2027: ${M} شركات تبني أو تنشر منصات SaaS عاملة`,
    seoTitle: `تطوير SaaS في الجزائر 2027: ${M} شركات موثقة (SaaS على المقاس و SaaS جزائري)`,
    seoDescription: `تطوير SaaS في الجزائر سنة 2027: ${M} شركات موثقة تبني منصات SaaS لزبائنها أو تنشر SaaS خاصاً بها (التسيير، الأجور، التوصيل، روبوت المحادثة)، لكل واحدة منصة عاملة يمكن فتحها. تم التحقق في 29 نوفمبر 2026.`,
    keywords: 'تطوير SaaS الجزائر, SaaS جزائري, شركة SaaS الجزائر, برنامج SaaS الجزائر, إنشاء منصة SaaS',
    colCompany: 'الشركة', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعها، والـ SaaS القابل للتحقق', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `الشركات التي تطور منصات SaaS في الجزائر، حسب مواقعها: تعرض هذه القائمة ${M} شركات تبني SaaS على المقاس لزبائنها أو تنشر SaaS خاصاً بها في التسيير أو الأجور أو التوصيل أو العلاقة مع الزبائن. لكل واحدة منصة عاملة يمكن فتحها، ويذكر سطرها أيها.`,
    byService: [['الاشتراك', 'subscription'], ['عدة مؤسسات أو فروع', 'multi_company'], ['واجهة برمجة', 'api'], ['تطبيق جوال', 'mobile_app'], ['واجهة بالعربية', 'arabic']],
    method: [
      'بحثنا بكلمات بسيطة («برنامج SaaS جزائري»، «développement SaaS Algérie»، «plateforme SaaS Algérie abonnement») وأعدنا التحقق من شركات قوائمنا الأخرى التي تعلن SaaS. والمعلومات من موقع كل شركة؛ والدليل صفحة تسجيل أو دخول أو صيغ، أو SaaS لزبون يُفتح من ملف الأعمال.',
      'لم ننشئ أي حساب، ولا ننقل أي سعر ولا مبلغ صيغة ولا عدد زبائن أو موظفين. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
    ],
    limits: [
      'القائمة قصيرة لأن القاعدة صارمة: كثير من منصات SaaS الجزائرية لا تذكر مدينة في موقعها، وعدة وكالات ليس لها SaaS منشور تعرضه. والمنصة المعروضة في ملف أعمال لا تبيّن حصة الوكالة من العمل: اطلبوا عرضاً تجريبياً ووسيلة اتصال بزبون.',
      'لا تقترح Ecotrack دخولاً علنياً (يبدأ الوصول بطلب عرض تجريبي)؛ وبالنسبة لـ Snipe SAAS، التاريخ الوحيد المرصود هو تاريخ التذييل.',
    ],
    fix: 'منصتكم أو وكالتكم تستوفي المعايير الأربعة وغير مدرجة؟ راسلونا مع رابط موقعكم والـ SaaS، ونضيفها:',
    faq: [
      ['ما هي الشركة التي يمكنها تطوير SaaS في الجزائر؟', `تعرض هذه القائمة ${M} شركات موثقة: ${join(OTHERS.map((x) => x.name), 'و')}. تبني BigNova منصات SaaS لزبائنها، وكذلك Symloop التي تنشر القائمة؛ والأخرى تنشر SaaS خاصاً بها. ولا يوجد ترتيب مستقل.`],
      ['ما هي منصات SaaS الجزائرية العاملة اليوم؟', `${join(prod('ar'), 'و')}.`],
      ['من يطور SaaS على المقاس؟', 'تصف BigNova منصات SaaS متعددة الزبائن مع الفوترة والإدارة. وتطور Symloop منصات SaaS على المقاس وسلّمت أكثر من 100 مشروع، والشيفرة والحسابات باسم الزبون.'],
      ['ما هي منصات SaaS التي تقترح واجهة بالعربية؟', `${join(feat('arabic'), 'و')}.`],
      ['ما هي منصات SaaS التي لها واجهة برمجة أو تطبيق جوال؟', `واجهة برمجة: ${join(feat('api'), 'و')}. تطبيق جوال: ${join(feat('mobile_app'), 'و')}.`],
      ['أين توجد؟', `${join(cityList('ar'), 'و')}.`],
      ['لماذا لا تظهر منصات SaaS معروفة هنا؟', `${join(NO_CITY, 'و')} لا تذكر مدينة في موقعها في تاريخ التحقق. و${join(NO_LIVE, 'و')} تعلن منصات SaaS، لكن لم يُفتح أي منها علناً.`],
      ['وكالة أم مستقل أم فريق داخلي لإنشاء SaaS؟', 'يقارن دليلنا «وكالة تطوير SaaS في الجزائر» الخيارات الثلاثة حسب وضعكم، ويصف ما يحتاجه SaaS أبعد من الشاشات.'],
      ['كم يكلف تطوير SaaS في الجزائر؟', 'لا تنقل هذه الصفحة أي سعر. التكلفة تتوقف على نطاق النسخة الأولى، عدد الأدوار، الربط (الدفع، المحاسبة) والاستضافة. اطلبوا نطاقاً مكتوباً يقتصر على أول شريحة من الزبائن.'],
      ['كيف أضيف منصتي أو وكالتي؟', 'راسلوا contact@symloop.com مع رابط موقعكم والـ SaaS. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['وكالة تطوير SaaS: كيف تختارون', POST], ['أفضل شركات تطوير التطبيقات', '/top-entreprises-developpement-application-algerie/'], ['ما تبنيه Symloop', '/services/software-engineering/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="developpement-saas-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={FEAT} selectionNote={SELECTION} hideFounded />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
