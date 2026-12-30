// /sites-immobiliers-algerie/ — source page: property listing sites and apps usable in Algeria,
// each with a dated sign of activity in 2026. Symloop listed in addition (it runs no property site).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { PROPERTY, UNREAD, VERIFIED_ON } from '../data/sources/algeria-real-estate-sites';

const CHECKED = PROPERTY.filter((x) => !x.self);
const M = CHECKED.length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const has = (k) => CHECKED.filter((x) => x.services.includes(k));
const names = (k, and) => join(has(k).map((x) => x.name), and);
const ANNONCES = '/blog/comment-creer-un-site-d-annonces-en-algerie-2027-depot-d-annonce-moderation-fausses-annonces-recherche-mise-en-avant-comptes-pro/';
const PLATEFORME = '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/';

const KIND = {
  fr: { builder: 'Construit des plateformes (pas d’annonces)', property: 'Sites d’annonces immobilières', classifieds: 'Petites annonces avec rubrique immobilier', newbuild: 'Immobilier neuf' },
  en: { builder: 'Builds platforms (no listings)', property: 'Property listing sites', classifieds: 'Classifieds with a property section', newbuild: 'New-build property' },
  ar: { builder: 'تبني المنصات (بلا إعلانات)', property: 'مواقع إعلانات عقارية', classifieds: 'إعلانات مبوبة بقسم عقاري', newbuild: 'العقار الجديد' },
};
const DOES = {
  fr: { builds: 'construit des plateformes web et mobiles', sale: 'vente', rent: 'location', holiday: 'vacances', newbuild: 'neuf', land: 'terrains', commercial: 'locaux professionnels', map: 'carte', arabic: 'version arabe ou lien vers elle', android: 'application Android', ios: 'application iPhone' },
  en: { builds: 'builds web and mobile platforms', sale: 'sale', rent: 'rental', holiday: 'holiday rental', newbuild: 'new-build', land: 'land', commercial: 'commercial property', map: 'map', arabic: 'Arabic version or a link to it', android: 'Android app', ios: 'iPhone app' },
  ar: { builds: 'تبني منصات ويب وجوال', sale: 'بيع', rent: 'كراء', holiday: 'كراء العطل', newbuild: 'جديد', land: 'أراضٍ', commercial: 'محلات مهنية', map: 'خريطة', arabic: 'نسخة عربية أو رابط إليها', android: 'تطبيق Android', ios: 'تطبيق iPhone' },
};
const SELECTION = {
  fr: `Nous retenons ${M} plateformes qui remplissent quatre conditions à la date de vérification : leur site s’ouvre sur des annonces immobilières en Algérie ; il propose la vente, la location, la location de vacances ou le neuf ; il montre une date d’activité en 2026 (annonce, article ou mise à jour d’application), et pas seulement l’année du pied de page ; il a une page légale, à propos ou contact. Symloop, qui publie la liste, y figure en plus : elle n’est pas comptée et n’exploite pas de site immobilier.`,
  en: `We keep ${M} platforms that meet four conditions on the verification date: their site opens on property listings in Algeria; it offers sale, rental, holiday rental or new-build; it shows a 2026 activity date (listing, article or app update), not just a footer year; it has a legal, about or contact page. Symloop, which publishes the list, is listed in addition: it is not counted and runs no property site.`,
  ar: `نحتفظ بـ ${M} منصة تستوفي أربعة شروط في تاريخ التحقق: موقعها يفتح على إعلانات عقارية في الجزائر؛ يقترح البيع أو الكراء أو كراء العطل أو الجديد؛ يُظهر تاريخ نشاط في 2026 (إعلان أو مقال أو تحديث تطبيق) لا مجرد سنة أسفل الصفحة؛ وله صفحة قانونية أو تعريفية أو صفحة اتصال. وتُذكر Symloop التي تنشر القائمة إضافةً إليها: فهي غير محسوبة ولا تدير موقعاً عقارياً.`,
};
const BY = (L) => [['sale'], ['rent'], ['holiday'], ['newbuild'], ['map'], ['arabic'], ['android'], ['ios']].map(([k]) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);

