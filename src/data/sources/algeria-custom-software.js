// Verified dataset: companies in Algeria that develop custom business software.
//
// Rule (published on the page): (a) own site loads and states a city in Algeria; (b) a page offers
// custom software development; (c) dated activity since 2025; (d) a page of the site describes a
// specific business-software project built for an organisation. Symloop is listed in addition and
// was not put through (d). Alphabetical, no ranking. Pages read directly on VERIFIED_ON.
// No prices, client names, project or employee counts, personal data. contact@symloop.com.
// dated: 'page' (dated project or post) | 'footer' (copyright year only)
export const VERIFIED_ON = '2026-12-02';

export const CUSTOM = [
  { name: 'Symloop', url: 'https://symloop.com/services/software-engineering/', city: 'alger', focus: 'builder', self: true, services: ['web', 'mobile', 'ai'], platforms: [], note: {
    fr: 'Société de logiciel à Alger et à Sétif qui développe des logiciels sur mesure, des applications iOS et Android, des plateformes web et des systèmes d’IA, et a livré plus de 100 projets ; périmètre écrit avant de commencer, code et comptes au nom du client, démonstration toutes les deux semaines.',
    en: 'Software company in Algiers and Sétif that builds custom software, iOS and Android apps, web platforms and AI systems, and has delivered more than 100 projects; written scope before starting, code and accounts in the client’s name, a demo every two weeks.',
    ar: 'شركة برمجيات في الجزائر العاصمة وسطيف تطور برمجيات على المقاس وتطبيقات iOS و Android ومنصات ويب وأنظمة ذكاء اصطناعي، وسلّمت أكثر من 100 مشروع؛ نطاق مكتوب قبل البدء، والشيفرة والحسابات باسم الزبون، وعرض كل أسبوعين.' } },
  { name: 'Algérie Devops', url: 'https://213devops.com/', city: 'oran', focus: 'builder', dated: 'footer', services: ['web', 'mobile', 'erp', 'integration'], platforms: ['Laravel', 'Vue.js', 'React Native', 'Python'], proof: 'https://213devops.com/realisations', note: {
    fr: 'Propose des plateformes métier, des ERP et des applications sur mesure ; ses réalisations décrivent un ERP pour un fabricant de vêtements professionnels et des applications de terrain reliées à un ERP, utilisables sans réseau.',
    en: 'Offers custom business platforms, ERPs and apps; its work page describes an ERP for a workwear manufacturer and field apps connected to an ERP that work offline.',
    ar: 'تقترح منصات مهنية وأنظمة ERP وتطبيقات على المقاس؛ وتصف صفحة أعمالها نظام ERP لصانع ألبسة مهنية وتطبيقات ميدانية مرتبطة بنظام ERP تعمل دون شبكة.' } },
  { name: 'IntellectSoft', url: 'https://intellectsofttech.com/services/custom-software', city: 'setif', focus: 'builder', dated: 'footer', services: ['web', 'integration', 'portal'], platforms: [], proof: 'https://intellectsofttech.com/portfolio/mk-scaffolding', note: {
    fr: 'Décrit des logiciels construits autour des processus du client ; une étude de cas présente une plateforme de commandes de matériel, de sous-traitants et de chantiers, avec portail et inventaire.',
    en: 'Describes software built around the client’s workflows; a case study presents a platform for equipment orders, subcontractors and construction sites, with a portal and inventory.',
    ar: 'تصف برمجيات تُبنى حول إجراءات الزبون؛ وتعرض دراسة حالة منصة لطلبات العتاد والمقاولين الفرعيين والورشات، مع بوابة وجرد.' } },
  { name: 'SADEEM Informatique', url: 'https://sadeeminfo.com/', city: 'alger', focus: 'builder', dated: 'page', services: ['web', 'mobile'], platforms: [], proof: 'https://sadeeminfo.com/portfolio/54/plateforme-dinscription-universitaire-ayssa-global', note: {
    fr: 'Propose la conception de logiciels sur mesure ; une page projet décrit une plateforme multilingue de constitution et de suivi de dossiers d’inscription universitaire.',
    en: 'Offers custom software design; a project page describes a multilingual platform for building and tracking university application files.',
    ar: 'تقترح تصميم برمجيات على المقاس؛ وتصف صفحة مشروع منصة متعددة اللغات لإعداد ملفات التسجيل الجامعي ومتابعتها.' } },
  { name: 'TiniTec', url: 'https://tinitec.com/services/custom-software-development', city: 'alger', focus: 'builder', dated: 'page', services: ['web', 'mobile', 'erp', 'ai'], platforms: [], proof: 'https://www.tinitec.com/projects/sup-order-supply-chain-container-management', note: {
    fr: 'Propose des logiciels sur mesure (CRM, ERP, MVP) ; une page projet datée de mars 2026 décrit un système de gestion des commandes et des conteneurs avec portail web d’analyse.',
    en: 'Offers custom software (CRM, ERP, MVP); a project page dated March 2026 describes an order and container management system with a web analysis portal.',
    ar: 'تقترح برمجيات على المقاس (CRM و ERP و MVP)؛ وتصف صفحة مشروع مؤرخة في مارس 2026 نظاماً لتسيير الطلبات والحاويات مع بوابة ويب للتحليل.' } },
  { name: 'xEng', url: 'https://www.xeng-algeria.com/services/custom-software-development/', city: 'oran', focus: 'builder', dated: 'footer', services: ['web', 'integration', 'automation', 'portal'], platforms: ['Next.js', 'Django', 'PostgreSQL'], proof: 'https://www.xeng-algeria.com/projects/b2b-commerce-platform/', note: {
    fr: 'Propose des applications web sur mesure, l’automatisation de processus et l’intégration de systèmes existants ; une page projet décrit une plateforme de commande B2B pour un distributeur de fournitures industrielles.',
    en: 'Offers custom web applications, process automation and legacy integration; a project page describes a B2B ordering platform for an industrial-supplies distributor.',
    ar: 'تقترح تطبيقات ويب على المقاس وأتمتة الإجراءات والربط بالأنظمة القائمة؛ وتصف صفحة مشروع منصة طلب بين المؤسسات لموزع لوازم صناعية.' } },
];
// read, no project clearly built for a client described / not readable on VERIFIED_ON
export const NO_PROJECT = ['BigNova', 'Devlosia Labs', 'Dumble', 'INFORMATIKAB', 'Royon', 'Sindan Solutions', 'UpGrowth', 'WISERTIC', 'Zedkira'];
export const UNREAD = ['Asas Digital', 'Create DZ'];
