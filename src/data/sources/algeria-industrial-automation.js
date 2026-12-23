// Verified dataset: industrial automation and industrial IT companies in Algeria (PLC, SCADA,
// HMI, instrumentation, industrial IoT, control panels).
//
// Method: each fact below was read on the company's own website on the date in VERIFIED_ON; `url`
// is the page read. Directories, LinkedIn and news were leads only. What a site does not state is
// left out. Prices, client names and numbers of projects, employees or clients are never reported.
// Selection rule for the "Top" list: own site loads, states an office in Algeria, describes
// industrial automation or industrial IT services, and shows activity since 2025; inside the list,
// no ranking. To correct or add an entry: contact@symloop.com.
//
// focus:    iot (industrial IoT and monitoring) | integrator (automation and control integrator) |
//           electronics (industrial electronics design) | vendor (brand subsidiary or representative)
// city:     as the site states it (shown as written)
// services: plc, scada, hmi, mes, iiot, instrumentation, industrial_networks, robotics,
//           energy_monitoring, maintenance_support, training, cabinets, migration (legacy PLC/DCS)
// vendors:  automation brands the site names
// Entries without a `note` are verified but not shown on the page (named in the FAQ).

export const VERIFIED_ON = '2026-11-29';

export const AUTOMATION = [
  { name: 'Symloop', url: 'https://symloop.com/services/iot/', city: 'Alger, Sétif', focus: 'iot', self: true, vendors: [], services: ['iiot', 'mes', 'energy_monitoring'],
    note: { fr: 'Société de logiciel à Alger et à Sétif dont la page IoT décrit des capteurs pour l’atelier, la surveillance de l’état des machines, des tableaux de bord de TRS, la connexion aux automates et à la supervision déjà en place, et du matériel embarqué sur mesure.', en: 'Software company in Algiers and Sétif whose IoT page describes shop-floor sensors, machine health monitoring, OEE dashboards, connection to existing PLCs and SCADA, and custom embedded hardware.', ar: 'شركة برمجيات في الجزائر العاصمة وسطيف تصف صفحتها لإنترنت الأشياء مجسات للورشة، مراقبة حالة الآلات، لوحات قيادة لمردود التجهيزات، الربط بالآلات المبرمجة وأنظمة الإشراف الموجودة، وعتاداً مدمجاً على المقاس.' } },
  { name: 'ALFAPLUS', url: 'https://alfaplus.dz/', city: 'Bir El Djir (Oran)', focus: 'integrator', vendors: ['Siemens'], services: ['plc', 'scada', 'hmi', 'instrumentation', 'cabinets', 'maintenance_support', 'training', 'migration'],
    note: { fr: 'Indique être partenaire contractuel de Siemens depuis 2013 et énumère la programmation d’automates et de supervision, la migration d’anciens automates et systèmes de contrôle, l’instrumentation et l’étalonnage d’analyseurs de gaz.', en: 'States it has been a Siemens contractual partner since 2013 and lists PLC and SCADA programming, migration of legacy PLC and control systems, instrumentation and gas analyser calibration.', ar: 'تذكر أنها شريك تعاقدي لـ Siemens منذ 2013 وتعدّد برمجة الآلات المبرمجة والإشراف، ترحيل الآلات وأنظمة التحكم القديمة، القياس ومعايرة محللات الغاز.' } },
  { name: 'BNBE Technologies', url: 'https://bnbetechnologies.com/industries/food-industry-automation', city: 'Tidjelabine (Boumerdès)', focus: 'electronics', vendors: [], services: ['plc', 'scada', 'hmi', 'cabinets', 'iiot', 'training'],
    note: { fr: 'Société de conception et de fabrication électronique qui propose des cartes d’automate sur mesure, des modules d’entrées-sorties, des armoires de commande et l’intégration de supervision pour les lignes de production alimentaire.', en: 'Electronics design and manufacturing company offering custom PLC boards, I/O modules, control panels and SCADA/HMI integration for food production lines.', ar: 'شركة تصميم وتصنيع إلكتروني تقترح بطاقات آلات مبرمجة على المقاس، وحدات إدخال وإخراج، خزائن تحكم وإدماج الإشراف لخطوط الإنتاج الغذائي.' } },
  { name: 'MTE Industrial Electronics', url: 'https://mte.sarl/en', city: 'Médéa', focus: 'integrator', vendors: ['Siemens', 'Schneider Electric', 'Omron', 'ABB', 'Mitsubishi'], services: ['plc', 'hmi', 'scada', 'cabinets', 'maintenance_support', 'migration'],
    note: { fr: 'Énumère la programmation d’automates et d’écrans opérateur, la supervision d’usines et de stations de pompage, la migration d’automates obsolètes, le dépannage d’armoires et la réparation de variateurs, en atelier et sur site.', en: 'Lists PLC and HMI programming, supervision of plants and pumping stations, migration of obsolete PLCs, control-panel troubleshooting and drive repair, in the workshop and on site.', ar: 'تعدّد برمجة الآلات المبرمجة وشاشات التشغيل، الإشراف على المصانع ومحطات الضخ، ترحيل الآلات القديمة، إصلاح الخزائن والمغيّرات، في الورشة وفي الموقع.' } },
  { name: 'Schneider Electric Algérie', url: 'https://www.se.com/dz/fr/work/products/industrial-automation-control/', city: 'Dely Ibrahim (Alger)', focus: 'vendor', vendors: ['Schneider Electric', 'AVEVA'], services: ['plc', 'scada', 'hmi', 'instrumentation', 'industrial_networks', 'training'],
    note: { fr: 'Le site algérien présente les gammes d’automates, d’écrans opérateur, de supervision, de contrôle-commande et de sécurité ; son institut de formation propose des cours de programmation et de maintenance d’automates.', en: 'The Algerian site presents PLC, HMI, SCADA, distributed control and safety ranges; its training institute offers PLC programming and maintenance courses.', ar: 'يعرض الموقع الجزائري تشكيلات الآلات المبرمجة، شاشات التشغيل، الإشراف، التحكم الموزع والسلامة؛ ويقترح معهده للتكوين دروساً في برمجة الآلات وصيانتها.' } },
  { name: 'Setelec', url: 'http://www.set-elec.com/our-services', city: 'Alger', focus: 'integrator', vendors: ['Siemens', 'ABB', 'GE', 'Schneider Electric'], services: ['scada', 'plc', 'industrial_networks', 'cabinets', 'training'],
    note: { fr: 'Société d’ingénierie qui décrit l’automatisation de postes électriques, les automates et la supervision, la configuration de RTU, la fabrication d’armoires de commande, les réseaux de télécommunication industriels et un centre de formation.', en: 'Engineering firm describing substation automation, PLCs and SCADA, RTU configuration, control-panel manufacturing, industrial telecom networks and a training centre.', ar: 'شركة هندسة تصف أتمتة المحطات الكهربائية، الآلات المبرمجة والإشراف، ضبط وحدات RTU، تصنيع خزائن التحكم، شبكات الاتصال الصناعية ومركز تكوين.' } },
  { name: 'xEng Algeria', url: 'https://www.xeng-algeria.com/services/industrial-automation-and-process-optimization/', city: 'Es Senia (Oran)', focus: 'integrator', vendors: ['Siemens', 'Allen-Bradley'], services: ['plc', 'hmi', 'scada', 'instrumentation', 'cabinets', 'training', 'maintenance_support', 'iiot', 'robotics', 'energy_monitoring'],
    note: { fr: 'Société d’ingénierie qui énumère la programmation d’automates, la conception d’écrans et de supervision, la spécification d’armoires, la surveillance des équipements et le suivi de l’énergie, à côté de travaux d’électronique et de logiciel.', en: 'Engineering firm listing PLC programming, HMI and SCADA design, control-panel specification, equipment monitoring and energy tracking, alongside electronics and software work.', ar: 'شركة هندسة تعدّد برمجة الآلات المبرمجة، تصميم الشاشات والإشراف، تحديد مواصفات الخزائن، مراقبة التجهيزات ومتابعة الطاقة، إلى جانب أعمال الإلكترونيك والبرمجيات.' } },
  // verified, not shown on the page (named in the FAQ)
  { name: 'Endress+Hauser Algérie (SMART PROCESS)', url: 'https://www.endress.com/en/endress-hauser-group/endresshauser-at-a-glance/worldwide-network/endress-hauser-algeria', city: 'Vieux Kouba (Alger)', focus: 'vendor', vendors: ['Endress+Hauser'], services: ['instrumentation', 'maintenance_support'] },
];

export const TOP_AUTOMATION = ['ALFAPLUS', 'BNBE Technologies', 'MTE Industrial Electronics', 'Schneider Electric Algérie', 'Setelec', 'xEng Algeria'];