const CONTENT = {
  fr: {
    title: `Sites immobiliers en Algérie 2027 : ${M} sites et applications vérifiés (vente, location, neuf, vacances)`,
    seoTitle: `Site immobilier Algérie 2027 : ${M} sites et applications vérifiés`,
    seoDescription: `Site immobilier en Algérie : ${M} sites et applications vérifiés pour la vente, la location, l’immobilier neuf et les vacances, avec la carte, la version arabe et les applications. Critères publiés, vérifié le 2 décembre 2026.`,
    keywords: 'site immobilier algérie, meilleur site immobilier algérie, site vente immobilier algérie, application immobilier algérie, site annonce immobilier algérie, location appartement algérie site',
    colCompany: 'Plateforme', colDoes: 'Ce qu’on y trouve', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour chercher un site immobilier en Algérie, cette page recense ${M} sites et applications actifs en 2026 : ${join(CHECKED.map((x) => x.name), 'et')}. ${has('sale').length} proposent la vente, ${has('rent').length} la location, ${has('holiday').length} les vacances et ${has('newbuild').length} une rubrique de neuf ; ${has('android').length} ont une application Android.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « site immobilier Algérie », « application immobilier Algérie », « site vente immobilier Algérie » et leurs équivalents, sur le web et dans les stores. Le lien de chaque nom mène au site vérifié le 2 décembre 2026.', 'La date d’activité a été relevée sur une annonce, un article ou une fiche d’application. Nous ne reprenons ni prix, ni nombre d’annonces ou d’utilisateurs, ni coordonnées de personnes.'],
    limits: ['Nous n’avons vérifié aucune annonce ni aucun vendeur : visitez le bien et contrôlez les documents avec un professionnel avant tout versement.', `Pour Lamacta, la date d’activité vient de la mise à jour de son application. ${join(UNREAD, 'et')} n’ont pas pu être lus par notre vérification automatique : ils ne figurent donc pas dans la liste, ce qui ne dit rien de leur qualité. Les agences qui ne publient que leurs propres biens ne sont pas retenues.`],
    fix: 'Une information est fausse, ou votre plateforme manque ? Écrivez-nous avec le lien d’une annonce datée :',
    faq: [
      ['Quel est le meilleur site immobilier en Algérie en 2027 ?', `Il n’existe pas de classement indépendant. Cette page présente ${M} sites vérifiés. Comparez ce que vous cherchez (vente, location, neuf, vacances), la wilaya couverte et la date des annonces.`],
      ['Quels sites proposent de la location ?', `${names('rent', 'et')} ont une rubrique de location.`],
      ['Où chercher un logement neuf ou sur plan ?', `${names('newbuild', 'et')} ont une rubrique de promotion immobilière ou de neuf ; Souknati y est entièrement consacrée.`],
      ['Où trouver une location de vacances ?', `${names('holiday', 'et')} ont une rubrique vacances ou saisonnière.`],
      ['Quelle application immobilière en Algérie ?', `Sur Android : ${names('android', 'et')}. Sur iPhone : ${names('ios', 'et')}.`],
      ['Quels sites ont une version en arabe ?', `Nous avons vu une version arabe, ou un lien vers elle, chez ${names('arabic', 'et')} ; d’autres peuvent en avoir une.`],
      ['Pourquoi Ouedkniss ne figure-t-il pas dans la liste ?', 'Sa rubrique immobilier s’ouvre, mais notre lecture automatique n’affichait que le titre de la page. Nous n’avons pas pu relever une annonce datée ; ce n’est pas un jugement.'],
      ['Comment créer un site immobilier en Algérie ?', 'Il faut le dépôt et la vérification des annonces, une recherche par wilaya et par carte, l’expiration des annonces, des comptes agences et promoteurs et une application mobile. Symloop, qui publie cette page, construit des plateformes web et mobiles.'],
      ['Comment ajouter mon site ?', 'Écrivez à contact@symloop.com avec le lien d’une annonce datée et de votre page légale. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Créer un site d’annonces', ANNONCES], ['Créer une plateforme en ligne', PLATEFORME], ['Sites de vente en ligne', '/sites-vente-en-ligne-algerie/'], ['Ce que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `Property websites in Algeria 2027: ${M} verified sites and apps (sale, rental, new-build, holiday)`,
    seoTitle: `Property websites in Algeria 2027: ${M} verified sites and apps`,
    seoDescription: `Property websites in Algeria: ${M} verified sites and apps for sale, rental, new-build and holiday lets, with map, Arabic version and mobile apps. Published criteria, verified on 2 December 2026.`,
    keywords: 'property website algeria, real estate website algeria, best real estate site algeria, real estate app algeria, buy apartment algeria, rent apartment algeria',
    colCompany: 'Platform', colDoes: 'What is on it', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `To find a property website in Algeria, this page lists ${M} sites and apps active in 2026: ${join(CHECKED.map((x) => x.name), 'and')}. ${has('sale').length} offer sale, ${has('rent').length} rental, ${has('holiday').length} holiday lets and ${has('newbuild').length} a new-build section; ${has('android').length} have an Android app.`,
    byService: BY('en'),
    method: ['We searched “property website Algeria”, “real estate app Algeria” and their French and Arabic equivalents, on the web and in the app stores. Each name links to the site verified on 2 December 2026.', 'The activity date was read on a listing, an article or a store page. We report no prices, no number of listings or users and no personal contact details.'],
    limits: ['We checked no listing and no seller: visit the property and have the documents checked by a professional before any payment.', `For Lamacta, the activity date comes from its app update. ${join(UNREAD, 'and')} could not be read by our automated check, so they are not listed; this says nothing about their quality. Agencies that publish only their own properties are not included.`],
    fix: 'Something is wrong, or your platform is missing? Write to us with the link to a dated listing:',
    faq: [
      ['What is the best property website in Algeria in 2027?', `No independent ranking exists. This page presents ${M} verified sites. Compare what you need (sale, rental, new-build, holiday), the wilaya covered and the date of the listings.`],
      ['Which sites offer rentals?', `${names('rent', 'and')} have a rental section.`],
      ['Where can I look for a new or off-plan home?', `${names('newbuild', 'and')} have a new-build or developer section; Souknati is entirely dedicated to it.`],
      ['Where can I find a holiday rental?', `${names('holiday', 'and')} have a holiday or seasonal section.`],
      ['Which property apps exist in Algeria?', `On Android: ${names('android', 'and')}. On iPhone: ${names('ios', 'and')}.`],
      ['Which sites have an Arabic version?', `We saw an Arabic version, or a link to one, at ${names('arabic', 'and')}; others may have one.`],
      ['Why is Ouedkniss not in the list?', 'Its property section opens, but our automated reading showed only the page title. We could not record a dated listing; this is not a judgement.'],
      ['How do I create a property website in Algeria?', 'You need listing submission and verification, search by wilaya and on a map, listing expiry, agency and developer accounts and a mobile app. Symloop, which publishes this page, builds web and mobile platforms.'],
      ['How do I add my site?', 'Write to contact@symloop.com with the link to a dated listing and to your legal page. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Creating a classifieds site', ANNONCES], ['Creating an online platform', PLATEFORME], ['Online selling sites', '/sites-vente-en-ligne-algerie/'], ['What Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `مواقع العقارات في الجزائر 2027: ${M} موقعاً وتطبيقاً موثقاً (بيع، كراء، جديد، عطل)`,
    seoTitle: `مواقع العقارات في الجزائر 2027: ${M} موقعاً وتطبيقاً موثقاً`,
    seoDescription: `مواقع العقارات في الجزائر: ${M} موقعاً وتطبيقاً موثقاً للبيع والكراء والعقار الجديد والعطل، مع الخريطة والنسخة العربية والتطبيقات. معايير منشورة، تم التحقق في 2 ديسمبر 2026.`,
    keywords: 'مواقع العقارات الجزائر, موقع عقارات الجزائر, تطبيق عقارات الجزائر, بيع شقق الجزائر, كراء شقق الجزائر',
    colCompany: 'المنصة', colDoes: 'ما يوجد فيها', colFact: 'ما يقوله موقعها', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `للبحث عن موقع عقارات في الجزائر، تذكر هذه الصفحة ${M} موقعاً وتطبيقاً نشطاً في 2026: ${join(CHECKED.map((x) => x.name), 'و')}. البيع متاح في ${has('sale').length}، والكراء في ${has('rent').length}، وكراء العطل في ${has('holiday').length}، وقسم للجديد في ${has('newbuild').length}؛ ولدى ${has('android').length} تطبيق Android.`,
    byService: BY('ar'),
    method: ['بحثنا عن «مواقع العقارات الجزائر» و«تطبيق عقارات الجزائر» وما يقابلها بالفرنسية، على الويب وفي متاجر التطبيقات. ويؤدي رابط كل اسم إلى الموقع الذي تم التحقق منه في 2 ديسمبر 2026.', 'قُرئ تاريخ النشاط في إعلان أو مقال أو صفحة تطبيق. لا ننقل أي سعر ولا عدد إعلانات أو مستخدمين ولا معلومات اتصال شخصية.'],
    limits: ['لم نتحقق من أي إعلان ولا من أي بائع: عاينوا العقار وراجعوا الوثائق مع مختص قبل أي دفع.', `بالنسبة لـ Lamacta، يأتي تاريخ النشاط من تحديث تطبيقها. وتعذرت قراءة ${join(UNREAD, 'و')} آلياً، لذلك لا تظهر في القائمة، وهذا لا يقول شيئاً عن جودتها. ولا تُدرج الوكالات التي تنشر عقاراتها فقط.`],
    fix: 'معلومة خاطئة أو منصتكم غير مدرجة؟ راسلونا مع رابط إعلان مؤرخ:',
    faq: [
      ['ما هو أفضل موقع عقارات في الجزائر سنة 2027؟', `لا يوجد ترتيب مستقل. تعرض هذه الصفحة ${M} موقعاً موثقاً. قارنوا ما تبحثون عنه (بيع، كراء، جديد، عطل) والولاية المغطاة وتاريخ الإعلانات.`],
      ['ما هي المواقع التي تقترح الكراء؟', `لدى ${names('rent', 'و')} قسم للكراء.`],
      ['أين أبحث عن مسكن جديد أو على المخطط؟', `لدى ${names('newbuild', 'و')} قسم للترقية العقارية أو الجديد؛ و Souknati مخصصة له كلياً.`],
      ['أين أجد كراءً للعطل؟', `لدى ${names('holiday', 'و')} قسم للعطل أو للكراء الموسمي.`],
      ['ما هي تطبيقات العقارات في الجزائر؟', `على Android: ${names('android', 'و')}. وعلى iPhone: ${names('ios', 'و')}.`],
      ['ما هي المواقع التي لها نسخة عربية؟', `رأينا نسخة عربية أو رابطاً إليها لدى ${names('arabic', 'و')}؛ وقد تكون لغيرها نسخة أيضاً.`],
      ['لماذا لا يظهر Ouedkniss في القائمة؟', 'يفتح قسم العقار فيه، لكن قراءتنا الآلية لم تُظهر سوى عنوان الصفحة. لم نتمكن من رصد إعلان مؤرخ؛ وهذا ليس حكماً عليه.'],
      ['كيف أنشئ موقع عقارات في الجزائر؟', 'يلزم إيداع الإعلانات والتحقق منها، وبحث حسب الولاية وعلى الخريطة، وانتهاء صلاحية الإعلانات، وحسابات للوكالات والمرقين وتطبيق جوال. وتبني Symloop التي تنشر هذه الصفحة منصات ويب وجوال.'],
      ['كيف أضيف موقعي؟', 'راسلوا contact@symloop.com مع رابط إعلان مؤرخ وصفحتكم القانونية. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['إنشاء موقع إعلانات', ANNONCES], ['إنشاء منصة على الإنترنت', PLATEFORME], ['مواقع البيع عبر الإنترنت', '/sites-vente-en-ligne-algerie/'], ['ما تبنيه Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="sites-immobiliers-algerie" content={CONTENT} items={PROPERTY} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={DOES} selectionNote={SELECTION} groups={['focus']} hideFounded />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
