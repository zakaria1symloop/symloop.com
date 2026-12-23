// /sites-emploi-algerie/ — source page: job and recruitment sites showing offers located in Algeria,
// each opened without login with a 2026 date. Symloop listed in addition (software company).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { JOB_SITES, UNREAD, VERIFIED_ON } from '../data/sources/algeria-job-sites';

const CHECKED = JOB_SITES.filter((x) => !x.self);
const M = CHECKED.length;
const by = (k) => CHECKED.filter((x) => x.focus === k).map((x) => x.name);
const has = (k) => CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const RECRUT = '/blog/logiciel-de-recrutement-algerie-2027-gestion-des-candidatures-tri-des-cv-doublons-convocations-entretiens-notes-reponse-a-chaque-candidat/';
const PLATEFORME = '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/';

const KIND = {
  fr: { builder: 'Société de logiciel', public: 'Sites publics', general: 'Sites généraux', arabic: 'Sites d’abord en arabe', special: 'Spécialisés, cabinet et missions', classifieds: 'Petites annonces' },
  en: { builder: 'Software company', public: 'Public sites', general: 'General sites', arabic: 'Arabic-first sites', special: 'Specialised, firm and freelance', classifieds: 'Classifieds' },
  ar: { builder: 'شركة برمجيات', public: 'مواقع عمومية', general: 'مواقع عامة', arabic: 'مواقع عربية أساساً', special: 'متخصصة ومكتب توظيف ومهام', classifieds: 'إعلانات مبوبة' },
};
const DOES = {
  fr: { builds: 'construit des logiciels, plateformes et applications', account: 'compte candidat', cv: 'dépôt de CV', post: 'une entreprise peut publier', alerts: 'alertes', wilaya: 'recherche par wilaya ou région', sector: 'recherche par secteur', intern: 'stages', abroad: 'rubrique étranger', ar: 'version arabe', en: 'version anglaise', android: 'application Android', ios: 'application iPhone', free: 'se dit gratuit pour le candidat ou le visiteur', paid: 'offres payantes pour les recruteurs indiquées', gathers: 'reprend aussi des offres d’ailleurs, selon le site', notices: 'annonces et avis, sans compte candidat vu', month: 'date au mois seulement' },
  en: { builds: 'builds software, platforms and apps', account: 'candidate account', cv: 'CV upload', post: 'a company can post', alerts: 'alerts', wilaya: 'search by wilaya or region', sector: 'search by sector', intern: 'internships', abroad: 'jobs abroad section', ar: 'Arabic version', en: 'English version', android: 'Android app', ios: 'iPhone app', free: 'states it is free for candidates or visitors', paid: 'paid plans for recruiters stated', gathers: 'also takes offers from elsewhere, as the site states', notices: 'announcements, no candidate account seen', month: 'dated by month only' },
  ar: { builds: 'تبني برمجيات ومنصات وتطبيقات', account: 'حساب للمترشح', cv: 'إيداع السيرة الذاتية', post: 'يمكن للمؤسسة النشر', alerts: 'تنبيهات', wilaya: 'بحث حسب الولاية أو المنطقة', sector: 'بحث حسب القطاع', intern: 'تربصات', abroad: 'قسم للخارج', ar: 'نسخة عربية', en: 'نسخة إنجليزية', android: 'تطبيق Android', ios: 'تطبيق iPhone', free: 'يذكر أنه مجاني للمترشح أو الزائر', paid: 'عروض مدفوعة للموظِّفين مذكورة', gathers: 'يأخذ أيضاً عروضاً من مصادر أخرى حسب الموقع', notices: 'إعلانات دون حساب مترشح مرئي', month: 'مؤرخ بالشهر فقط' },
};
// the "use" column shows the category first
const ITEMS = JOB_SITES.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v])) }]));
const BY = (L) => ['post', 'cv', 'alerts', 'wilaya', 'intern', 'abroad', 'ar', 'android', 'ios', 'free', 'paid', 'gathers', 'notices'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} sites qui remplissent trois conditions à la date de vérification : le site s’ouvre sans compte sur des offres d’emploi, des missions ou des concours en Algérie ; une date de 2026, autre qu’une année de copyright, est lue sur une offre, un avis, un flux ou dans les données de la page ; le site a sa page légale, à propos, conditions ou contact, ou son éditeur est un organisme public nommé. Les pages de réseaux sociaux et les applications dont aucune offre n’a pu être ouverte sont laissées de côté. Symloop, qui publie cette page, y figure en plus : c’est une société de logiciel, pas un site d’emploi, et elle n’est pas comptée.`,
  en: `We keep ${M} sites that meet three conditions on the verification date: the site opens without an account on job offers, assignments or competitions in Algeria; a 2026 date, other than a copyright year, is read on an offer, a notice, a feed or in the page data; the site has its own legal, about, terms or contact page, or its publisher is a named public body. Social media pages and apps in which no offer could be opened are left out. Symloop, which publishes this page, is listed in addition: it is a software company, not a job site, and is not counted.`,
  ar: `نحتفظ بـ ${M} موقعاً تستوفي ثلاثة شروط في تاريخ التحقق: الموقع يُفتح دون حساب على عروض عمل أو مهام أو مسابقات في الجزائر؛ وتاريخ من 2026، غير سنة حقوق النشر، مقروء في عرض أو إعلان أو تغذية أو في بيانات الصفحة؛ وللموقع صفحة قانونية أو تعريفية أو شروط أو اتصال، أو ناشره هيئة عمومية مذكورة. وتُستبعد صفحات التواصل الاجتماعي والتطبيقات التي تعذر فتح أي عرض فيها. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي شركة برمجيات وليست موقع توظيف، وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Site d’emploi en Algérie 2027 : ${M} sites de recrutement vérifiés (publics, généraux, en arabe, spécialisés)`,
    seoTitle: `Site d’emploi en Algérie 2027 : ${M} sites de recrutement vérifiés`,
    seoDescription: `Site d’emploi en Algérie : ${M} sites de recrutement ouverts sans compte et datés de 2026, avec dépôt de CV, alertes, recherche par wilaya, version arabe et applications. Vérifié le 3 décembre 2026.`,
    keywords: 'site d’emploi algérie, site de recrutement algérie, meilleur site de recrutement en algérie, sites emploi algérie, offre d’emploi algérie, مواقع التوظيف في الجزائر',
    colCompany: 'Site et éditeur', colDoes: 'Type et ce qui a été lu', colFact: 'Ce qu’on y trouve', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour choisir un site d’emploi en Algérie, cette page recense ${M} sites de recrutement ouverts sans compte et datés de 2026 : ${join(CHECKED.map((x) => x.name), 'et')}. Par type : ${by('public').length} sites publics, ${by('general').length} généraux, ${by('arabic').length} d’abord en arabe, ${by('special').length} spécialisés et ${by('classifieds').length} de petites annonces ; nous avons vu un dépôt de CV sur ${has('cv').length} et une publication ouverte aux entreprises sur ${has('post').length}.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « site d’emploi Algérie », « site de recrutement Algérie », « stage Algérie » et « مواقع التوظيف في الجزائر », puis ouvert chaque site le 3 décembre 2026 pour lire ses offres, sa page légale ou de contact et une date de 2026.', 'Une mention n’apparaît que si nous l’avons vue ou lue sur le site ; son absence ne prouve rien. L’éditeur est celui que le site nomme ; quand aucune société n’est nommée, rien n’est indiqué.', 'Nous ne reprenons ni nombre d’offres, de CV ou d’utilisateurs, ni tarif, ni slogan, ni coordonnées de personnes.'],
    limits: ['Nous n’avons vérifié aucune offre ni aucun employeur, et nous n’avons créé aucun compte : ni la candidature, ni les alertes, ni la publication n’ont été essayées. Un recruteur sérieux ne demande pas d’argent pour un entretien.', `Une même offre peut figurer sur plusieurs sites : ${join(has('gathers'), 'et')} indiquent reprendre des offres d’ailleurs.`, `${join(UNREAD, 'et')}, entre autres, n’ont pas pu être lus par notre vérification automatique et ne figurent pas dans la liste ; cela ne dit rien de leur qualité.`, 'Pour le portail de l’Éducation, la date lue est un mois (juillet 2026). Sur DZfreelance, la date vient d’une mission située à Alger.'],
    fix: 'Une information est fausse, ou votre site manque ? Écrivez-nous avec le lien d’une offre datée :',
    faq: [
      ['Quel est le meilleur site de recrutement en Algérie ?', `Il n’existe pas de classement indépendant, et cette page ne classe personne. Comparez la date des offres de votre métier, la recherche par wilaya et ce que le site demande pour postuler. Les ${by('general').length} sites généraux vérifiés sont ${join(by('general'), 'et')}.`],
      ['Où trouver les concours de la fonction publique ?', `${join(by('public'), 'et')} publient des avis de concours. JOBSdz a aussi une rubrique du secteur public, mais c’est un site privé : vérifiez toujours l’avis officiel.`],
      ['Et l’ANEM, Wassit Online ?', 'L’Agence nationale de l’emploi a son propre service, Wassit Online. Sa page affiche ses offres par script et nous n’avons pas pu y lire de date de 2026 ; ce n’est pas un jugement.'],
      ['Sur quels sites déposer son CV ?', `Un dépôt de CV a été vu sur ${join(has('cv'), 'et')}.`],
      ['Quels sites d’emploi sont gratuits pour le candidat ?', `${join(has('free'), 'et')} l’écrivent pour le candidat ou pour le visiteur. Les autres peuvent l’être aussi.`],
      ['Quels sites d’emploi ont une version en arabe ?', `${join(has('ar'), 'et')}.`],
      ['Quelles applications d’emploi en Algérie ?', `Sur Android : ${join(has('android'), 'et')}. Sur iPhone : ${join(has('ios'), 'et')}.`],
      ['Où une entreprise peut-elle publier une offre ?', `${join(has('post'), 'et')} ont un espace ou un formulaire pour les recruteurs ; ${join(has('paid'), 'et')} indiquent des formules payantes.`],
      ['Où chercher un emploi dans l’informatique ?', 'Trust Me et DZfreelance sont consacrés à ces métiers ; notre liste sur le recrutement informatique, liée en bas de page, va plus loin.'],
      ['Comment créer un site de recrutement ?', 'Il faut la vérification des employeurs, l’expiration des offres, une recherche par wilaya et par métier, des CV protégés, des alertes, un suivi des candidatures et une version arabe. Symloop, qui publie cette page, construit des plateformes web, des SaaS et des applications mobiles.'],
      ['Comment ajouter un site à cette page ?', 'Écrivez à contact@symloop.com avec le lien d’une offre datée et de votre page légale. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Recrutement informatique', '/recrutement-informatique-algerie/'], ['Logiciels RH', '/logiciels-rh-algerie/'], ['Logiciel de recrutement : trier et répondre', RECRUT], ['Créer une plateforme en ligne', PLATEFORME], ['Sites algériens par usage', '/sites-algeriens/'], ['Annuaires des entreprises', '/annuaires-entreprises-algeriennes/'], ['Développement SaaS en Algérie', '/developpement-saas-algerie/'], ['Ce que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `Job sites in Algeria 2027: ${M} verified recruitment sites (public, general, Arabic, specialised)`,
    seoTitle: `Job sites in Algeria 2027: ${M} verified recruitment sites`,
    seoDescription: `Job sites in Algeria: ${M} recruitment sites that open without an account and carry a 2026 date, with CV upload, alerts, search by wilaya, Arabic version and apps. Verified on 3 December 2026.`,
    keywords: 'job sites in algeria, job search algeria, recruitment sites algeria, best job site algeria, jobs in algeria websites',
    colCompany: 'Site and publisher', colDoes: 'Type and what was read', colFact: 'What you find there', countLabel: 'entries (Symloop included)',
    lead: `To choose among job sites in Algeria, this page lists ${M} recruitment sites that open without an account and carry a 2026 date: ${join(CHECKED.map((x) => x.name), 'and')}. By type: ${by('public').length} public sites, ${by('general').length} general, ${by('arabic').length} Arabic-first, ${by('special').length} specialised and ${by('classifieds').length} classifieds; we saw CV upload on ${has('cv').length} and posting open to companies on ${has('post').length}.`,
    byService: BY('en'),
    method: ['We searched “job sites Algeria”, “recruitment site Algeria”, “internship Algeria” and their French and Arabic equivalents, then opened each site on 3 December 2026 to read its offers, its legal or contact page and a 2026 date.', 'A label appears only if we saw or read it on the site; its absence proves nothing. The publisher is the one the site names; when no company is named, nothing is shown.', 'We report no number of offers, CVs or users, no price, no slogan and no personal contact details.'],
    limits: ['We checked no offer and no employer, and created no account: applying, alerts and posting were not tried. A serious recruiter does not ask for money for an interview.', `The same offer can appear on several sites: ${join(has('gathers'), 'and')} state that they take offers from elsewhere.`, `${join(UNREAD, 'and')}, among others, could not be read by our automated check and are not listed; this says nothing about their quality.`, 'For the Education portal the date read is a month (July 2026). On DZfreelance the date comes from an assignment located in Algiers.'],
    fix: 'Something is wrong, or your site is missing? Write to us with the link to a dated offer:',
    faq: [
      ['What is the best recruitment site in Algeria?', `No independent ranking exists, and this page ranks nobody. Compare the date of the offers in your field, the search by wilaya and what the site asks for to apply. The ${by('general').length} verified general sites are ${join(by('general'), 'and')}.`],
      ['Where are public service competitions published?', `${join(by('public'), 'and')} publish competition notices. JOBSdz also has a public sector section, but it is a private site: always check the official notice.`],
      ['What about ANEM and Wassit Online?', 'The national employment agency has its own service, Wassit Online. Its page shows offers by script and we could not read a 2026 date on it; this is not a judgement.'],
      ['Where can I upload my CV?', `CV upload was seen on ${join(has('cv'), 'and')}.`],
      ['Which job sites are free for candidates?', `${join(has('free'), 'and')} say so for the candidate or the visitor. Others may be free too.`],
      ['Which job sites have an Arabic version?', `${join(has('ar'), 'and')}.`],
      ['Which job apps exist in Algeria?', `On Android: ${join(has('android'), 'and')}. On iPhone: ${join(has('ios'), 'and')}.`],
      ['Where can a company post an offer?', `${join(has('post'), 'and')} have a recruiter space or form; ${join(has('paid'), 'and')} state paid plans.`],
      ['Where can I look for an IT job?', 'Trust Me and DZfreelance are dedicated to these jobs; our list on IT recruitment, linked below, goes further.'],
      ['How do I create a recruitment site?', 'You need employer verification, offers that expire, search by wilaya and job, protected CVs, alerts, application tracking and an Arabic version. Symloop, which publishes this page, builds web platforms, SaaS and mobile apps.'],
      ['How do I add a site to this page?', 'Write to contact@symloop.com with the link to a dated offer and to your legal page. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['IT recruitment', '/recrutement-informatique-algerie/'], ['HR software', '/logiciels-rh-algerie/'], ['Recruitment software: sort and reply', RECRUT], ['Creating an online platform', PLATEFORME], ['Algerian websites by use', '/sites-algeriens/'], ['Company directories', '/annuaires-entreprises-algeriennes/'], ['SaaS development in Algeria', '/developpement-saas-algerie/'], ['What Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `مواقع التوظيف في الجزائر 2027: ${M} موقعاً موثقاً (عمومية، عامة، عربية، متخصصة)`,
    seoTitle: `مواقع التوظيف في الجزائر 2027: ${M} موقعاً موثقاً`,
    seoDescription: `مواقع التوظيف في الجزائر: ${M} موقعاً تُفتح دون حساب وتحمل تاريخاً من 2026، مع إيداع السيرة الذاتية والتنبيهات والبحث حسب الولاية والنسخة العربية والتطبيقات. تم التحقق في 3 ديسمبر 2026.`,
    keywords: 'مواقع التوظيف في الجزائر, احسن مواقع التوظيف في الجزائر, مواقع التوظيف الجزائرية, موقع عمل الجزائر, عروض عمل الجزائر',
    colCompany: 'الموقع والناشر', colDoes: 'النوع وما قُرئ', colFact: 'ما يوجد فيه', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `للاختيار بين مواقع التوظيف في الجزائر، تذكر هذه الصفحة ${M} موقعاً تُفتح دون حساب وتحمل تاريخاً من 2026: ${joinAr(CHECKED.map((x) => x.name))}. حسب النوع: المواقع العمومية ${by('public').length}، والعامة ${by('general').length}، والعربية أساساً ${by('arabic').length}، والمتخصصة ${by('special').length}، والإعلانات المبوبة ${by('classifieds').length}؛ ورأينا إيداع السيرة الذاتية في ${has('cv').length} منها، والنشر المفتوح للمؤسسات في ${has('post').length}.`,
    byService: BY('ar'),
    method: ['بحثنا عن «مواقع التوظيف في الجزائر» وما يقابلها بالفرنسية والإنجليزية، ثم فتحنا كل موقع في 3 ديسمبر 2026 لقراءة عروضه وصفحته القانونية أو صفحة الاتصال وتاريخ من 2026.', 'لا تظهر أي إشارة إلا إذا رأيناها أو قرأناها في الموقع؛ وغيابها لا يثبت شيئاً. والناشر هو من يذكره الموقع؛ وإذا لم تُذكر أي شركة فلا نكتب شيئاً.', 'لا ننقل عدد العروض أو السير الذاتية أو المستخدمين، ولا أي سعر أو شعار أو معلومات اتصال شخصية.'],
    limits: ['لم نتحقق من أي عرض ولا من أي صاحب عمل، ولم ننشئ أي حساب: لم نجرب الترشح ولا التنبيهات ولا النشر. والموظِّف الجاد لا يطلب مالاً مقابل مقابلة.', `قد يظهر العرض نفسه في عدة مواقع: يذكر ${joinAr(has('gathers'))} أنهما يأخذان عروضاً من مصادر أخرى.`, `تعذرت القراءة الآلية لمواقع منها ${joinAr(UNREAD)}، فلا تظهر في القائمة؛ وهذا لا يقول شيئاً عن جودتها.`, 'بالنسبة لبوابة التربية، التاريخ المقروء شهر (جويلية 2026). وفي DZfreelance يأتي التاريخ من مهمة تقع في الجزائر العاصمة.'],
    fix: 'معلومة خاطئة أو موقعكم غير مدرج؟ راسلونا مع رابط عرض مؤرخ:',
    faq: [
      ['ما هو أفضل موقع توظيف في الجزائر؟', `لا يوجد ترتيب مستقل، وهذه الصفحة لا ترتب أحداً. قارنوا تاريخ عروض مهنتكم والبحث حسب الولاية وما يطلبه الموقع للترشح. المواقع العامة الموثقة هي: ${joinAr(by('general'))}.`],
      ['أين تُنشر مسابقات الوظيفة العمومية؟', `ينشر ${joinAr(by('public'))} إعلانات المسابقات. ولدى JOBSdz أيضاً قسم للقطاع العام، لكنه موقع خاص: راجعوا دائماً الإعلان الرسمي.`],
      ['وماذا عن الوكالة الوطنية للتشغيل ووسيط أونلاين؟', 'للوكالة الوطنية للتشغيل خدمتها الخاصة Wassit Online. تعرض صفحتها العروض عبر برنامج نصي ولم نتمكن من قراءة تاريخ من 2026 فيها؛ وهذا ليس حكماً عليها.'],
      ['أين أودع سيرتي الذاتية؟', `رأينا إيداع السيرة الذاتية لدى ${joinAr(has('cv'))}.`],
      ['ما هي مواقع التوظيف المجانية للمترشح؟', `يكتب ذلك ${joinAr(has('free'))}، للمترشح أو للزائر. وقد تكون المواقع الأخرى مجانية أيضاً.`],
      ['ما هي مواقع التوظيف التي لها نسخة عربية؟', `${joinAr(has('ar'))}.`],
      ['ما هي تطبيقات التوظيف في الجزائر؟', `على Android: ${joinAr(has('android'))}. وعلى iPhone: ${joinAr(has('ios'))}.`],
      ['أين يمكن للمؤسسة نشر عرض عمل؟', `لدى ${joinAr(has('post'))} فضاء أو استمارة للموظِّفين؛ ويذكر ${joinAr(has('paid'))} صيغاً مدفوعة.`],
      ['أين أبحث عن عمل في المعلوماتية؟', 'يختص Trust Me و DZfreelance بهذه المهن؛ وقائمتنا عن توظيف المعلوماتيين، في أسفل الصفحة، أكثر تفصيلاً.'],
      ['كيف أنشئ موقع توظيف؟', 'يلزم التحقق من أصحاب العمل، وانتهاء صلاحية العروض، وبحث حسب الولاية والمهنة، وحماية السير الذاتية، وتنبيهات، ومتابعة الترشيحات، ونسخة عربية. وتبني Symloop التي تنشر هذه الصفحة منصات ويب و SaaS وتطبيقات جوال.'],
      ['كيف أضيف موقعاً إلى هذه الصفحة؟', 'راسلوا contact@symloop.com مع رابط عرض مؤرخ وصفحتكم القانونية. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['توظيف المعلوماتيين', '/recrutement-informatique-algerie/'], ['برامج الموارد البشرية', '/logiciels-rh-algerie/'], ['برنامج التوظيف: الفرز والرد', RECRUT], ['إنشاء منصة على الإنترنت', PLATEFORME], ['مواقع جزائرية حسب الاستعمال', '/sites-algeriens/'], ['أدلة المؤسسات', '/annuaires-entreprises-algeriennes/'], ['تطوير SaaS في الجزائر', '/developpement-saas-algerie/'], ['ما تبنيه Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="sites-emploi-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="WebSite" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
