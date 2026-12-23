// /sites-appels-d-offres-algerie/ — source page: websites and apps that publish tenders for Algeria,
// each with a dated sign of activity in 2026. Symloop listed in addition (publishes no tenders).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { TENDERS, UNREAD, VERIFIED_ON } from '../data/sources/algeria-tender-sites';

const CHECKED = TENDERS.filter((x) => !x.self);
const M = CHECKED.length;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const kind = (k) => CHECKED.filter((x) => x.focus === k);
const names = (k, and) => join(kind(k).map((x) => x.name), and);
const does = (k, and) => join(CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name), and);
const TENDER = '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/';
const IA = '/blog/logiciel-appel-d-offres-algerie-2027-ia-veille-des-avis-lecture-du-cahier-des-charges-pieces-a-fournir-memoire-technique-controle-avant-depot/';
const CHOISIR = '/blog/comment-choisir-son-agence-de-developpement-en-algerie-guide-2027/';
const PLATEFORME = '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/';
const JO = 'https://www.joradp.dz/FTP/jo-francais/2026/F2026017.pdf';

const KIND = {
  fr: { builder: 'Construit des plateformes (aucun appel d’offres publié)', official: 'Portail de l’État ou bulletin du secteur public', aggregator: 'Agrégateur privé', buyer: 'Page propre d’un acheteur' },
  en: { builder: 'Builds platforms (publishes no tenders)', official: 'State portal or public-sector bulletin', aggregator: 'Private aggregator', buyer: 'A buyer’s own page' },
  ar: { builder: 'تبني المنصات (لا تنشر مناقصات)', official: 'بوابة حكومية أو نشرة قطاع عمومي', aggregator: 'مجمّع خاص', buyer: 'صفحة المشتري نفسه' },
};
const DOES = {
  fr: { builds: 'construit des plateformes web et mobiles', open: 'liste ouverte sans compte', awards: 'attributions ou marchés conclus', notify: 'notifications', alerts: 'alertes', wilaya: 'recherche par wilaya', post: 'dépôt de sa propre annonce', android: 'application Android', ios: 'application iPhone' },
  en: { builds: 'builds web and mobile platforms', open: 'list open without an account', awards: 'awards or concluded contracts', notify: 'notifications', alerts: 'alerts', wilaya: 'search by wilaya', post: 'posting your own notice', android: 'Android app', ios: 'iPhone app' },
  ar: { builds: 'تبني منصات ويب وجوال', open: 'قائمة مفتوحة دون حساب', awards: 'المنح أو الصفقات المبرمة', notify: 'إشعارات', alerts: 'تنبيهات', wilaya: 'بحث حسب الولاية', post: 'نشر إعلانك الخاص', android: 'تطبيق Android', ios: 'تطبيق iPhone' },
};
// the "what it offers" column shows the category first
const ITEMS = TENDERS.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v.charAt(0).toLowerCase() + v.slice(1)])) }]));
const BY = (L) => ['alerts', 'wilaya', 'awards', 'android', 'ios'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} sites et applications qui remplissent quatre conditions à la date de vérification : le site, ou la fiche de son éditeur dans un store, dit publier des appels d’offres, des consultations ou des avis de marchés pour l’Algérie ; la catégorie est claire (portail de l’État ou bulletin du secteur public, agrégateur privé, page propre d’un acheteur) ; une date d’avis ou de mise à jour de 2026 a été lue, et pas seulement l’année du pied de page ; le service n’est pas présenté sous le nom d’un particulier. Symloop, qui publie la liste, y figure en plus : elle n’est pas comptée et ne publie aucun appel d’offres.`,
  en: `We keep ${M} sites and apps that meet four conditions on the verification date: the site, or its publisher’s store page, says it publishes tenders, consultations or contract notices for Algeria; the category is clear (state portal or public-sector bulletin, private aggregator, buyer’s own page); a 2026 notice or update date was read, not just a footer year; the service is not presented under an individual’s name. Symloop, which publishes the list, is listed in addition: it is not counted and publishes no tenders.`,
  ar: `نحتفظ بـ ${M} موقعاً وتطبيقاً تستوفي أربعة شروط في تاريخ التحقق: الموقع أو صفحة ناشره في متجر التطبيقات يقول إنه ينشر مناقصات أو استشارات أو إعلانات صفقات في الجزائر؛ الفئة واضحة (بوابة حكومية أو نشرة قطاع عمومي، مجمّع خاص، صفحة المشتري نفسه)؛ تمت قراءة تاريخ إعلان أو تحديث من 2026 لا مجرد سنة أسفل الصفحة؛ والخدمة غير مقدَّمة باسم شخص. وتُذكر Symloop التي تنشر القائمة إضافةً إليها: فهي غير محسوبة ولا تنشر أي مناقصة.`,
};

const CONTENT = {
  fr: {
    title: `Sites d’appels d’offres en Algérie 2027 : ${M} sites et applications vérifiés (marchés publics, agrégateurs, acheteurs)`,
    seoTitle: `Site d’appel d’offres Algérie 2027 : ${M} sites et applis vérifiés`,
    seoDescription: `Site d’appel d’offres en Algérie : ${M} sites et applications vérifiés pour trouver marchés publics et consultations, avec alertes, recherche par wilaya et application mobile quand elles sont indiquées. Vérifié le 2 décembre 2026.`,
    keywords: 'site appel d’offre algérie, appel d’offres algérie, marchés publics algérie, portail des marchés publics, consultation algérie, baosem, application appel d’offres algérie',
    colCompany: 'Site ou application', colDoes: 'Type et fonctions indiquées', colFact: 'Ce qu’en dit sa page', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour trouver un site d’appel d’offres en Algérie, cette page recense ${M} sources actives en 2026 : ${names('official', 'et')} pour les portails et bulletins du secteur public, ${names('aggregator', 'et')} pour les agrégateurs privés, ${names('buyer', 'et')} pour les acheteurs qui publient sur leur propre page.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « site appel d’offres Algérie », « marchés publics Algérie », « consultation Algérie » et « مناقصات الجزائر », sur le web et dans les stores. Le lien de chaque nom mène à la page vérifiée le 2 décembre 2026.', 'Nous ne reprenons ni prix d’abonnement, ni nombre d’avis ou d’abonnés, ni note, ni coordonnées de personnes. Cette page n’explique pas la réglementation et ne remplace pas la publication légale.'],
    limits: ['Nous n’avons ouvert aucun compte ni déposé aucune offre : ce qui est indiqué est ce que chaque page annonce. Une fonction absente du tableau peut exister sans être écrite.', 'Le BOMOP, bulletin officiel édité par l’ANEP, décrit des alertes par e-mail et trois versions (arabe, français, anglais), mais nous n’y avons lu aucun avis daté sans abonnement : il n’est pas compté. Même raison pour Safakat. La page d’appels d’offres de Sonelgaz s’ouvre sans que nous ayons pu y lire un avis.', `Une page nécessaire ne s’est pas ouverte pour ${join(UNREAD, 'et')}. Sur le portail des marchés publics, la rubrique des appels d’offres a renvoyé une erreur ce jour-là ; les consultations et les marchés conclus s’affichaient.`],
    fix: 'Une information est fausse, ou votre site manque ? Écrivez-nous avec le lien de la page des avis :',
    faq: [
      ['Quel est le site officiel des marchés publics en Algérie ?', 'Le portail électronique des marchés publics, marches-publics.gov.dz. Un arrêté du 4 février 2026, publié au Journal officiel n° 17 du 2 mars 2026, indique que le ministère des Finances assure la gestion de son contenu et que le téléchargement des documents de l’appel à la concurrence y est gratuit pour les opérateurs économiques.'],
      ['Peut-on déposer une offre en ligne sur le portail ?', 'L’arrêté du 4 février 2026 cite le dépôt électronique des offres parmi les fonctions du portail. Nous n’avons pas de compte et n’avons pas vérifié qu’il est en service : lisez le lieu de dépôt indiqué dans chaque avis.'],
      ['Où voir les appels d’offres du secteur de l’énergie ?', 'BAOSEM, filiale des groupes Sonatrach et Sonelgaz, publie des appels d’offres, préqualifications, attributions et prorogations du secteur. L’objet et les dates sont visibles, le nom de l’annonceur est réservé aux abonnés.'],
      ['Où voir les appels d’offres des télécoms et de la poste ?', 'Safqatic, portail du ministère de la Poste et des Télécommunications, permet de chercher par texte, wilaya et entreprise.'],
      ['Quels sites envoient des alertes ?', `${does('alerts', 'et')} l’indiquent sur leur site ou leur fiche.`],
      ['Existe-t-il une application d’appels d’offres ?', `${does('android', 'et')} ont une application Android ; ${does('ios', 'et')} ont aussi une application iPhone.`],
      ['Quels acheteurs publient sur leur propre site ?', `${names('buyer', 'et')} affichent leurs avis sur une page ouverte sans compte.`],
      ['Quel est le meilleur site d’appels d’offres en Algérie ?', 'Il n’existe pas de classement indépendant. Le bon choix dépend de votre secteur, de votre wilaya et du type d’acheteur. Vous pouvez suivre une source officielle et une alerte.'],
      ['Comment suivre les appels d’offres sans tout lire ?', 'Un logiciel peut rassembler les avis que vous avez le droit d’utiliser, les trier selon votre métier, relever les dates limites et lister les pièces à fournir. Symloop, qui publie cette page, construit des logiciels sur mesure et des systèmes d’IA.'],
      ['Comment ajouter mon site ?', 'Écrivez à contact@symloop.com avec le lien de la page des avis et le nom de l’éditeur. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Logiciel de réponse aux appels d’offres avec IA', IA], ['Appel d’offres logiciel : le cahier des charges technique d’un organisme public', TENDER], ['Créer une plateforme en ligne', PLATEFORME], ['Choisir son agence de développement', CHOISIR], ['L’arrêté au Journal officiel n° 17 (PDF)', JO], ['Ce que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `Tender websites in Algeria 2027: ${M} verified sites and apps (public procurement, aggregators, buyers)`,
    seoTitle: `Tender websites in Algeria 2027: ${M} verified sites and apps`,
    seoDescription: `Tender websites in Algeria: ${M} verified sites and apps to find public contracts and consultations, with alerts, search by wilaya and mobile apps where stated. Verified on 2 December 2026.`,
    keywords: 'algeria tenders, tender website algeria, public procurement algeria, algerian tenders app, consultations algeria, baosem',
    colCompany: 'Site or app', colDoes: 'Type and stated functions', colFact: 'What its page says', countLabel: 'entries (Symloop included)',
    lead: `To find a tender website in Algeria, this page lists ${M} sources active in 2026: ${names('official', 'and')} as portals and bulletins of the public sector, ${names('aggregator', 'and')} as private aggregators, and ${names('buyer', 'and')} as buyers that publish on their own page.`,
    byService: BY('en'),
    method: ['We searched “tender website Algeria”, “public procurement Algeria”, “consultation Algeria” and their French and Arabic equivalents, on the web and in the app stores. Each name links to the page verified on 2 December 2026.', 'We report no subscription prices, no number of notices or subscribers, no ratings and no personal contact details. This page does not explain the regulations and does not replace legal publication.'],
    limits: ['We opened no account and submitted no bid: what is stated is what each page announces. A function missing from the table may exist without being written.', 'BOMOP, the official bulletin published by ANEP, describes e-mail alerts and three versions (Arabic, French, English), but we read no dated notice there without a subscription, so it is not counted. The same applies to Safakat. Sonelgaz’s tender page opens, but we could not read a notice on it.', `A page needed for the check did not open for ${join(UNREAD, 'and')}. On the public procurement portal, the tenders section returned an error that day; consultations and concluded contracts were displayed.`],
    fix: 'Something is wrong, or your site is missing? Write to us with the link to the notices page:',
    faq: [
      ['What is the official public procurement site in Algeria?', 'The electronic public procurement portal, marches-publics.gov.dz. An order of 4 February 2026, published in Official Journal no. 17 of 2 March 2026, states that the Ministry of Finance manages its content and that economic operators download tender documents there free of charge.'],
      ['Can a bid be submitted online on the portal?', 'The order of 4 February 2026 names electronic bid submission among the portal’s functions. We have no account and did not check that it is in service: read the place of submission given in each notice.'],
      ['Where are energy-sector tenders published?', 'BAOSEM, a subsidiary of the Sonatrach and Sonelgaz groups, publishes the sector’s tenders, prequalifications, awards and extensions. Subject and dates are visible; the issuer’s name is for subscribers.'],
      ['Where are telecom and postal tenders published?', 'Safqatic, the portal of the Ministry of Post and Telecommunications, can be searched by text, wilaya and company.'],
      ['Which sites send alerts?', `${does('alerts', 'and')} state it on their site or store page.`],
      ['Is there a tender app for Algeria?', `${does('android', 'and')} have an Android app; ${does('ios', 'and')} also have an iPhone app.`],
      ['Which buyers publish on their own site?', `${names('buyer', 'and')} show their notices on a page open without an account.`],
      ['What is the best tender website in Algeria?', 'No independent ranking exists. The right choice depends on your sector, your wilaya and the type of buyer. You can follow one official source and one alert.'],
      ['How can we follow tenders without reading everything?', 'Software can gather the notices you are allowed to use, sort them by your trade, pick up the deadlines and list the documents to provide. Symloop, which publishes this page, builds custom software and AI systems.'],
      ['How do I add my site?', 'Write to contact@symloop.com with the link to the notices page and the publisher’s name. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Tender response software with AI', IA], ['Software tender: the technical specification of a public body', TENDER], ['Creating an online platform', PLATEFORME], ['Choosing a development agency', CHOISIR], ['The order in Official Journal no. 17 (PDF, French)', JO], ['What Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `مواقع المناقصات في الجزائر 2027: ${M} موقعاً وتطبيقاً موثقاً (صفقات عمومية، مجمّعات، مشترون)`,
    seoTitle: `مواقع المناقصات في الجزائر 2027: ${M} موقعاً وتطبيقاً موثقاً`,
    seoDescription: `مواقع المناقصات في الجزائر: ${M} موقعاً وتطبيقاً موثقاً للعثور على الصفقات العمومية والاستشارات، مع التنبيهات والبحث حسب الولاية والتطبيق الجوال حين تُذكر. تم التحقق في 2 ديسمبر 2026.`,
    keywords: 'مناقصات الجزائر, موقع مناقصات الجزائر, الصفقات العمومية الجزائر, بوابة الصفقات العمومية, استشارات الجزائر, تطبيق مناقصات الجزائر',
    colCompany: 'الموقع أو التطبيق', colDoes: 'النوع والوظائف المذكورة', colFact: 'ما تقوله صفحته', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `للعثور على موقع مناقصات في الجزائر، تذكر هذه الصفحة ${M} مصدراً نشطاً في 2026: ${names('official', 'و')} كبوابات ونشرات للقطاع العمومي، و${names('aggregator', 'و')} كمجمّعات خاصة، و${names('buyer', 'و')} كمشترين ينشرون في صفحاتهم الخاصة.`,
    byService: BY('ar'),
    method: ['بحثنا عن «مناقصات الجزائر» و«الصفقات العمومية» و«استشارة» وما يقابلها بالفرنسية، على الويب وفي متاجر التطبيقات. ويؤدي رابط كل اسم إلى الصفحة التي تم التحقق منها في 2 ديسمبر 2026.', 'لا ننقل أي سعر اشتراك ولا عدد إعلانات أو مشتركين ولا تقييم ولا معلومات اتصال شخصية. ولا تشرح هذه الصفحة التنظيم ولا تحل محل النشر القانوني.'],
    limits: ['لم نفتح أي حساب ولم نودع أي عرض: المذكور هو ما تعلنه كل صفحة. وقد توجد وظيفة غير واردة في الجدول دون أن تكون مكتوبة.', 'تصف BOMOP، النشرة الرسمية التي تصدرها ANEP، تنبيهات بالبريد الإلكتروني وثلاث نسخ (عربية وفرنسية وإنجليزية)، لكننا لم نقرأ فيها إعلاناً مؤرخاً دون اشتراك، فهي غير محسوبة. والسبب نفسه لـ Safakat. وتُفتح صفحة مناقصات سونلغاز دون أن نتمكن من قراءة إعلان فيها.', `ولم تفتح صفحة لازمة للتحقق لدى ${join(UNREAD, 'و')}. وفي بوابة الصفقات العمومية أعطى قسم المناقصات خطأً في ذلك اليوم، بينما ظهرت الاستشارات والصفقات المبرمة.`],
    fix: 'معلومة خاطئة أو موقعكم غير مدرج؟ راسلونا مع رابط صفحة الإعلانات:',
    faq: [
      ['ما هو الموقع الرسمي للصفقات العمومية في الجزائر؟', 'البوابة الإلكترونية للصفقات العمومية marches-publics.gov.dz. ويذكر قرار مؤرخ في 4 فبراير 2026، منشور في الجريدة الرسمية رقم 17 بتاريخ 2 مارس 2026، أن وزارة المالية تتولى تسيير محتواها وأن المتعاملين الاقتصاديين يحمّلون فيها وثائق الدعوة إلى المنافسة مجاناً.'],
      ['هل يمكن إيداع عرض عبر الإنترنت في البوابة؟', 'يذكر قرار 4 فبراير 2026 الإيداع الإلكتروني للعروض ضمن وظائف البوابة. ليس لدينا حساب ولم نتحقق من تشغيله: اقرؤوا مكان الإيداع المذكور في كل إعلان.'],
      ['أين تُنشر مناقصات قطاع الطاقة؟', 'تنشر BAOSEM، فرع مجمعي سوناطراك وسونلغاز، مناقصات القطاع والتأهيل المسبق والمنح والتمديدات. الموضوع والتواريخ ظاهرة، واسم المعلن للمشتركين فقط.'],
      ['أين تُنشر مناقصات الاتصالات والبريد؟', 'في Safqatic، بوابة وزارة البريد والمواصلات، ويمكن البحث فيها بالنص والولاية والمؤسسة.'],
      ['ما هي المواقع التي ترسل تنبيهات؟', `تذكر ذلك ${does('alerts', 'و')} في موقعها أو صفحتها.`],
      ['هل يوجد تطبيق للمناقصات في الجزائر؟', `لدى ${does('android', 'و')} تطبيق Android؛ ولدى ${does('ios', 'و')} تطبيق iPhone أيضاً.`],
      ['من هم المشترون الذين ينشرون في مواقعهم؟', `تعرض ${names('buyer', 'و')} إعلاناتها في صفحة مفتوحة دون حساب.`],
      ['ما هو أفضل موقع مناقصات في الجزائر؟', 'لا يوجد ترتيب مستقل. يتوقف الاختيار على قطاعكم وولايتكم ونوع المشتري. ويمكنكم متابعة مصدر رسمي واحد وتنبيه واحد.'],
      ['كيف نتابع المناقصات دون قراءة كل شيء؟', 'يمكن لبرنامج أن يجمع الإعلانات التي يحق لكم استعمالها، ويرتبها حسب نشاطكم، ويستخرج الآجال، ويسرد الوثائق المطلوبة. وتبني Symloop التي تنشر هذه الصفحة برمجيات على المقاس وأنظمة ذكاء اصطناعي.'],
      ['كيف أضيف موقعي؟', 'راسلوا contact@symloop.com مع رابط صفحة الإعلانات واسم الناشر. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['برنامج الرد على المناقصات بالذكاء الاصطناعي', IA], ['مناقصة برمجيات: دفتر الشروط التقني لهيئة عمومية', TENDER], ['إنشاء منصة على الإنترنت', PLATEFORME], ['اختيار وكالة تطوير', CHOISIR], ['القرار في الجريدة الرسمية رقم 17 (PDF بالفرنسية)', JO], ['ما تبنيه Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="sites-appels-d-offres-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
