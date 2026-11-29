// Verified dataset: companies in Algeria that build SaaS (for clients) or publish their own SaaS.
//
// Selection rule (published on the page): (a) the company's own site loads and states a city in
// Algeria; (b) a page of the site describes SaaS development for clients or presents its own SaaS
// (subscription, plans, online access); (c) activity since 2025; (d) a live SaaS can be opened
// publicly: the product's sign-up, login or plans page, or a delivered client SaaS in the portfolio
// with a working link. Symloop is added as the publisher of the list. Alphabetical, no ranking.
//
// Method: facts read on each company's own site and on the proof page, on VERIFIED_ON. No prices or
// plan amounts, no client names, no user, customer or employee counts, no personal data.
// To correct or add an entry: contact@symloop.com.
//
// focus: builder (builds SaaS for clients) | publisher (sells its own SaaS)
// services: subscription, multi_company, roles, api, mobile_app, arabic, online_payment

export const VERIFIED_ON = '2026-11-29';

export const SAAS = [
  { name: 'Symloop', url: 'https://symloop.com/services/software-engineering/', city: 'alger', focus: 'builder', self: true, services: ['subscription', 'multi_company', 'roles', 'api', 'mobile_app', 'arabic', 'online_payment'], proof: null,
    note: { fr: 'Société de logiciel à Alger et à Sétif depuis 2012, qui a livré plus de 100 projets, dont des plateformes SaaS : comptes par entreprise cliente, abonnements, back-office, application mobile ; chaque projet part d’un périmètre écrit, le code et les comptes sont au nom du client, et une démonstration a lieu toutes les deux semaines.', en: 'Software company in Algiers and Sétif since 2012 that has delivered more than 100 projects, SaaS platforms among them: accounts per customer company, subscriptions, back office, mobile app; every project starts from a written scope, code and accounts are in the client’s name, and a demo takes place every two weeks.', ar: 'شركة برمجيات في الجزائر العاصمة وسطيف منذ 2012 سلّمت أكثر من 100 مشروع، منها منصات SaaS: حسابات لكل مؤسسة زبونة، اشتراكات، واجهة إدارة، تطبيق جوال؛ كل مشروع ينطلق من نطاق مكتوب، والشيفرة والحسابات باسم الزبون، وعرض كل أسبوعين.' } },
  { name: 'Almawarid', url: 'https://almawarid.app', city: 'oran', focus: 'publisher', services: ['subscription', 'multi_company', 'api', 'mobile_app', 'arabic'], proof: { type: 'own_product', label: 'inscription et connexion', url: 'https://almawarid.app/accounts/signup/' },
    product: { fr: 'facturation, paie, RH, stock et CRM', en: 'invoicing, payroll, HR, stock and CRM', ar: 'الفوترة، الأجور، الموارد البشرية، المخزون و CRM' },
    note: { fr: 'Suite de gestion en ligne de Bir El Djir, en français et en arabe, avec gestion des agences, API et application Android ; le site indique un hébergement des données en Algérie.', en: 'Bir El Djir online management suite in French and Arabic, with branch support, an API and an Android app; the site states that data is hosted in Algeria.', ar: 'حزمة تسيير عبر الإنترنت في بئر الجير، بالفرنسية والعربية، مع تسيير الفروع وواجهة برمجة وتطبيق Android؛ ويذكر الموقع أن البيانات مستضافة في الجزائر.' } },
  { name: 'BigNova', url: 'https://bignova-company.com/fr/services/plateformes-saas', city: 'bejaia', focus: 'builder', services: ['subscription'], proof: { type: 'portfolio', label: 'UrDocto', url: 'https://urdocto.com' },
    product: { fr: 'SaaS sur mesure pour des clients', en: 'custom SaaS for clients', ar: 'SaaS على المقاس للزبائن' },
    note: { fr: 'Agence de Béjaïa dont la page services décrit des SaaS multi-clients avec facturation et administration ; son portfolio renvoie à une plateforme de gestion de cabinets médicaux en ligne.', en: 'Béjaïa agency whose services page describes multi-tenant SaaS with billing and administration; its portfolio links to a live practice-management platform for doctors.', ar: 'وكالة في بجاية تصف صفحة خدماتها منصات SaaS متعددة الزبائن مع الفوترة والإدارة؛ ويحيل ملف أعمالها إلى منصة منشورة لتسيير العيادات الطبية.' } },
  { name: 'Ecotrack', url: 'https://ecotrack.dz/fr', city: 'alger', focus: 'publisher', services: ['subscription', 'api', 'roles'], proof: { type: 'own_product', label: 'page des formules', url: 'https://ecotrack.dz/fr/pricing' },
    product: { fr: 'gestion des livraisons pour les sociétés de livraison', en: 'delivery management for courier companies', ar: 'تسيير التوصيل لشركات التوصيل' },
    note: { fr: 'Plateforme cloud de Baba Hassen pour les sociétés de livraison, qui relie expéditeurs, stations, livreurs et destinataires, avec intégration par API et formules d’un à douze mois.', en: 'Baba Hassen cloud platform for courier companies linking senders, stations, drivers and recipients, with API integration and one- to twelve-month plans.', ar: 'منصة سحابية في بابا حسن لشركات التوصيل تربط المرسلين والمحطات والموصّلين والمستلمين، مع الربط بواجهة برمجة وصيغ من شهر إلى اثني عشر شهراً.' } },
  { name: 'Ratib RH', url: 'https://www.ratib-rh.com', city: 'constantine', focus: 'publisher', services: ['subscription', 'roles', 'mobile_app', 'arabic'], proof: { type: 'own_product', label: 'application web', url: 'https://app.ratib-rh.com/' },
    product: { fr: 'paie et ressources humaines', en: 'payroll and HR', ar: 'الأجور والموارد البشرية' },
    note: { fr: 'Application web de paie et de RH pour les entreprises algériennes, vendue en formules annuelles, avec interface en français et en arabe et application Android.', en: 'Payroll and HR web application for Algerian companies, sold in annual plans, with a French and Arabic interface and an Android app.', ar: 'تطبيق ويب للأجور والموارد البشرية للمؤسسات الجزائرية، يُباع بصيغ سنوية، بواجهة فرنسية وعربية وتطبيق Android.' } },
  { name: 'Snipe SAAS', url: 'https://snipe-saas.store', city: 'alger', focus: 'publisher', services: ['subscription', 'arabic', 'online_payment'], proof: { type: 'own_product', label: 'connexion et formules mensuelles', url: 'https://snipe-saas.store/login' },
    product: { fr: 'chatbot WhatsApp, facturation, création de site et CRM', en: 'WhatsApp chatbot, invoicing, site builder and CRM', ar: 'روبوت محادثة WhatsApp، الفوترة، إنشاء المواقع و CRM' },
    note: { fr: 'SaaS de Réghaïa qui regroupe un chatbot WhatsApp qui parle darija, une facturation en dinars, un créateur de site et un CRM, en formules mensuelles.', en: 'Réghaïa SaaS bundling a Darija-speaking WhatsApp chatbot, invoicing in dinars, a site builder and a CRM, in monthly plans.', ar: 'SaaS في الرغاية يجمع روبوت محادثة WhatsApp يتكلم الدارجة، الفوترة بالدينار، منشئ مواقع و CRM، بصيغ شهرية.' } },
];

// checked on VERIFIED_ON; named in the FAQ with the reason
export const NO_CITY = ['Talenteo', 'RhinoTenders', 'Wysii'];
export const NO_LIVE = ['Royon', 'IntellectSoft', 'TiniTec', 'UpGrowth'];
