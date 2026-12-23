// Verified dataset: platforms where one finds freelancers in Algeria.
//
// Selection rule (published on the page): (a) the site opened without login on VERIFIED_ON on services,
// profiles or assignments, and states that it serves Algeria or has a page, filter or help text naming
// Algeria; (b) a 2026 date, other than a copyright year, was read on an assignment, service, profile,
// text, blog or store page; (c) a publisher is named or it has its own legal, about or terms page.
// hold: the site states it keeps the payment until delivery; direct: it states that the client pays the
// freelancer directly; local: means of payment used in Algeria stated; payout: withdrawal to Algeria stated;
// fee: commission or subscription stated. No prices, rates, counts, ranking, personal data, legal content.
// Corrections: contact@symloop.com.

export const VERIFIED_ON = '2026-12-03';

export const FREELANCE = [
  { name: 'Symloop', url: 'https://symloop.com/services/software-engineering/', focus: 'builder', self: true, services: ['builds'],
    note: { fr: 'Société de logiciel à Alger et à Sétif qui construit des logiciels sur mesure, des plateformes web, des SaaS, des applications iOS et Android et des systèmes d’IA. Périmètre écrit avant de commencer, code et comptes au nom du client, une démonstration toutes les deux semaines, plus de 100 projets livrés.', en: 'Software company in Algiers and Sétif that builds custom software, web platforms, SaaS, iOS and Android apps and AI systems. Written scope before starting, code and accounts in the client’s name, a demo every two weeks, more than 100 projects delivered.', ar: 'شركة برمجيات في الجزائر العاصمة وسطيف تبني برمجيات على المقاس ومنصات ويب و SaaS وتطبيقات iOS و Android وأنظمة ذكاء اصطناعي. نطاق مكتوب قبل البدء، الشيفرة والحسابات باسم الزبون، عرض كل أسبوعين، وأكثر من 100 مشروع مسلَّم.' } },
  { name: 'Contra', by: 'Contra.Work Inc.', url: 'https://contra.com/hire/web-developers-in-algiers-province-algeria', focus: 'international', services: ['post', 'services', 'profiles', 'it', 'design', 'dispute', 'invoice', 'fee', 'en'],
    note: { fr: 'Page de freelances web de la province d’Alger ; selon ses conditions, certains projets sont payés d’avance et d’autres non.', en: 'Page of web freelancers in Algiers Province; under its terms, some projects are prepaid and others not.', ar: 'صفحة مستقلي الويب في ولاية الجزائر؛ وحسب شروطه تُدفع بعض المشاريع مسبقاً دون غيرها.' } },
  { name: 'Dribbble', by: 'Dribbble Holdings Ltd.', url: 'https://dribbble.com/hire?location=algiers-dz', focus: 'international', services: ['post', 'services', 'profiles', 'it', 'design', 'fee', 'en'],
    note: { fr: 'Portfolios de designers, avec un filtre de lieu pour Alger.', en: 'Designer portfolios, with a location filter for Algiers.', ar: 'معارض أعمال مصممين، مع مرشح مكان للجزائر العاصمة.' } },
  { name: 'DZfreelance', by: 'laotop', url: 'https://www.dzfreelance.com/page/offre-d-emploie?lang=fr', focus: 'algerian', services: ['post', 'profiles', 'it', 'direct', 'ar', 'fr', 'en'],
    note: { fr: 'Missions informatiques avec lieu, durée et date ; ses conditions disent que le client paie directement le freelance.', en: 'IT assignments with place, duration and date; its terms say the client pays the freelancer directly.', ar: 'مهام معلوماتية مع المكان والمدة والتاريخ؛ وتذكر شروطه أن الزبون يدفع للمستقل مباشرة.' } },
  { name: 'dzlancer', by: 'DZLANCER', url: 'https://www.dzlancer.com/ar/', focus: 'algerian', services: ['post', 'services', 'profiles', 'it', 'design', 'writing', 'hold', 'local', 'dispute', 'fee', 'ar', 'en'],
    note: { fr: 'Se décrit comme une startup algérienne de microservices ; peu de projets récents ont été vus.', en: 'Describes itself as an Algerian startup for micro-services; few recent projects were seen.', ar: 'يصف نفسه بأنه شركة ناشئة جزائرية لتقديم الخدمات المصغرة؛ وقد رأينا مشاريع حديثة قليلة.' } },
  { name: 'Freelancer.com', by: 'Freelancer International Pty Limited', url: 'https://www.freelancer.com/freelancers/algeria', focus: 'international', services: ['post', 'profiles', 'it', 'dispute', 'fee', 'android', 'en'],
    note: { fr: 'Page de freelances en Algérie ; paiements par étapes verrouillés, que ses conditions distinguent d’un service de séquestre.', en: 'Page of freelancers in Algeria; locked milestone payments, which its terms distinguish from an escrow service.', ar: 'صفحة مستقلين في الجزائر؛ دفعات مرحلية مقفلة تميزها شروطه عن خدمة الضمان.' } },
  { name: 'freelancermap', by: 'freelancermap GmbH', url: 'https://www.freelancermap.com/freelancer/algeria', focus: 'international', services: ['post', 'profiles', 'it', 'design', 'writing', 'fee', 'en'],
    note: { fr: 'Annuaire de freelances en Algérie ; formules par abonnement, le site dit ne pas prendre de commission.', en: 'Directory of freelancers in Algeria; subscription plans, the site says it takes no commission.', ar: 'دليل مستقلين في الجزائر؛ صيغ باشتراك، ويقول الموقع إنه لا يأخذ عمولة.' } },
  { name: 'FreeWork Pro', by: 'AGENCE DWS', url: 'https://www.pro.freeworkdz.com/en/', focus: 'algerian', services: ['post', 'services', 'profiles', 'it', 'design', 'writing', 'direct', 'local', 'dispute', 'fee', 'ar', 'fr', 'en'],
    note: { fr: 'Annuaire de freelances avec filtre par wilaya, missions et services ; indique ne détenir ni garantir aucun paiement.', en: 'Freelancer directory with a filter by wilaya, assignments and services; states it neither holds nor guarantees payments.', ar: 'دليل مستقلين بمرشح حسب الولاية، ومهام وخدمات؛ ويذكر أنه لا يحتفظ بأي دفع ولا يضمنه.' } },
  { name: 'Khamsat', by: 'Hsoub Limited', url: 'https://khamsat.com/services/%D8%A7%D9%84%D8%AC%D8%B2%D8%A7%D8%A6%D8%B1', focus: 'arabic', services: ['post', 'services', 'it', 'design', 'writing', 'dispute', 'fee', 'payout', 'ar'],
    note: { fr: 'Services en arabe ; la page Algérie est un résultat de recherche, les vendeurs n’y sont pas forcément en Algérie.', en: 'Services in Arabic; the Algeria page is a search result, sellers are not necessarily in Algeria.', ar: 'خدمات بالعربية؛ وصفحة الجزائر نتيجة بحث، وقد لا يكون البائعون في الجزائر.' } },
  { name: 'Khedma Digital', by: 'Khedma Digital', url: 'https://www.khedmadigital.com/', focus: 'algerian', services: ['post', 'services', 'it', 'design', 'writing', 'hold', 'local', 'dispute', 'invoice', 'fee', 'fr'],
    note: { fr: 'Services numériques classés par métier et par wilaya, avec un formulaire de brief pour le client.', en: 'Digital services by trade and wilaya, with a brief form for the client.', ar: 'خدمات رقمية حسب المهنة والولاية، مع استمارة طلب للزبون.' } },
  { name: 'Mostaql', by: 'Hsoub Limited', url: 'https://mostaql.com/freelancers', focus: 'arabic', services: ['post', 'profiles', 'it', 'design', 'writing', 'hold', 'dispute', 'fee', 'payout', 'ar'],
    note: { fr: 'Projets et profils en arabe ; l’aide cite l’Algérie pour le retrait par virement, aucun filtre par pays n’a été vu.', en: 'Projects and profiles in Arabic; its help page names Algeria for bank withdrawals, no country filter was seen.', ar: 'مشاريع وملفات بالعربية؛ وتذكر صفحة المساعدة الجزائر للسحب البنكي، ولم نرَ مرشحاً حسب البلد.' } },
  { name: 'PeoplePerHour', by: 'People Per Hour Limited', url: 'https://www.peopleperhour.com/hire-freelancers/algeria', focus: 'international', services: ['post', 'services', 'profiles', 'it', 'design', 'writing', 'hold', 'dispute', 'invoice', 'fee', 'en'],
    note: { fr: 'Page de recrutement de freelances pour l’Algérie ; les sommes sont payées d’avance puis libérées.', en: 'Page to hire freelancers for Algeria; fees are prepaid, then released.', ar: 'صفحة لتوظيف مستقلين في الجزائر؛ تُدفع المبالغ مسبقاً ثم تُحرَّر.' } },
  { name: 'Soukwork', by: 'SARL Soukwork', url: 'https://www.soukwork.com/en', focus: 'algerian', services: ['post', 'profiles', 'it', 'design', 'writing', 'hold', 'local', 'dispute', 'invoice', 'fee', 'ar', 'fr', 'en'],
    note: { fr: 'Profils de freelances algériens par métier ; le site affiche un bandeau de version bêta.', en: 'Profiles of Algerian freelancers by trade; the site shows a beta banner.', ar: 'ملفات مستقلين جزائريين حسب المهنة؛ ويعرض الموقع شريط نسخة تجريبية.' } },
  { name: 'Talantys Freelance', by: 'Kynex Global / Talantys', url: 'https://freelance.talantys.com/', focus: 'algerian', services: ['services', 'it', 'design', 'writing', 'hold', 'local', 'invoice', 'fr'],
    note: { fr: 'Services tout faits à commander ; les conditions que nous avons lues portent sur le recrutement.', en: 'Ready-made services to order; the terms we read cover recruitment.', ar: 'خدمات جاهزة للطلب؛ والشروط التي قرأناها تخص التوظيف.' } },
  { name: 'Twine', by: 'Clowdy Limited', url: 'https://www.twine.net/find/developers/dz', focus: 'international', services: ['post', 'profiles', 'it', 'design', 'hold', 'fee', 'en'],
    note: { fr: 'Page de développeurs en Algérie ; ses conditions disent ne pas intervenir dans les litiges.', en: 'Page of developers in Algeria; its terms say it does not intervene in disputes.', ar: 'صفحة مطورين في الجزائر؛ وتذكر شروطه أنه لا يتدخل في النزاعات.' } },
];

// pages that a plain request could not read on VERIFIED_ON (not a judgement on the platform)
export const UNREAD = ['Upwork', 'Fiverr', 'Malt', 'Guru', 'Workana', 'Solterz'];
