// Verified dataset: platforms where a person or company in Algeria can sell digital products (files, courses,
// licences), by their own words.
//
// Selection rule (published on the page): (a) the site opened without login on VERIFIED_ON; (b) it states that it is
// Algerian, serves Algeria, or lists Algeria among its supported countries; (c) a page readable without an account
// and without running scripts says that a seller can sell files, courses or licences there; (d) a 2026 date, other
// than a copyright year, was read. Left out: resale of shared accounts, streaming or keys, trading, "earn money"
// schemes, sites whose key sentence is only in scripts. No prices, commissions, counts, ratings or names.
// No ranking. Corrections: contact@symloop.com.

export const VERIFIED_ON = '2026-12-03';

export const DIGITAL_PLATFORMS = [
  { name: 'Dirassa+', url: 'https://www.dirassaplus.com/en', focus: 'courses', services: ['courses', 'files', 'store', 'card', 'baridimob', 'certificate', 'ar', 'fr', 'en'],
    note: { fr: 'Plateforme qui donne à un enseignant ou une école un site pour vendre ses cours, avec une boutique de produits numériques ; article daté du 21 novembre 2026.', en: 'Platform giving a teacher or school a site to sell courses, with a shop for digital products; article dated 21 November 2026.', ar: 'منصة تمنح الأستاذ أو المدرسة موقعاً لبيع الدروس، مع متجر للمنتجات الرقمية؛ مقال مؤرخ في 21 نوفمبر 2026.' } },
  { name: 'DZBuild', url: 'https://dzbuild.com/', focus: 'stores', services: ['courses', 'files', 'store', 'card', 'baridimob', 'intl', 'instant', 'ar', 'android'],
    note: { fr: 'Création de boutique avec un thème pour fichiers et cours ; la carte internationale passe par Stripe, avec des conditions à lire ; guide daté du 26 septembre 2026.', en: 'Store builder with a theme for files and courses; international cards go through Stripe, with conditions to read; guide dated 26 September 2026.', ar: 'إنشاء متجر بقالب للملفات والدروس؛ والبطاقة الدولية عبر Stripe بشروط ينبغي قراءتها؛ دليل مؤرخ في 26 سبتمبر 2026.' } },
  { name: 'Fennaco', url: 'https://www.fennaco.com/', focus: 'courses', services: ['courses'],
    note: { fr: 'Site où des enseignants créent et vendent des cours en ligne ; moyen de paiement non lu ; article daté du 8 mai 2026.', en: 'Site where teachers create and sell online courses; payment method not read; article dated 8 May 2026.', ar: 'موقع ينشئ فيه الأساتذة دروساً ويبيعونها عبر الإنترنت؛ وسيلة الدفع غير مقروءة؛ مقال مؤرخ في 8 ماي 2026.' } },
  { name: 'Foorweb', url: 'https://foorweb.net/', focus: 'stores', services: ['courses', 'files', 'store', 'instant', 'ar', 'android'],
    note: { fr: 'Boutique en ligne qui cite les livres numériques et les formations ; date lue : mise à jour Google Play de février 2026.', en: 'Online store service naming e-books and training courses; date read: Google Play update of February 2026.', ar: 'خدمة متاجر تذكر الكتب الإلكترونية والدورات؛ التاريخ المقروء: تحديث Google Play في فيفري 2026.' } },
  { name: 'Freemius', url: 'https://freemius.com/', focus: 'international', services: ['software', 'en'],
    note: { fr: 'Vente de logiciels et de clés de licence ; l’Algérie figure dans sa liste de pays pris en charge. Article daté du 2 décembre 2026.', en: 'Selling software and licence keys; Algeria is in its list of supported countries. Article dated 2 December 2026.', ar: 'بيع البرمجيات ومفاتيح التراخيص؛ والجزائر ضمن قائمة البلدان المدعومة لديه. مقال مؤرخ في 2 ديسمبر 2026.' } },
  { name: 'Irevault', url: 'https://irevault.com/algeria', focus: 'international', services: ['courses', 'files', 'store', 'intl', 'instant', 'certificate', 'en', 'android'],
    note: { fr: 'Page dédiée à l’Algérie ; vente en dollars ; la manière de recevoir l’argent en Algérie n’a pas été établie. Nouveautés datées du 17 octobre 2026.', en: 'Page dedicated to Algeria; sales in dollars; how money is received in Algeria was not established. Changelog dated 17 October 2026.', ar: 'صفحة مخصصة للجزائر؛ البيع بالدولار؛ ولم نتمكن من تحديد كيفية استلام المال في الجزائر. مستجدات مؤرخة في 17 أكتوبر 2026.' } },
  { name: 'MIOR E-Learning', url: 'https://mior.io/solution/e-learning/', focus: 'courses', services: ['courses', 'store', 'certificate', 'fr'],
    note: { fr: 'Plateforme de cours au nom du formateur, avec support en Algérie indiqué ; moyen de paiement non lu ; article d’août 2026.', en: 'Course platform in the trainer’s name, with support in Algeria stated; payment method not read; article from August 2026.', ar: 'منصة دروس باسم المكوّن مع ذكر الدعم في الجزائر؛ وسيلة الدفع غير مقروءة؛ مقال من أوت 2026.' } },
  { name: 'Polar', url: 'https://polar.sh/', focus: 'international', services: ['files', 'software', 'en'],
    note: { fr: 'Fichiers et clés de licence ; l’Algérie figure dans sa liste de pays pris en charge. Nouveautés datées du 4 novembre 2026.', en: 'Files and licence keys; Algeria is in its list of supported countries. Changelog dated 4 November 2026.', ar: 'ملفات ومفاتيح تراخيص؛ والجزائر ضمن قائمة البلدان المدعومة لديه. مستجدات مؤرخة في 4 نوفمبر 2026.' } },
  { name: 'Symloop', url: 'https://symloop.com/services/software-engineering/', focus: 'builder', self: true, services: ['builds'],
    note: { fr: 'Société de logiciel à Alger et à Sétif qui construit des logiciels sur mesure, des plateformes web, des SaaS, des applications iOS et Android et des systèmes d’IA. Périmètre écrit avant de commencer, code et comptes au nom du client, une démonstration toutes les deux semaines, plus de 100 projets livrés.', en: 'Software company in Algiers and Sétif that builds custom software, web platforms, SaaS, iOS and Android apps and AI systems. Written scope before starting, code and accounts in the client’s name, a demo every two weeks, more than 100 projects delivered.', ar: 'شركة برمجيات في الجزائر العاصمة وسطيف تبني برمجيات على المقاس ومنصات ويب و SaaS وتطبيقات iOS و Android وأنظمة ذكاء اصطناعي. نطاق مكتوب قبل البدء، الشيفرة والحسابات باسم الزبون، عرض كل أسبوعين، وأكثر من 100 مشروع مسلَّم.' } },
  { name: 'Takka Store', url: 'https://takkastore.com/', focus: 'stores', services: ['files', 'store', 'card', 'baridimob', 'instant', 'ar'],
    note: { fr: 'Création de boutique, plusieurs pays ; article sur la vente de produits numériques en Algérie daté du 4 juillet 2026.', en: 'Store builder, several countries; article on selling digital products in Algeria dated 4 July 2026.', ar: 'إنشاء متجر في عدة بلدان؛ مقال عن بيع المنتجات الرقمية في الجزائر مؤرخ في 4 جويلية 2026.' } },
  { name: 'Zzenz', url: 'https://zzenz.com/', focus: 'stores', services: ['courses', 'files', 'store', 'card', 'intl', 'ar', 'android'],
    note: { fr: 'Création de boutique ; la foire aux questions traite les fichiers et les cours ; conditions mises à jour le 8 novembre 2026.', en: 'Store builder; its FAQ covers files and courses; terms updated on 8 November 2026.', ar: 'إنشاء متجر؛ وتتناول الأسئلة الشائعة الملفات والدروس؛ الشروط محدّثة في 8 نوفمبر 2026.' } },
];
