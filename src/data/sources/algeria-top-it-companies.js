// Verified dataset: "Top" list of software, web and mobile development companies in Algeria.
//
// Selection rule (published on the page): (a) the company's own site loads and states an office
// in Algeria; (b) it describes software, web or mobile development services; (c) it shows activity
// since 2025; (d) it has a profile on at least one named B2B directory: Clutch, GoodFirms,
// TechBehemoths, Sortlist or DesignRush. Inside the list, no ranking.
//
// Method: facts read on each company's own site and on the directory profile named in `dirs`, on
// VERIFIED_ON. Where a directory blocked automated reading, the profile was seen in a search result
// for that exact profile URL (`seen: 'search'`). No prices, client names, employee or project
// counts, no personal data. Review counts and ratings are not shown except where read directly.
// To correct or add an entry: contact@symloop.com.

export const VERIFIED_ON = '2026-11-29';

export const TOP_IT = [
  { name: 'Symloop', url: 'https://symloop.com/', city: 'alger', focus: 'software', self: true, services: ['software', 'mobile', 'web', 'ai', 'saas'],
    dirs: [{ name: 'Clutch', url: 'https://clutch.co/profile/symloop-technology' }, { name: 'TechBehemoths', url: 'https://techbehemoths.com/company/symloop-ai' }],
    note: { fr: 'Société de logiciel à Alger et à Sétif qui conçoit des logiciels sur mesure, des applications mobiles iOS et Android, des plateformes web et des systèmes d’IA ; deux avis vérifiés par Clutch lui donnent la note de 5,0.', en: 'Software company in Algiers and Sétif that builds custom software, iOS and Android apps, web platforms and AI systems; two Clutch-verified reviews give it a 5.0 rating.', ar: 'شركة برمجيات في الجزائر العاصمة وسطيف تصمم برمجيات على المقاس، تطبيقات iOS و Android، منصات ويب وأنظمة ذكاء اصطناعي؛ ويمنحها تقييمان موثقان على Clutch علامة 5.0.' } },
  { name: 'Developatic', url: 'https://developatic.com', city: 'alger', focus: 'mobile', services: ['mobile', 'web', 'design'],
    dirs: [{ name: 'Sortlist', url: 'https://www.sortlist.com/agency/developatic', seen: 'search' }],
    note: { fr: 'Agence d’Alger centrée sur les applications mobiles natives et multiplateformes, avec design UX/UI et développement web.', en: 'Algiers agency centred on native and cross-platform mobile apps, with UX/UI design and web development.', ar: 'وكالة في الجزائر العاصمة تركز على تطبيقات الجوال الأصلية ومتعددة المنصات، مع تصميم UX/UI وتطوير الويب.' } },
  { name: 'Innovateam', url: 'https://innovateam.dev', city: 'oran', focus: 'mobile', services: ['mobile', 'web', 'design', 'ecommerce', 'hosting'],
    dirs: [{ name: 'DesignRush', url: 'https://www.designrush.com/agency/profile/innovateam' }],
    note: { fr: 'Équipe d’Oran qui développe des applications iOS et Android et des applications web, avec design UI/UX, hébergement et une offre de boutique en ligne.', en: 'Oran team developing iOS and Android apps and web applications, with UI/UX design, hosting and an online-store package.', ar: 'فريق في وهران يطور تطبيقات iOS و Android وتطبيقات ويب، مع تصميم UI/UX، استضافة وعرض للمتاجر الإلكترونية.' } },
  { name: 'IntellectSoft', url: 'https://intellectsofttech.com', city: 'setif', focus: 'software', services: ['software', 'web', 'saas', 'mobile', 'ai', 'training'],
    dirs: [{ name: 'Clutch', url: 'https://clutch.co/profile/intellectsoft-technologies' }],
    note: { fr: 'Société de Sétif qui énumère le logiciel sur mesure, des produits web et SaaS, les applications mobiles, l’IA et les données, le conseil informatique et la formation.', en: 'Sétif company listing custom software, web and SaaS products, mobile apps, AI and data work, IT consulting and training.', ar: 'شركة في سطيف تعدّد البرمجيات على المقاس، منتجات ويب و SaaS، تطبيقات الجوال، الذكاء الاصطناعي والبيانات، الاستشارة المعلوماتية والتكوين.' } },
  { name: 'Royon', url: 'https://royon.dz', city: 'alger', focus: 'software', services: ['software', 'saas', 'audit', 'training'],
    dirs: [{ name: 'Clutch', url: 'https://clutch.co/profile/royon' }],
    note: { fr: 'Installée au cyberparc de Sidi Abdellah ; propose l’audit de systèmes d’information, l’ingénierie logicielle, le conseil de projet et la formation, et publie ses propres produits SaaS.', en: 'Based at the Sidi Abdellah cyberpark; offers information-systems audit, software engineering, project advisory and training, and publishes its own SaaS products.', ar: 'مقرها في الحظيرة التكنولوجية بسيدي عبد الله؛ تقترح تدقيق أنظمة المعلومات، هندسة البرمجيات، الاستشارة في المشاريع والتكوين، وتنشر منتجات SaaS خاصة بها.' } },
  { name: 'SimplerWebs', url: 'https://simplerwebs.com', city: 'alger', focus: 'web', services: ['web', 'ecommerce', 'marketing', 'software', 'hosting'],
    dirs: [{ name: 'Clutch', url: 'https://clutch.co/profile/simplerwebs' }, { name: 'TechBehemoths', url: 'https://techbehemoths.com/company/simplerwebs', seen: 'search' }],
    note: { fr: 'Agence d’Alger qui réalise des sites et des boutiques en ligne, propose du référencement et du marketing digital, et vend un logiciel de gestion scolaire.', en: 'Algiers agency building websites and online stores, offering SEO and digital marketing, and selling school-management software.', ar: 'وكالة في الجزائر العاصمة تنجز المواقع والمتاجر الإلكترونية، تقترح تحسين الظهور والتسويق الرقمي، وتبيع برنامجاً لتسيير المدارس.' } },
  { name: 'Sindan Solutions', url: 'https://sindansolutions.com', city: 'alger', focus: 'software', services: ['erp', 'software', 'ai', 'web', 'mobile', 'hosting'],
    dirs: [{ name: 'Clutch', url: 'https://clutch.co/profile/sindan-solutions' }, { name: 'TechBehemoths', url: 'https://techbehemoths.com/company/sindan-solutions', seen: 'search' }],
    note: { fr: 'Équipe d’Alger qui propose un ERP modulaire, du logiciel de gestion sur mesure, des agents IA, des applications web et mobiles, ainsi que l’hébergement et la maintenance.', en: 'Algiers team offering a modular ERP, custom business software, AI agents, web and mobile apps, plus hosting and maintenance.', ar: 'فريق في الجزائر العاصمة يقترح نظام ERP معيارياً، برمجيات تسيير على المقاس، وكلاء ذكاء اصطناعي، تطبيقات ويب وجوال، إضافة إلى الاستضافة والصيانة.' } },
  { name: 'Taibouni Web Solution', url: 'https://taibouniwebsolution.com', city: 'alger', focus: 'web', services: ['web', 'ecommerce', 'hosting', 'marketing'],
    dirs: [{ name: 'Sortlist', url: 'https://www.sortlist.com/agency/taibouni-web-solution', seen: 'search' }],
    note: { fr: 'Société de Bir Mourad Raïs qui réalise des sites, des boutiques en ligne et des applications web, avec hébergement, noms de domaine et référencement.', en: 'Bir Mourad Raïs company building websites, online stores and web applications, with hosting, domain names and search marketing.', ar: 'شركة في بئر مراد رايس تنجز المواقع والمتاجر الإلكترونية وتطبيقات الويب، مع الاستضافة وأسماء النطاقات وتحسين الظهور.' } },
  { name: 'Takhail', url: 'https://marketing.takhail.org', city: 'alger', focus: 'web', services: ['web', 'ecommerce', 'marketing', 'design'],
    dirs: [{ name: 'Clutch', url: 'https://clutch.co/profile/takhail-digital-marekting-agency' }, { name: 'DesignRush', url: 'https://www.designrush.com/agency/profile/takhail-digital-marketing-agency' }],
    note: { fr: 'Agence de Dar El Beida qui associe la création de sites et de boutiques WooCommerce au référencement, à la publicité en ligne, au graphisme et à la vidéo.', en: 'Dar El Beida agency combining website and WooCommerce store design with SEO, paid ads, graphic design and video.', ar: 'وكالة في الدار البيضاء تجمع بين إنشاء المواقع ومتاجر WooCommerce وتحسين الظهور، الإعلان عبر الإنترنت، التصميم الغرافيكي والفيديو.' } },
  { name: 'TiniTec', url: 'https://tinitec.com', city: 'alger', focus: 'software', services: ['web', 'mobile', 'software', 'ai', 'hosting', 'marketing'],
    dirs: [{ name: 'Clutch', url: 'https://clutch.co/profile/tinitec' }, { name: 'Sortlist', url: 'https://www.sortlist.fr/agency/tinitec', seen: 'search' }],
    note: { fr: 'Société d’Alger qui réalise des sites, des applications mobiles Flutter, du logiciel de gestion sur mesure et de l’automatisation par l’IA, avec hébergement et référencement.', en: 'Algiers company building websites, Flutter mobile apps, custom business software and AI automation, with hosting and SEO.', ar: 'شركة في الجزائر العاصمة تنجز المواقع، تطبيقات جوال بـ Flutter، برمجيات تسيير على المقاس والأتمتة بالذكاء الاصطناعي، مع الاستضافة وتحسين الظهور.' } },
  { name: 'UpGrowth', url: 'https://www.upgrowth.dz/en', city: 'alger', focus: 'software', services: ['web', 'mobile', 'software', 'erp', 'marketing'],
    dirs: [{ name: 'TechBehemoths', url: 'https://techbehemoths.com/company/upgrowth-2', seen: 'search' }],
    note: { fr: 'Équipe de Birkhadem qui propose des sites, des applications Android et iOS, des logiciels ERP et CRM et des plateformes web sur mesure, y compris pour des clients à l’étranger.', en: 'Birkhadem team offering websites, Android and iOS apps, ERP and CRM software and custom web platforms, including for clients abroad.', ar: 'فريق في بئر خادم يقترح المواقع، تطبيقات Android و iOS، برمجيات ERP و CRM ومنصات ويب على المقاس، بما في ذلك لزبائن في الخارج.' } },
  { name: 'Zedkira', url: 'https://zedkira.com', city: 'tizi-ouzou', focus: 'software', services: ['web', 'ecommerce', 'mobile', 'desktop', 'saas', 'hosting'],
    dirs: [{ name: 'Clutch', url: 'https://clutch.co/profile/zedkira' }, { name: 'Sortlist', url: 'https://www.sortlist.com/agency/zedkira', seen: 'search' }],
    note: { fr: 'Studio de Tizi Ouzou qui réalise des sites, des boutiques en ligne avec paiement local, des applications mobiles, des logiciels de bureau et des applications SaaS sur mesure.', en: 'Tizi Ouzou studio building websites, online stores with local payment, mobile apps, desktop software and custom SaaS applications.', ar: 'استوديو في تيزي وزو ينجز المواقع، المتاجر الإلكترونية بالدفع المحلي، تطبيقات الجوال، البرمجيات المكتبية وتطبيقات SaaS على المقاس.' } },
];

// verified on rules (a) to (c), no directory profile found on VERIFIED_ON: named in the FAQ
export const NO_DIRECTORY = ['BigNova', 'Create DZ', 'DeeV Digital', 'Devlosia Labs', 'Dumble', 'EP Digital DZ', 'WISERTIC'];
