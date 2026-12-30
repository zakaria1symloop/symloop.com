// Verified dataset: companies with an office in Algeria that state they integrate SAP, Sage, Microsoft Dynamics
// or Oracle business software. Companies integrating only Odoo have their own page.
//
// Selection rule (published on the page): (a) the company's site opened without login on VERIFIED_ON; (b) it states
// an office in Algeria; (c) it names the product and what it does with it; (d) a 2025 or 2026 date, other than a
// copyright year, was read on its site, or in its sitemap (then said in the note).
// claim: the company says it is a partner of the publisher; no publisher directory could be read, so no level is
// printed. All seven state Algiers. No prices, clients, headcounts, personal names or ranking.
// Corrections: contact@symloop.com.

export const VERIFIED_ON = '2026-12-03';

export const INTEGRATORS = [
  { name: 'Symloop', url: 'https://symloop.com/services/software-engineering/', focus: 'builder', self: true, services: ['builds'],
    note: { fr: 'Société de logiciel à Alger et à Sétif qui construit des logiciels sur mesure, des plateformes web, des SaaS, des applications iOS et Android et des systèmes d’IA. Périmètre écrit avant de commencer, code et comptes au nom du client, une démonstration toutes les deux semaines, plus de 100 projets livrés.', en: 'Software company in Algiers and Sétif that builds custom software, web platforms, SaaS, iOS and Android apps and AI systems. Written scope before starting, code and accounts in the client’s name, a demo every two weeks, more than 100 projects delivered.', ar: 'شركة برمجيات في الجزائر العاصمة وسطيف تبني برمجيات على المقاس ومنصات ويب و SaaS وتطبيقات iOS و Android وأنظمة ذكاء اصطناعي. نطاق مكتوب قبل البدء، الشيفرة والحسابات باسم الزبون، عرض كل أسبوعين، وأكثر من 100 مشروع مسلَّم.' } },
  { name: 'Best IS Solutions (Bi2S)', url: 'https://bestissolutions.dz/services/integration-sap-s-4hana/', city: 'alger', focus: 'sap', services: ['sap', 'integrate', 'support', 'training', 'claim'],
    note: { fr: 'Nomme SAP S/4HANA : implémentation, migration et maintenance applicative.', en: 'Names SAP S/4HANA: implementation, migration and application maintenance.', ar: 'يذكر SAP S/4HANA: التنفيذ والترحيل والصيانة التطبيقية.' } },
  { name: 'BSC Algérie', url: 'https://www.bsc-algerie.com/produits_services.php', city: 'alger', focus: 'sage', services: ['sage', 'integrate', 'support', 'training', 'payroll', 'claim'],
    note: { fr: 'Nomme Sage 100, Sage FRP 1000 et Sage X3 ; la date la plus récente lue est d’octobre 2025.', en: 'Names Sage 100, Sage FRP 1000 and Sage X3; the latest date read is October 2025.', ar: 'يذكر Sage 100 و Sage FRP 1000 و Sage X3؛ وأحدث تاريخ قرأناه أكتوبر 2025.' } },
  { name: 'CMC (CM Consulting)', url: 'https://cmconsulting-dz.com/solution/sap-businessone/', city: 'alger', focus: 'sap', services: ['sap', 'integrate', 'support', 'training', 'custom', 'own', 'payroll', 'claim'],
    note: { fr: 'Nomme SAP Business One, S/4HANA, SuccessFactors, EWM et Analytics Cloud ; édite aussi des produits dont HCM One.', en: 'Names SAP Business One, S/4HANA, SuccessFactors, EWM and Analytics Cloud; also publishes products including HCM One.', ar: 'يذكر SAP Business One و S/4HANA و SuccessFactors و EWM و Analytics Cloud؛ وينشر أيضاً منتجات منها HCM One.' } },
  { name: 'Gnosis Technologie', url: 'https://gnosistechnologie.com/services/integration-erp', city: 'alger', focus: 'sap', services: ['sap', 'integrate', 'custom'],
    note: { fr: 'Cite SAP parmi les ERP intégrés, avec Odoo et Dolibarr, sans préciser l’édition ; indique n’être lié à aucun éditeur.', en: 'Names SAP among integrated ERPs, with Odoo and Dolibarr, without stating the edition; says it is tied to no publisher.', ar: 'يذكر SAP ضمن أنظمة ERP المدمجة، مع Odoo و Dolibarr، دون تحديد الإصدار؛ ويذكر أنه غير مرتبط بأي ناشر.' } },
  { name: 'HALKORB', url: 'https://halkorb.com/business-central-algerie.html', city: 'alger', focus: 'microsoft', services: ['microsoft', 'integrate', 'support', 'training', 'custom', 'payroll', 'claim'],
    note: { fr: 'Nomme Dynamics 365 Business Central (ex-Navision) ; formations par HaKademy.', en: 'Names Dynamics 365 Business Central (formerly Navision); training through HaKademy.', ar: 'يذكر Dynamics 365 Business Central (Navision سابقاً)؛ وتكوين عبر HaKademy.' } },
  { name: 'IB Solutions', url: 'https://www.ibsolutions-dz.com/solutions.html', city: 'alger', focus: 'microsoft', services: ['microsoft', 'oracle', 'integrate', 'support', 'training', 'custom', 'payroll', 'claim'],
    note: { fr: 'Nomme Dynamics 365 Finance & Operations, AX et Business Central, Oracle E-Business Suite et Fusion Cloud, et Odoo ; seule une date technique de 2026 a été lue.', en: 'Names Dynamics 365 Finance & Operations, AX and Business Central, Oracle E-Business Suite and Fusion Cloud, and Odoo; only a technical 2026 date was read.', ar: 'يذكر Dynamics 365 Finance & Operations و AX و Business Central و Oracle E-Business Suite و Fusion Cloud و Odoo؛ ولم يُقرأ إلا تاريخ تقني من 2026.' } },
  { name: 'IT Solutions', url: 'https://itsolutions.dz/applications/erp-sap-s4-hana/', city: 'alger', focus: 'sap', services: ['sap', 'oracle', 'integrate', 'support', 'training', 'custom', 'own', 'cloud', 'claim'],
    note: { fr: 'Nomme SAP S/4HANA et Analytics Cloud ; Oracle JD Edwards n’est lu que pour la formation. Édite INSIDJAM ERP et intègre aussi Odoo.', en: 'Names SAP S/4HANA and Analytics Cloud; Oracle JD Edwards is read for training only. Publishes INSIDJAM ERP and also integrates Odoo.', ar: 'يذكر SAP S/4HANA و Analytics Cloud؛ ولم يُقرأ Oracle JD Edwards إلا للتكوين. ينشر INSIDJAM ERP ويدمج Odoo أيضاً.' } },
];
