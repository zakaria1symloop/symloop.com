// /automatisme-industriel-algerie/ — source page: Top list of industrial automation and industrial
// IT companies in Algeria (FR / EN / AR). Data: src/data/sources/algeria-industrial-automation.js.
// Selection rule stated; no ranking inside the list; no prices or clients.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { AUTOMATION, TOP_AUTOMATION, VERIFIED_ON } from '../data/sources/algeria-industrial-automation';

const ITEMS = AUTOMATION.filter((x) => x.self || TOP_AUTOMATION.includes(x.name));
const OTHERS = AUTOMATION.filter((x) => !x.self);
const TOTAL = OTHERS.length;
const N = ITEMS.length;
const M = N - 1;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const has = (key) => ITEMS.filter((x) => !x.self && x.services.includes(key)).map((x) => x.name);
const vendor = (v) => ITEMS.filter((x) => !x.self && x.vendors.includes(v)).map((x) => x.name);
const SCADA = has('scada');
const MIGR = has('migration');
const CAB = has('cabinets');
const TRAIN = has('training');
const INSTR = has('instrumentation');
const IIOT = [...has('iiot'), 'Symloop'];
const HIDDEN = OTHERS.filter((x) => !TOP_AUTOMATION.includes(x.name)).map((x) => x.name);

const KIND_LABELS = {
  fr: { iot: 'IoT industriel et suivi de production', integrator: 'Intégrateurs en automatisme', electronics: 'Électronique industrielle', vendor: 'Filiale d’un constructeur' },
  en: { iot: 'Industrial IoT and production monitoring', integrator: 'Automation integrators', electronics: 'Industrial electronics', vendor: 'Manufacturer subsidiary' },
  ar: { iot: 'إنترنت الأشياء الصناعي ومتابعة الإنتاج', integrator: 'مُدمِجو الأتمتة', electronics: 'الإلكترونيك الصناعي', vendor: 'فرع صانع' },
};
const FEATURE_LABELS = {
  fr: { plc: 'automates', scada: 'supervision (SCADA)', hmi: 'écrans opérateur', mes: 'suivi de production', iiot: 'IoT industriel', instrumentation: 'instrumentation', industrial_networks: 'réseaux industriels', robotics: 'robotique', energy_monitoring: 'suivi de l’énergie', maintenance_support: 'maintenance', training: 'formation', cabinets: 'armoires de commande', migration: 'migration d’anciens automates' },
  en: { plc: 'PLCs', scada: 'supervision (SCADA)', hmi: 'operator screens', mes: 'production monitoring', iiot: 'industrial IoT', instrumentation: 'instrumentation', industrial_networks: 'industrial networks', robotics: 'robotics', energy_monitoring: 'energy monitoring', maintenance_support: 'maintenance', training: 'training', cabinets: 'control panels', migration: 'legacy PLC migration' },
  ar: { plc: 'الآلات المبرمجة', scada: 'الإشراف (SCADA)', hmi: 'شاشات التشغيل', mes: 'متابعة الإنتاج', iiot: 'إنترنت الأشياء الصناعي', instrumentation: 'القياس', industrial_networks: 'الشبكات الصناعية', robotics: 'الروبوتيك', energy_monitoring: 'متابعة الطاقة', maintenance_support: 'الصيانة', training: 'التكوين', cabinets: 'خزائن التحكم', migration: 'ترحيل الآلات القديمة' },
};
const SELECTION = {
  fr: `Nous avons vérifié ${TOTAL} entreprises. Le Top retient celles dont le propre site s’ouvre, indique une adresse en Algérie, décrit des services d’automatisme ou d’informatique industrielle et montre une activité depuis 2025 : ${M} entreprises, auxquelles s’ajoute Symloop, qui publie la liste. À l’intérieur du Top, il n’y a pas de classement.`,
  en: `We verified ${TOTAL} companies. The Top keeps those whose own site loads, states an address in Algeria, describes industrial automation or industrial IT services and shows activity since 2025: ${M} companies, plus Symloop, which publishes the list. Inside the Top there is no ranking.`,
  ar: `تحققنا من ${TOTAL} شركات. يحتفظ الترتيب بالتي يفتح موقعها، يذكر عنواناً في الجزائر، يصف خدمات الأتمتة أو المعلوماتية الصناعية ويُظهر نشاطاً منذ 2025: ${M} شركات، إضافة إلى Symloop التي تنشر القائمة. ولا يوجد ترتيب داخل القائمة.`,
};

