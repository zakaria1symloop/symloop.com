// Verified dataset: job sites and recruitment platforms showing offers located in Algeria.
//
// Selection rule (published on the page): (a) the site opened without login on VERIFIED_ON on job offers
// or recruitment competitions in Algeria; (b) a 2026 date, other than a copyright year, was read on an
// offer, a notice, a feed or in the page data ('month': month only); (c) it has its own legal, about,
// terms or contact page, or its publisher is a public body named on the site.
// 'by' is the publisher as the site states it; left out when no company is named. notices: announcements,
// not a platform with candidate accounts; gathers: the site says it takes offers from elsewhere; free/paid:
// as the site states. No counts, prices, ranking, personal data. Corrections: contact@symloop.com.

export const VERIFIED_ON = '2026-12-03';

export const JOB_SITES = [
  { name: 'Symloop', url: 'https://symloop.com/services/software-engineering/', focus: 'builder', self: true, services: ['builds'],
    note: { fr: 'Société de logiciel à Alger et à Sétif qui construit des logiciels sur mesure, des plateformes web, des SaaS, des applications iOS et Android et des systèmes d’IA. Périmètre écrit avant de commencer, code et comptes au nom du client, une démonstration toutes les deux semaines, plus de 100 projets livrés.', en: 'Software company in Algiers and Sétif that builds custom software, web platforms, SaaS, iOS and Android apps and AI systems. Written scope before starting, code and accounts in the client’s name, a demo every two weeks, more than 100 projects delivered.', ar: 'شركة برمجيات في الجزائر العاصمة وسطيف تبني برمجيات على المقاس ومنصات ويب و SaaS وتطبيقات iOS و Android وأنظمة ذكاء اصطناعي. نطاق مكتوب قبل البدء، الشيفرة والحسابات باسم الزبون، عرض كل أسبوعين، وأكثر من 100 مشروع مسلَّم.' } },
  { name: 'AlgerieAnnonces.com', url: 'https://www.algerieannonces.com/categorie/309/Emploi/Offres-emploi.html', focus: 'classifieds', services: ['post', 'wilaya'],
    note: { fr: 'Petites annonces avec une rubrique d’offres d’emploi datées, par wilaya.', en: 'Classifieds with a section of dated job offers, by wilaya.', ar: 'إعلانات مبوبة بقسم لعروض عمل مؤرخة حسب الولاية.' } },
  { name: 'Algeriejob.com', by: 'AFRICAWORK HOLDING, LTD', url: 'https://www.algeriejob.com/recherche-jobs-algerie', focus: 'general', services: ['account', 'cv', 'post', 'alerts', 'wilaya', 'sector', 'free', 'paid'],
    note: { fr: 'Offres par région et par secteur ; ses conditions prévoient des publications gratuites ou payantes.', en: 'Offers by region and sector; its terms provide for free or paid posting.', ar: 'عروض حسب المنطقة والقطاع؛ وتنص شروطه على نشر مجاني أو مدفوع.' } },
  { name: 'DGFP', by: 'Direction générale de la fonction publique', url: 'https://www.dgfp.gov.dz/', focus: 'public', services: ['ar', 'notices'],
    note: { fr: 'Avis d’ouverture de concours de recrutement, sans moteur de recherche d’offres.', en: 'Notices opening recruitment competitions, without a job search engine.', ar: 'إعلانات فتح مسابقات التوظيف، دون محرك بحث عن العروض.' } },
  { name: 'DZfreelance', by: 'laotop', url: 'https://www.dzfreelance.com/page/offre-d-emploie?lang=fr', focus: 'special', services: ['account', 'post', 'ar', 'en'],
    note: { fr: 'Missions informatiques pour indépendants, avec lieu, durée et date ; certaines sont à l’étranger.', en: 'IT assignments for freelancers, with place, duration and date; some are abroad.', ar: 'مهام معلوماتية للمستقلين مع المكان والمدة والتاريخ؛ وبعضها في الخارج.' } },
  { name: 'EmploiPartner', by: 'EURL Emploi Partner', url: 'https://www.emploipartner.com/fr/jobs/search', focus: 'general', services: ['account', 'cv', 'post', 'alerts', 'wilaya', 'sector', 'ar', 'en', 'android', 'paid'],
    note: { fr: 'Offres par région et par secteur, espace candidat et site séparé pour les entreprises.', en: 'Offers by region and sector, candidate space and a separate site for companies.', ar: 'عروض حسب المنطقة والقطاع، وفضاء للمترشح وموقع منفصل للمؤسسات.' } },
  { name: 'Emploitic', by: 'Emploitic SPA', url: 'https://emploitic.com/offres-d-emploi', focus: 'general', services: ['account', 'post', 'alerts', 'wilaya', 'sector', 'android', 'ios', 'free', 'paid'],
    note: { fr: 'Se décrit comme un portail consacré à l’emploi et au recrutement en Algérie.', en: 'Describes itself as a portal dedicated to jobs and recruitment in Algeria.', ar: 'يصف نفسه بأنه بوابة مخصصة للتشغيل والتوظيف في الجزائر.' } },
  { name: 'JOBSdz', url: 'https://jobsdz.com/ar/fonctions/', focus: 'arabic', services: ['account', 'cv', 'post', 'alerts', 'wilaya', 'sector', 'abroad', 'ar', 'free'],
    note: { fr: 'Offres du secteur public et du secteur privé, par wilaya et par domaine.', en: 'Public and private sector offers, by wilaya and field.', ar: 'عروض القطاعين العام والخاص، حسب الولاية والمجال.' } },
  { name: 'KhdmaDZ', url: 'https://khdmadz.com/', focus: 'general', services: ['account', 'cv', 'post', 'alerts', 'wilaya'],
    note: { fr: 'Indique proposer une sélection d’offres, sans garantir toute la couverture du marché ; alertes par Telegram.', en: 'States that it offers a selection of jobs without guaranteeing full market coverage; alerts by Telegram.', ar: 'يذكر أنه يقترح مجموعة مختارة من العروض دون ضمان تغطية كاملة للسوق؛ والتنبيهات عبر Telegram.' } },
  { name: 'LinkedIn', by: 'LinkedIn', url: 'https://www.linkedin.com/jobs/search?location=Algeria', focus: 'general', services: ['alerts'],
    note: { fr: 'Liste publique d’offres situées en Algérie ; un compte peut être demandé pour aller plus loin.', en: 'Public list of offers located in Algeria; an account may be required to go further.', ar: 'قائمة عامة لعروض تقع في الجزائر؛ وقد يُطلب حساب للمتابعة.' } },
  { name: 'Michael Page Africa', by: 'Michael Page', url: 'https://www.michaelpageafrica.com/fr/jobs/alg%C3%A9rie', focus: 'special', services: ['account', 'cv', 'alerts', 'sector', 'en'],
    note: { fr: 'Cabinet de recrutement qui publie les postes qu’il pourvoit en Algérie.', en: 'Recruitment firm publishing the positions it fills in Algeria.', ar: 'مكتب توظيف ينشر المناصب التي يشغلها في الجزائر.' } },
  { name: 'ReliefWeb', by: 'OCHA (Nations unies)', url: 'https://reliefweb.int/jobs?list=Algeria%20Jobs&advanced-search=%28C16%29', focus: 'special', services: ['alerts', 'en'],
    note: { fr: 'Postes du secteur humanitaire en Algérie, avec date de publication et date limite.', en: 'Humanitarian jobs in Algeria, with posting and closing dates.', ar: 'مناصب القطاع الإنساني في الجزائر مع تاريخ النشر وآخر أجل.' } },
  { name: 'SFN Emploi', by: 'SFN Emploi', url: 'https://sfnemploi.com/wilaya/all/', focus: 'arabic', services: ['wilaya', 'sector', 'ar', 'android', 'ios', 'notices'],
    note: { fr: 'Se décrit comme un site d’information sur le recrutement et le marché du travail en Algérie.', en: 'Describes itself as a news site on recruitment and the job market in Algeria.', ar: 'يصف نفسه بأنه موقع إخباري متخصص في أخبار التوظيف وسوق الشغل في الجزائر.' } },
  { name: 'SogJob', url: 'https://www.sogjob.com/', focus: 'arabic', services: ['abroad', 'ar', 'notices'],
    note: { fr: 'Annonces du secteur public, du secteur privé et de l’étranger, en arabe et en français.', en: 'Public sector, private sector and foreign announcements, in Arabic and French.', ar: 'إعلانات القطاع العام والخاص والخارج، بالعربية والفرنسية.' } },
  { name: 'Talantys', by: 'Kynex Global / Talantys', url: 'https://talantys.com/offers', focus: 'general', services: ['account', 'cv', 'post', 'alerts', 'intern', 'free', 'paid'],
    note: { fr: 'Offres datées avec le lieu, rubrique de stages et espace pour les recruteurs.', en: 'Dated offers with the place, an internship section and a recruiter space.', ar: 'عروض مؤرخة مع المكان، وقسم للتربصات وفضاء للموظِّفين.' } },
  { name: 'Talent.com Algérie', by: 'Talent.com Inc.', url: 'https://dz.talent.com/jobs?l=Algeria', focus: 'general', services: ['post', 'alerts', 'ar', 'en', 'free', 'gathers'],
    note: { fr: 'Moteur de recherche d’offres qui indique référencer aussi des offres de tiers.', en: 'Job search engine that states it also indexes third-party offers.', ar: 'محرك بحث عن العروض يذكر أنه يفهرس أيضاً عروض جهات أخرى.' } },
  { name: 'Tamkeen Algeria', by: 'Tamkeen Algeria', url: 'https://tamkeenalgeria.com/jobs', focus: 'general', services: ['account', 'cv', 'post', 'ar', 'en', 'android', 'ios', 'paid'],
    note: { fr: 'Application et site qui mettent en relation chercheurs d’emploi et recruteurs en Algérie.', en: 'App and site connecting job seekers and recruiters in Algeria.', ar: 'تطبيق وموقع يربطان الباحثين عن عمل بالموظِّفين في الجزائر.' } },
  { name: 'Tanqeeb Algérie', by: 'Izam, Inc.', url: 'https://algerie.tanqeeb.com/ar', focus: 'arabic', services: ['account', 'post', 'sector', 'ar', 'android', 'paid', 'gathers'],
    note: { fr: 'Indique rassembler les offres d’autres sites d’emploi, d’entreprises et de journaux.', en: 'States that it gathers offers from other job sites, companies and newspapers.', ar: 'يذكر أنه يجلب الوظائف من مواقع توظيف أخرى ومن الشركات والصحف.' } },
  { name: 'Tawdif Éducation', by: 'Ministère de l’Éducation nationale', url: 'https://tawdif.education.dz/', focus: 'public', services: ['ar', 'notices', 'month'],
    note: { fr: 'Concours de recrutement du secteur de l’éducation, ouverts ou fermés, datés au mois.', en: 'Recruitment competitions of the education sector, open or closed, dated by month.', ar: 'مسابقات التوظيف في قطاع التربية، مفتوحة أو مغلقة، مؤرخة بالشهر.' } },
  { name: 'Trust Me', url: 'https://www.trustme.work/', focus: 'special', services: ['post', 'en'],
    note: { fr: 'Offres pour les métiers de l’informatique en Algérie.', en: 'Offers for IT jobs in Algeria.', ar: 'عروض لمهن المعلوماتية في الجزائر.' } },
];

// pages that a plain request could not read on VERIFIED_ON (not a judgement on the site)
export const UNREAD = ['Wassit Online (ANEM)', 'Ouedkniss Emploi', 'Bayt', 'Indeed', 'Optioncarriere', 'Jooble'];
