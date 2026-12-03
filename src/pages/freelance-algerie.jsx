// /freelance-algerie/ — source page: platforms where one finds freelancers in Algeria, with what each
// site states about payment and disputes. Symloop listed in addition (software company).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { FREELANCE, UNREAD, VERIFIED_ON } from '../data/sources/algeria-freelance-platforms';

const CHECKED = FREELANCE.filter((x) => !x.self);
const M = CHECKED.length;
const by = (k) => CHECKED.filter((x) => x.focus === k).map((x) => x.name);
const has = (k) => CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const EQUIPE = '/blog/agence-developpement-saas-algerie-2027-agence-freelance-ou-equipe-interne-pour-creer-votre-saas/';
const BLOQUEE = '/blog/mon-application-bloquee-chez-un-developpeur-disparu-reprendre-projet-algerie-2027/';
const CAHIER = '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/';
const CHOISIR = '/blog/comment-choisir-son-agence-de-developpement-en-algerie-guide-2027/';

const KIND = {
  fr: { builder: 'Société de logiciel', algerian: 'Plateformes algériennes', arabic: 'Plateformes en arabe', international: 'Plateformes internationales' },
  en: { builder: 'Software company', algerian: 'Algerian platforms', arabic: 'Arabic-language platforms', international: 'International platforms' },
  ar: { builder: 'شركة برمجيات', algerian: 'منصات جزائرية', arabic: 'منصات بالعربية', international: 'منصات دولية' },
};
const DOES = {
  fr: { builds: 'construit des logiciels, plateformes et applications', post: 'un client peut publier un projet ou une demande', services: 'services tout faits', profiles: 'annuaire de profils', it: 'développement et informatique', design: 'design', writing: 'rédaction ou traduction', hold: 'paiement gardé jusqu’à la livraison, selon le site', direct: 'paiement direct au freelance, selon le site', local: 'moyens de paiement locaux indiqués', dispute: 'règlement des litiges décrit', invoice: 'facture ou contrat mentionné', fee: 'commission ou abonnement indiqué', payout: 'retrait vers l’Algérie indiqué', ar: 'arabe', fr: 'français', en: 'anglais', android: 'application Android' },
  en: { builds: 'builds software, platforms and apps', post: 'a client can post a project or request', services: 'ready-made services', profiles: 'profile directory', it: 'development and IT', design: 'design', writing: 'writing or translation', hold: 'payment held until delivery, as the site states', direct: 'direct payment to the freelancer, as the site states', local: 'local payment means stated', dispute: 'dispute handling described', invoice: 'invoice or contract mentioned', fee: 'commission or subscription stated', payout: 'withdrawal to Algeria stated', ar: 'Arabic', fr: 'French', en: 'English', android: 'Android app' },
  ar: { builds: 'تبني برمجيات ومنصات وتطبيقات', post: 'يمكن للزبون نشر مشروع أو طلب', services: 'خدمات جاهزة', profiles: 'دليل ملفات', it: 'التطوير والمعلوماتية', design: 'التصميم', writing: 'الكتابة أو الترجمة', hold: 'يُحتفظ بالدفع حتى التسليم حسب الموقع', direct: 'دفع مباشر للمستقل حسب الموقع', local: 'وسائل دفع محلية مذكورة', dispute: 'معالجة النزاعات موصوفة', invoice: 'فاتورة أو عقد مذكور', fee: 'عمولة أو اشتراك مذكور', payout: 'السحب إلى الجزائر مذكور', ar: 'العربية', fr: 'الفرنسية', en: 'الإنجليزية', android: 'تطبيق Android' },
};
// the "use" column shows the category first
const ITEMS = FREELANCE.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v])) }]));
const BY = (L) => ['post', 'services', 'profiles', 'writing', 'hold', 'direct', 'local', 'dispute', 'invoice', 'payout', 'fee', 'ar', 'fr'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} plateformes qui remplissent trois conditions à la date de vérification : le site s’ouvre sans compte sur des services, des profils ou des missions, et dit servir l’Algérie ou a une page, un filtre ou une aide qui la nomme ; une date de 2026, autre qu’une année de copyright, est lue sur une mission, un service, un profil, un texte, un blog ou une fiche de store ; l’éditeur est nommé ou le site a sa page légale, à propos ou conditions. Les pages de réseaux sociaux, les sites d’emploi salarié et les services à domicile sont laissés de côté. Symloop, qui publie cette page, y figure en plus : c’est une société de logiciel, pas une plateforme de freelance, et elle n’est pas comptée.`,
  en: `We keep ${M} platforms that meet three conditions on the verification date: the site opens without an account on services, profiles or assignments, and says it serves Algeria or has a page, filter or help text naming it; a 2026 date, other than a copyright year, is read on an assignment, service, profile, text, blog or store page; the publisher is named or the site has its own legal, about or terms page. Social media pages, salaried job sites and home services are left out. Symloop, which publishes this page, is listed in addition: it is a software company, not a freelance platform, and is not counted.`,
  ar: `نحتفظ بـ ${M} منصة تستوفي ثلاثة شروط في تاريخ التحقق: الموقع يُفتح دون حساب على خدمات أو ملفات أو مهام، ويذكر أنه يخدم الجزائر أو له صفحة أو مرشح أو صفحة مساعدة تسميها؛ وتاريخ من 2026، غير سنة حقوق النشر، مقروء في مهمة أو خدمة أو ملف أو نص أو مدونة أو صفحة متجر؛ والناشر مذكور أو للموقع صفحة قانونية أو تعريفية أو شروط. وتُستبعد صفحات التواصل الاجتماعي ومواقع العمل المأجور والخدمات المنزلية. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي شركة برمجيات وليست منصة عمل حر، وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Freelance en Algérie 2027 : ${M} plateformes vérifiées pour trouver un développeur, un designer ou un rédacteur`,
    seoTitle: `Freelance Algérie 2027 : ${M} plateformes vérifiées`,
    seoDescription: `Freelance Algérie : ${M} plateformes algériennes, arabes et internationales vérifiées, avec le paiement gardé ou direct, les moyens de paiement locaux et les litiges tels que chaque site les décrit. Vérifié le 3 décembre 2026.`,
    keywords: 'freelance algérie, site freelance algérie, plateforme freelance algérie, freelance algérie informatique, travail freelance algérie, العمل الحر في الجزائر',
    colCompany: 'Plateforme et éditeur', colDoes: 'Type et ce que le site indique', colFact: 'Ce qu’on y trouve', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour trouver un freelance en Algérie, cette page recense ${M} plateformes ouvertes sans compte et datées de 2026 : ${join(CHECKED.map((x) => x.name), 'et')}. ${by('algerian').length} sont algériennes, ${by('arabic').length} en arabe et ${by('international').length} internationales ; ${has('hold').length} indiquent garder le paiement jusqu’à la livraison, ${has('direct').length} disent que le client paie directement, et ${has('local').length} citent des moyens de paiement locaux.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « freelance Algérie », « plateforme freelance Algérie », « développeur freelance Algérie » et « مواقع العمل الحر في الجزائر », puis ouvert chaque site le 3 décembre 2026 pour lire ses pages publiques, ses conditions et une date de 2026.', 'Une mention n’apparaît que si nous l’avons lue ou vue sur le site ; son absence ne prouve rien. « Selon le site » veut dire que nous rapportons sa phrase, sans l’avoir essayée.', 'Nous ne reprenons ni tarif, ni taux, ni nombre d’utilisateurs, ni slogan, ni nom de freelance. Cette page ne donne aucun conseil juridique ou fiscal.'],
    limits: ['Nous n’avons créé aucun compte, passé aucune commande et essayé aucun paiement : la garde des fonds, les litiges, les factures et les retraits sont ce que les sites écrivent.', 'La date de 2026 de certaines plateformes vient d’un texte, d’un blog ou d’un store, et non d’une activité en Algérie : c’est le cas de Khedma Digital, FreeWork Pro, Freelancer.com, PeoplePerHour, Twine, Khamsat et Dribbble.', 'Pour Mostaql et Khamsat, l’Algérie est citée dans l’aide sur les retraits ; un profil n’y est pas forcément en Algérie.', `${join(UNREAD, 'et')}, entre autres, n’ont pas pu être lus par notre vérification automatique et ne figurent pas dans la liste ; cela ne dit rien de leur qualité.`],
    fix: 'Une information est fausse, ou votre plateforme manque ? Écrivez-nous avec le lien d’une page datée :',
    faq: [
      ['Quelle est la meilleure plateforme freelance en Algérie ?', `Il n’existe pas de classement indépendant, et cette page ne classe personne. Comparez la langue, le paiement et la date des dernières missions de votre métier. Les plateformes algériennes vérifiées sont ${join(by('algerian'), 'et')}.`],
      ['Où trouver un développeur freelance en Algérie ?', `${join(has('it'), 'et')} ont une rubrique de développement ou d’informatique. DZfreelance est consacré à l’informatique.`],
      ['Quelles plateformes gardent le paiement jusqu’à la livraison ?', `${join(has('hold'), 'et')} l’indiquent. ${join(has('direct'), 'et')} disent que le client paie directement le freelance.`],
      ['Quelles plateformes citent CIB, Edahabia, BaridiMob ou CCP ?', `${join(has('local'), 'et')} citent des moyens de paiement locaux ; le détail change d’un site à l’autre.`],
      ['Quelles plateformes parlent d’un retrait vers l’Algérie ?', `${join(has('payout'), 'et')} l’indiquent sur leurs pages d’aide.`],
      ['Quelles plateformes sont en arabe ?', `${join(has('ar'), 'et')}.`],
      ['Où trouver un designer ou un rédacteur ?', `Design : ${join(has('design'), 'et')}. Rédaction ou traduction : ${join(has('writing'), 'et')}.`],
      ['Faut-il prendre un freelance ou une société pour une application ?', 'Un freelance convient bien à une tâche délimitée : une page, un écran, une correction. Une application qui doit vivre plusieurs années demande plusieurs métiers et une relève. Dans les deux cas, gardez le code, le domaine et les comptes à votre nom.'],
      ['Que vérifier avant de confier un projet à un freelance ?', 'Le dépôt de code à votre nom dès le premier jour, les accès au domaine et aux stores, un périmètre écrit, une livraison toutes les deux semaines, et ce qui se passe si la personne s’arrête.'],
      ['Upwork, Fiverr et Malt sont-ils dans la liste ?', 'Non : leurs pages ont refusé notre lecture automatique le jour de la vérification. Ce n’est pas un jugement.'],
      ['Comment ajouter une plateforme à cette page ?', 'Écrivez à contact@symloop.com avec le lien d’une page datée et de vos conditions. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Agence, freelance ou équipe interne', EQUIPE], ['Application bloquée chez un développeur', BLOQUEE], ['Cahier des charges et trois devis', CAHIER], ['Choisir son agence de développement', CHOISIR], ['Sites d’emploi', '/sites-emploi-algerie/'], ['Entreprises d’application mobile', '/top-entreprises-developpement-application-algerie/'], ['Top agences de création de site web', '/top-agences-creation-site-web-algerie/'], ['Logiciel sur mesure', '/developpement-logiciel-sur-mesure-algerie/'], ['Ce que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `Freelancers in Algeria 2027: ${M} verified platforms to find a developer, designer or writer`,
    seoTitle: `Freelancers in Algeria 2027: ${M} verified platforms`,
    seoDescription: `Freelancers in Algeria: ${M} Algerian, Arabic-language and international platforms verified, with held or direct payment, local payment means and disputes as each site describes them. Verified on 3 December 2026.`,
    keywords: 'freelancer algeria, freelance algeria, hire developers in algeria, freelance platform algeria, algerian freelancers',
    colCompany: 'Platform and publisher', colDoes: 'Type and what the site states', colFact: 'What you find there', countLabel: 'entries (Symloop included)',
    lead: `To find freelancers in Algeria, this page lists ${M} platforms that open without an account and carry a 2026 date: ${join(CHECKED.map((x) => x.name), 'and')}. ${by('algerian').length} are Algerian, ${by('arabic').length} in Arabic and ${by('international').length} international; ${has('hold').length} state that they hold the payment until delivery, ${has('direct').length} say the client pays directly, and ${has('local').length} name local payment means.`,
    byService: BY('en'),
    method: ['We searched “freelancer Algeria”, “hire developers in Algeria” and their French and Arabic equivalents, then opened each site on 3 December 2026 to read its public pages, its terms and a 2026 date.', 'A label appears only if we read or saw it on the site; its absence proves nothing. “As the site states” means we report its sentence without having tried it.', 'We report no price, rate, number of users, slogan or freelancer name. This page gives no legal or tax advice.'],
    limits: ['We created no account, placed no order and tried no payment: held funds, disputes, invoices and withdrawals are what the sites write.', 'For some platforms the 2026 date comes from a text, a blog or a store page rather than from activity in Algeria: Khedma Digital, FreeWork Pro, Freelancer.com, PeoplePerHour, Twine, Khamsat and Dribbble.', 'For Mostaql and Khamsat, Algeria is named in the help page on withdrawals; a profile there is not necessarily in Algeria.', `${join(UNREAD, 'and')}, among others, could not be read by our automated check and are not listed; this says nothing about their quality.`],
    fix: 'Something is wrong, or your platform is missing? Write to us with the link to a dated page:',
    faq: [
      ['What is the best freelance platform in Algeria?', `No independent ranking exists, and this page ranks nobody. Compare the language, the payment and the date of the latest assignments in your field. The verified Algerian platforms are ${join(by('algerian'), 'and')}.`],
      ['Where can I find a freelance developer in Algeria?', `${join(has('it'), 'and')} have a development or IT section. DZfreelance is dedicated to IT.`],
      ['Which platforms hold the payment until delivery?', `${join(has('hold'), 'and')} state it. ${join(has('direct'), 'and')} say the client pays the freelancer directly.`],
      ['Which platforms name CIB, Edahabia, BaridiMob or CCP?', `${join(has('local'), 'and')} name local payment means; the details differ from one site to another.`],
      ['Which platforms mention withdrawal to Algeria?', `${join(has('payout'), 'and')} state it in their help pages.`],
      ['Which platforms are in Arabic?', `${join(has('ar'), 'and')}.`],
      ['Where can I find a designer or a writer?', `Design: ${join(has('design'), 'and')}. Writing or translation: ${join(has('writing'), 'and')}.`],
      ['Freelancer or company for an app?', 'A freelancer suits a bounded task: a page, a screen, a fix. An app that must live for several years needs several skills and a handover. In both cases, keep the code, the domain and the accounts in your name.'],
      ['What should I check before giving a project to a freelancer?', 'The code repository in your name from day one, access to the domain and stores, a written scope, a delivery every two weeks, and what happens if the person stops.'],
      ['Are Upwork, Fiverr and Malt in the list?', 'No: their pages refused our automated reading on the verification date. This is not a judgement.'],
      ['How do I add a platform to this page?', 'Write to contact@symloop.com with the link to a dated page and to your terms. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Agency, freelancer or in-house team', EQUIPE], ['App stuck with a developer', BLOQUEE], ['Specifications and three quotes', CAHIER], ['Choosing a development agency', CHOISIR], ['Job sites', '/sites-emploi-algerie/'], ['Mobile app companies', '/top-entreprises-developpement-application-algerie/'], ['Top web design agencies', '/top-agences-creation-site-web-algerie/'], ['Custom software', '/developpement-logiciel-sur-mesure-algerie/'], ['What Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `العمل الحر في الجزائر 2027: ${M} منصة موثقة لإيجاد مطور أو مصمم أو كاتب مستقل`,
    seoTitle: `العمل الحر في الجزائر 2027: ${M} منصة موثقة`,
    seoDescription: `العمل الحر في الجزائر: ${M} منصة جزائرية وعربية ودولية موثقة، مع الدفع المحتفظ به أو المباشر ووسائل الدفع المحلية والنزاعات كما يصفها كل موقع. تم التحقق في 3 ديسمبر 2026.`,
    keywords: 'العمل الحر في الجزائر, منصات العمل الحر في الجزائر, مواقع العمل الحر في الجزائر, مستقل الجزائر, مطور مستقل الجزائر',
    colCompany: 'المنصة والناشر', colDoes: 'النوع وما يذكره الموقع', colFact: 'ما يوجد فيها', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `لإيجاد مستقل ضمن منصات العمل الحر في الجزائر، تذكر هذه الصفحة ${M} منصة تُفتح دون حساب وتحمل تاريخاً من 2026: ${joinAr(CHECKED.map((x) => x.name))}. الجزائرية ${by('algerian').length}، وبالعربية ${by('arabic').length}، والدولية ${by('international').length}؛ وتذكر ${has('hold').length} منها الاحتفاظ بالدفع حتى التسليم، و${has('direct').length} أن الزبون يدفع مباشرة، و${has('local').length} وسائل دفع محلية.`,
    byService: BY('ar'),
    method: ['بحثنا عن «العمل الحر في الجزائر» و«منصات العمل الحر في الجزائر» وما يقابلها بالفرنسية والإنجليزية، ثم فتحنا كل موقع في 3 ديسمبر 2026 لقراءة صفحاته العامة وشروطه وتاريخ من 2026.', 'لا تظهر أي إشارة إلا إذا قرأناها أو رأيناها في الموقع؛ وغيابها لا يثبت شيئاً. وعبارة «حسب الموقع» تعني أننا ننقل جملته دون تجربتها.', 'لا ننقل أي سعر أو نسبة أو عدد مستخدمين أو شعار أو اسم مستقل. ولا تقدم هذه الصفحة أي استشارة قانونية أو جبائية.'],
    limits: ['لم ننشئ أي حساب ولم نطلب أي خدمة ولم نجرب أي دفع: الاحتفاظ بالأموال والنزاعات والفواتير والسحب هي ما تكتبه المواقع.', 'يأتي تاريخ 2026 لبعض المنصات من نص أو مدونة أو متجر وليس من نشاط في الجزائر: Khedma Digital و FreeWork Pro و Freelancer.com و PeoplePerHour و Twine و Khamsat و Dribbble.', 'بالنسبة لـ Mostaql و Khamsat، تُذكر الجزائر في صفحة المساعدة حول السحب؛ وقد لا يكون صاحب الملف في الجزائر.', `تعذرت القراءة الآلية لمنصات منها ${joinAr(UNREAD)}، فلا تظهر في القائمة؛ وهذا لا يقول شيئاً عن جودتها.`],
    fix: 'معلومة خاطئة أو منصتكم غير مدرجة؟ راسلونا مع رابط صفحة مؤرخة:',
    faq: [
      ['ما هي أفضل منصة عمل حر في الجزائر؟', `لا يوجد ترتيب مستقل، وهذه الصفحة لا ترتب أحداً. قارنوا اللغة والدفع وتاريخ آخر المهام في مجالكم. المنصات الجزائرية الموثقة هي: ${joinAr(by('algerian'))}.`],
      ['أين أجد مطوراً مستقلاً في الجزائر؟', `لدى ${joinAr(has('it'))} قسم للتطوير أو المعلوماتية. ويختص DZfreelance بالمعلوماتية.`],
      ['ما هي المنصات التي تحتفظ بالدفع حتى التسليم؟', `تذكر ذلك ${joinAr(has('hold'))}. ويذكر ${joinAr(has('direct'))} أن الزبون يدفع للمستقل مباشرة.`],
      ['ما هي المنصات التي تذكر CIB أو الذهبية أو BaridiMob أو CCP؟', `تذكر ${joinAr(has('local'))} وسائل دفع محلية؛ وتختلف التفاصيل من موقع إلى آخر.`],
      ['ما هي المنصات التي تذكر السحب إلى الجزائر؟', `يذكر ذلك ${joinAr(has('payout'))} في صفحات المساعدة.`],
      ['ما هي المنصات المتاحة بالعربية؟', `${joinAr(has('ar'))}.`],
      ['أين أجد مصمماً أو كاتباً؟', `التصميم: ${joinAr(has('design'))}. الكتابة أو الترجمة: ${joinAr(has('writing'))}.`],
      ['مستقل أم شركة لتطوير تطبيق؟', 'يناسب المستقل مهمة محدودة: صفحة أو شاشة أو تصحيح. أما التطبيق الذي يعيش عدة سنوات فيحتاج إلى عدة مهارات وإلى من يتسلمه. وفي الحالتين احتفظوا بالشيفرة واسم النطاق والحسابات باسمكم.'],
      ['ماذا نتحقق قبل إسناد مشروع إلى مستقل؟', 'مستودع الشيفرة باسمكم من اليوم الأول، والوصول إلى النطاق والمتاجر، ونطاق مكتوب، وتسليم كل أسبوعين، وما يحدث إذا توقف الشخص.'],
      ['هل Upwork و Fiverr و Malt في القائمة؟', 'لا: رفضت صفحاتها قراءتنا الآلية يوم التحقق. وهذا ليس حكماً عليها.'],
      ['كيف أضيف منصة إلى هذه الصفحة؟', 'راسلوا contact@symloop.com مع رابط صفحة مؤرخة وشروطكم. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['وكالة أم مستقل أم فريق داخلي', EQUIPE], ['تطبيق عالق عند مطور', BLOQUEE], ['دفتر الشروط وثلاثة عروض', CAHIER], ['اختيار وكالة التطوير', CHOISIR], ['مواقع التوظيف', '/sites-emploi-algerie/'], ['شركات تطبيقات الجوال', '/top-entreprises-developpement-application-algerie/'], ['أبرز وكالات تصميم المواقع', '/top-agences-creation-site-web-algerie/'], ['برمجيات على المقاس', '/developpement-logiciel-sur-mesure-algerie/'], ['ما تبنيه Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="freelance-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="WebSite" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