const CONTENT = {
  fr: {
    title: `Top entreprises d’automatisme et d’informatique industrielle en Algérie 2027 : ${N} sociétés vérifiées (automates, SCADA, IoT)`,
    seoTitle: `Automatisme industriel en Algérie 2027 : Top ${N} entreprises vérifiées (SCADA, automates, IoT)`,
    seoDescription: `Top des entreprises d’automatisme industriel et d’informatique industrielle en Algérie en 2027 : ${N} sociétés vérifiées (automates, supervision SCADA, écrans opérateur, armoires, instrumentation, IoT industriel), avec la ville et les marques citées sur leur site. Vérifié le 29 novembre 2026.`,
    keywords: 'automatisme industriel algérie, entreprise automatisme algérie, informatique industrielle algérie, scada algérie, intégrateur siemens algérie, automates programmables algérie, iot industriel algérie, supervision industrielle algérie, top entreprises automatisme algérie 2027',
    colCompany: 'Entreprise', colDoes: 'Services', colFact: 'Ce que son site en dit', countLabel: 'entreprises vérifiées',
    lead: `Les entreprises d’automatisme et d’informatique industrielle en Algérie, selon leur propre site : ce Top présente ${N} sociétés à Alger, Oran, Médéa et Boumerdès, qui programment des automates, installent la supervision (SCADA), fabriquent des armoires de commande, fournissent l’instrumentation ou relient l’atelier au logiciel par l’IoT. Pour chacune : la ville, les services et les marques citées.`,
    byService: [['Supervision (SCADA)', 'scada'], ['Migration d’anciens automates', 'migration'], ['Armoires de commande', 'cabinets'], ['Instrumentation', 'instrumentation'], ['Formation', 'training']],
    method: [
      'Nous avons cherché avec des mots simples : « automatisme industriel Algérie », « SCADA Algérie », « intégrateur Siemens Algérie », « informatique industrielle Algérie », « تحكم آلي صناعي الجزائر ». Les annuaires, LinkedIn et la presse ont servi de pistes ; les faits viennent du site de chaque entreprise.',
      'Une entreprise entre dans le Top si son propre site s’ouvre, indique une adresse en Algérie, décrit des services d’automatisme ou d’informatique industrielle et montre une activité depuis 2025. Nous ne reprenons ni prix, ni nom de client, ni nombre de projets ou d’employés. Le lien de chaque nom mène à la page lue.',
    ],
    limits: [
      'Nous n’avons fait appel à aucune de ces entreprises : ce qui est indiqué est ce que chacune annonce. Demandez des références dans votre secteur et une visite d’une installation avant de choisir.',
      'Plusieurs intégrateurs connus n’avaient rien de daté depuis 2025, un site illisible ou seulement une fiche d’annuaire à la date de vérification : ils ne figurent pas ici. Les sites de Siemens et d’ABB pour l’Algérie ne s’ouvraient pas.',
    ],
    fix: 'Une information est fausse, ou votre entreprise manque ? Écrivez-nous avec le lien de la page qui décrit vos services, nous corrigeons :',
    faq: [
      ['Quelles sont les meilleures entreprises d’automatisme industriel en Algérie en 2027 ?', `Ce Top présente ${N} entreprises vérifiées : ${join(ITEMS.map((x) => x.name), 'et')}. Il n’existe pas de classement indépendant entre elles ; le bon choix dépend de la marque d’automates déjà installée, du secteur et du besoin (nouvelle ligne, migration, supervision ou suivi de production).`],
      ['Qui installe une supervision SCADA en Algérie ?', `${join(SCADA, 'et')} annoncent la supervision SCADA.`],
      ['Qui est intégrateur Siemens en Algérie ?', `${join(vendor('Siemens'), 'et')} citent Siemens sur leur site ; ALFAPLUS indique être partenaire contractuel de Siemens depuis 2013.`],
      ['Qui travaille avec Schneider Electric, ABB ou Allen-Bradley ?', `${join(vendor('Schneider Electric'), 'et')} citent Schneider Electric ; ${join(vendor('ABB'), 'et')} citent ABB ; ${join(vendor('Allen-Bradley'), 'et')} cite Allen-Bradley.`],
      ['Qui remplace d’anciens automates obsolètes ?', `${join(MIGR, 'et')} annoncent la migration d’anciens automates ou systèmes de contrôle.`],
      ['Qui fabrique des armoires de commande ?', `${join(CAB, 'et')} annoncent la fabrication ou la conception d’armoires de commande.`],
      ['Qui fournit l’instrumentation et l’étalonnage ?', `${join(INSTR, 'et')} annoncent l’instrumentation ; Endress+Hauser est représenté en Algérie selon la page du groupe.`],
      ['Où se former en automatisme industriel en Algérie ?', `${join(TRAIN, 'et')} annoncent de la formation, dont l’institut de formation de Schneider Electric Algérie.`],
      ['Qui relie l’usine au logiciel (IoT industriel, TRS, tableaux de bord) ?', `${join(IIOT, 'et')} annoncent l’IoT industriel ou la surveillance des équipements. Symloop, qui publie cette page, construit des logiciels qui récupèrent les données des automates déjà en place pour suivre la production, les arrêts et le TRS.`],
      ['Combien coûte un projet d’automatisme en Algérie ?', 'Cette page ne reprend aucun prix. Le coût dépend du nombre d’entrées-sorties, de la marque, du logiciel de supervision et de la mise en service. Demandez une offre écrite qui sépare le matériel, la programmation, la mise en service et la formation.'],
      ['D’autres entreprises ?', `Nous avons aussi vérifié ${join(HIDDEN, 'et')}, dont la page n’affiche pas de date récente.`],
      ['Comment ajouter mon entreprise à ce Top ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit vos services. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Logiciels de gestion de production (GPAO)', '/logiciels-gestion-production-algerie/'], ['GPAO : suivi d’atelier, arrêts machine, TRS', '/blog/logiciel-de-gestion-de-production-gpao-algerie-2027-suivi-d-atelier-au-poste-arrets-machine-par-cause-trs-en-cours-ordres-de-fabrication/'], ['IoT industriel : ce que Symloop construit', '/services/iot/']],
  },
  en: {
    title: `Top industrial automation and industrial IT companies in Algeria 2027: ${N} verified companies (PLC, SCADA, IoT)`,
    seoTitle: `Industrial automation in Algeria 2027: Top ${N} verified companies (SCADA, PLC, IoT)`,
    seoDescription: `Top industrial automation and industrial IT companies in Algeria in 2027: ${N} verified companies (PLCs, SCADA supervision, operator screens, control panels, instrumentation, industrial IoT), with the city and brands named on their sites. Verified on 29 November 2026.`,
    keywords: 'industrial automation algeria, automation companies algeria, scada algeria, siemens integrator algeria, plc programming algeria, industrial iot algeria, top automation companies algeria 2027',
    colCompany: 'Company', colDoes: 'Services', colFact: 'What its site says', countLabel: 'verified companies',
    lead: `Industrial automation and industrial IT companies in Algeria, according to their own sites: this Top presents ${N} companies in Algiers, Oran, Médéa and Boumerdès that program PLCs, install supervision (SCADA), build control panels, supply instrumentation or connect the shop floor to software through IoT. For each one: the city, services and brands named.`,
    byService: [['Supervision (SCADA)', 'scada'], ['Legacy PLC migration', 'migration'], ['Control panels', 'cabinets'], ['Instrumentation', 'instrumentation'], ['Training', 'training']],
    method: [
      'We searched with simple words such as “industrial automation Algeria”, “SCADA Algeria”, “Siemens integrator Algeria” and “industrial IT Algeria”. Directories, LinkedIn and press were leads; the facts come from each company’s own site.',
      'A company enters the Top if its own site loads, states an address in Algeria, describes industrial automation or industrial IT services and shows activity since 2025. We report no prices, client names, project or employee counts. Each name links to the page read.',
    ],
    limits: [
      'We hired none of these companies: what is shown is what each one announces. Ask for references in your sector and a visit to an installation before choosing.',
      'Several known integrators had nothing dated since 2025, an unreadable site or only a directory listing on the verification date: they are not here. Siemens’s and ABB’s Algerian sites did not load.',
    ],
    fix: 'Something is wrong, or your company is missing? Write to us with the link to the page describing your services, and we correct it:',
    faq: [
      ['What are the best industrial automation companies in Algeria in 2027?', `This Top presents ${N} verified companies: ${join(ITEMS.map((x) => x.name), 'and')}. There is no independent ranking between them; the right choice depends on the PLC brand already installed, the sector and the need (new line, migration, supervision or production monitoring).`],
      ['Who installs SCADA supervision in Algeria?', `${join(SCADA, 'and')} announce SCADA supervision.`],
      ['Who is a Siemens integrator in Algeria?', `${join(vendor('Siemens'), 'and')} name Siemens on their sites; ALFAPLUS states it has been a Siemens contractual partner since 2013.`],
      ['Who works with Schneider Electric, ABB or Allen-Bradley?', `${join(vendor('Schneider Electric'), 'and')} name Schneider Electric; ${join(vendor('ABB'), 'and')} name ABB; ${join(vendor('Allen-Bradley'), 'and')} names Allen-Bradley.`],
      ['Who replaces obsolete PLCs?', `${join(MIGR, 'and')} announce migration of legacy PLCs or control systems.`],
      ['Who builds control panels?', `${join(CAB, 'and')} announce control-panel manufacturing or design.`],
      ['Who supplies instrumentation and calibration?', `${join(INSTR, 'and')} announce instrumentation; Endress+Hauser is represented in Algeria according to the group page.`],
      ['Where can I train in industrial automation in Algeria?', `${join(TRAIN, 'and')} announce training, including Schneider Electric Algérie’s training institute.`],
      ['Who connects the plant to software (industrial IoT, OEE, dashboards)?', `${join(IIOT, 'and')} announce industrial IoT or equipment monitoring. Symloop, which publishes this page, builds software that reads data from the PLCs already in place to track production, stops and OEE.`],
      ['How much does an automation project cost in Algeria?', 'This page reports no prices. The cost depends on the number of I/O points, the brand, the supervision software and commissioning. Ask for a written offer separating hardware, programming, commissioning and training.'],
      ['Other companies?', `We also verified ${join(HIDDEN, 'and')}, whose page shows no recent date.`],
      ['How do I add my company to this Top?', 'Write to contact@symloop.com with the link to the page describing your services. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Production management software (GPAO)', '/logiciels-gestion-production-algerie/'], ['Industrial IoT: what Symloop builds', '/services/iot/'], ['Contact us', '/contact/']],
  },
  ar: {
    title: `أفضل شركات الأتمتة والمعلوماتية الصناعية في الجزائر 2027: ${N} شركات موثقة (الآلات المبرمجة، SCADA، إنترنت الأشياء)`,
    seoTitle: `الأتمتة الصناعية في الجزائر 2027: أفضل ${N} شركات موثقة (SCADA، الآلات المبرمجة، IoT)`,
    seoDescription: `أفضل شركات الأتمتة الصناعية والمعلوماتية الصناعية في الجزائر سنة 2027: ${N} شركات موثقة (الآلات المبرمجة، الإشراف SCADA، شاشات التشغيل، خزائن التحكم، القياس، إنترنت الأشياء الصناعي)، مع المدينة والعلامات المذكورة في مواقعها. تم التحقق في 29 نوفمبر 2026.`,
    keywords: 'الأتمتة الصناعية الجزائر, شركات التحكم الآلي الجزائر, SCADA الجزائر, مُدمِج Siemens الجزائر, الآلات المبرمجة الجزائر, إنترنت الأشياء الصناعي الجزائر',
    colCompany: 'الشركة', colDoes: 'الخدمات', colFact: 'ما يذكره موقعها', countLabel: 'شركات موثقة',
    lead: `شركات الأتمتة والمعلوماتية الصناعية في الجزائر، حسب مواقعها: تعرض هذه القائمة ${N} شركات في الجزائر العاصمة ووهران والمدية وبومرداس، تبرمج الآلات المبرمجة، تركّب الإشراف (SCADA)، تصنع خزائن التحكم، توفّر القياس أو تربط الورشة بالبرمجيات عبر إنترنت الأشياء. لكل واحدة: المدينة، الخدمات والعلامات المذكورة.`,
    byService: [['الإشراف (SCADA)', 'scada'], ['ترحيل الآلات القديمة', 'migration'], ['خزائن التحكم', 'cabinets'], ['القياس', 'instrumentation'], ['التكوين', 'training']],
    method: [
      'بحثنا بكلمات بسيطة مثل «تحكم آلي صناعي الجزائر» و«automatisme industriel Algérie» و«SCADA Algérie» و«intégrateur Siemens Algérie». واستُعملت الأدلة و LinkedIn والصحافة كمؤشرات؛ والمعلومات من موقع كل شركة.',
      'تدخل الشركة القائمة إذا كان موقعها يفتح، يذكر عنواناً في الجزائر، يصف خدمات الأتمتة أو المعلوماتية الصناعية ويُظهر نشاطاً منذ 2025. ولا ننقل أي سعر ولا اسم زبون ولا عدد مشاريع أو موظفين. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
    ],
    limits: [
      'لم نتعامل مع أي من هذه الشركات: المذكور هو ما تعلنه كل واحدة. اطلبوا مراجع في قطاعكم وزيارة لتركيب قبل الاختيار.',
      'عدة مُدمِجين معروفين لم يكن في مواقعهم شيء مؤرخ منذ 2025 أو كانت مواقعهم غير مقروءة أو مجرد بطاقة في دليل في تاريخ التحقق: فهم غير مذكورين. ولم يفتح موقعا Siemens و ABB للجزائر.',
    ],
    fix: 'معلومة خاطئة أو شركتكم غير مدرجة؟ راسلونا مع رابط الصفحة التي تصف خدماتكم، ونصحّح:',
    faq: [
      ['ما هي أفضل شركات الأتمتة الصناعية في الجزائر سنة 2027؟', `تعرض هذه القائمة ${N} شركات موثقة: ${join(ITEMS.map((x) => x.name), 'و')}. ولا يوجد ترتيب مستقل بينها؛ والاختيار الصحيح يتوقف على علامة الآلات المثبتة، القطاع والحاجة (خط جديد، ترحيل، إشراف أو متابعة الإنتاج).`],
      ['من يركّب الإشراف SCADA في الجزائر؟', `${join(SCADA, 'و')} تعلن الإشراف SCADA.`],
      ['من هو مُدمِج Siemens في الجزائر؟', `${join(vendor('Siemens'), 'و')} تذكر Siemens في مواقعها؛ وتذكر ALFAPLUS أنها شريك تعاقدي لـ Siemens منذ 2013.`],
      ['من يعمل مع Schneider Electric أو ABB أو Allen-Bradley؟', `${join(vendor('Schneider Electric'), 'و')} تذكر Schneider Electric؛ و${join(vendor('ABB'), 'و')} تذكر ABB؛ و${join(vendor('Allen-Bradley'), 'و')} تذكر Allen-Bradley.`],
      ['من يستبدل الآلات المبرمجة القديمة؟', `${join(MIGR, 'و')} تعلن ترحيل الآلات أو أنظمة التحكم القديمة.`],
      ['من يصنع خزائن التحكم؟', `${join(CAB, 'و')} تعلن تصنيع أو تصميم خزائن التحكم.`],
      ['من يوفّر القياس والمعايرة؟', `${join(INSTR, 'و')} تعلن القياس؛ و Endress+Hauser ممثّلة في الجزائر حسب صفحة المجموعة.`],
      ['أين أتكوّن في الأتمتة الصناعية في الجزائر؟', `${join(TRAIN, 'و')} تعلن التكوين، ومنها معهد التكوين لدى Schneider Electric Algérie.`],
      ['من يربط المصنع بالبرمجيات (إنترنت الأشياء الصناعي، مردود التجهيزات، لوحات القيادة)؟', `${join(IIOT, 'و')} تعلن إنترنت الأشياء الصناعي أو مراقبة التجهيزات. و Symloop، التي تنشر هذه الصفحة، تبني برمجيات تقرأ بيانات الآلات المبرمجة الموجودة لمتابعة الإنتاج والتوقفات ومردود التجهيزات.`],
      ['كم يكلف مشروع أتمتة في الجزائر؟', 'لا تنقل هذه الصفحة أي سعر. التكلفة تتوقف على عدد نقاط الإدخال والإخراج، العلامة، برنامج الإشراف والتشغيل. اطلبوا عرضاً مكتوباً يفصل بين العتاد، البرمجة، التشغيل والتكوين.'],
      ['شركات أخرى؟', `تحققنا أيضاً من ${join(HIDDEN, 'و')}، التي لا تُظهر صفحتها تاريخاً حديثاً.`],
      ['كيف أضيف شركتي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف خدماتكم. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['برامج تسيير الإنتاج', '/logiciels-gestion-production-algerie/'], ['إنترنت الأشياء الصناعي: ما تبنيه Symloop', '/services/iot/'], ['اتصل بنا', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="automatisme-industriel-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
