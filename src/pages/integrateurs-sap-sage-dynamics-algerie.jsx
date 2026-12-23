// /integrateurs-sap-sage-dynamics-algerie/ — source page: companies in Algeria that integrate SAP, Sage, Microsoft
// Dynamics or Oracle business software. Symloop listed in addition (custom software company).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { INTEGRATORS, VERIFIED_ON } from '../data/sources/algeria-erp-integrators';

const CHECKED = INTEGRATORS.filter((x) => !x.self);
const M = CHECKED.length;
const has = (k) => CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const CHOISIR = '/blog/integrateur-erp-algerie-2027-choisir-son-prestataire-odoo-ou-sur-mesure-reprise-des-donnees-bascule/';
const CAHIER = '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/';
const API = '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/';

const KIND = {
  fr: { builder: 'Logiciel sur mesure', sap: 'SAP', sage: 'Sage', microsoft: 'Microsoft Dynamics' },
  en: { builder: 'Custom software', sap: 'SAP', sage: 'Sage', microsoft: 'Microsoft Dynamics' },
  ar: { builder: 'برمجيات على المقاس', sap: 'SAP', sage: 'Sage', microsoft: 'Microsoft Dynamics' },
};
const DOES = {
  fr: { builds: 'construit des logiciels, plateformes et applications', sap: 'SAP', sage: 'Sage', microsoft: 'Microsoft Dynamics', oracle: 'Oracle', integrate: 'intégration', support: 'support ou maintenance', training: 'formation', custom: 'développements spécifiques', own: 'produit propre', cloud: 'cloud exploité', payroll: 'module paie ou RH nommé', claim: 'se dit partenaire de l’éditeur' },
  en: { builds: 'builds software, platforms and apps', sap: 'SAP', sage: 'Sage', microsoft: 'Microsoft Dynamics', oracle: 'Oracle', integrate: 'integration', support: 'support or maintenance', training: 'training', custom: 'custom developments', own: 'own product', cloud: 'operated cloud', payroll: 'payroll or HR module named', claim: 'says it is a publisher partner' },
  ar: { builds: 'تبني برمجيات ومنصات وتطبيقات', sap: 'SAP', sage: 'Sage', microsoft: 'Microsoft Dynamics', oracle: 'Oracle', integrate: 'الدمج', support: 'الدعم أو الصيانة', training: 'التكوين', custom: 'تطويرات خاصة', own: 'منتج خاص', cloud: 'سحابة مشغَّلة', payroll: 'وحدة أجور أو موارد بشرية مذكورة', claim: 'يقول إنه شريك الناشر' },
};
const BY = (L) => ['sap', 'sage', 'microsoft', 'oracle', 'support', 'training', 'custom', 'own', 'payroll', 'claim'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} sociétés qui remplissent quatre conditions à la date de vérification : le site s’ouvre sans compte ; il indique un bureau en Algérie ; il nomme le logiciel de SAP, Sage, Microsoft ou Oracle et ce que la société en fait ; une date de 2025 ou 2026, autre qu’une année de copyright, est lue sur le site, ou à défaut dans son plan de site, et nous le disons. Les intégrateurs du seul Odoo ont leur page. Symloop, qui publie cette page, y figure en plus : elle construit du logiciel sur mesure, n’intègre pas ces ERP et n’est pas comptée.`,
  en: `We keep ${M} companies that meet four conditions on the verification date: the site opens without an account; it states an office in Algeria; it names the SAP, Sage, Microsoft or Oracle software and what the company does with it; a 2025 or 2026 date, other than a copyright year, is read on the site, or failing that in its sitemap, and we say so. Integrators of Odoo only have their own page. Symloop, which publishes this page, is listed in addition: it builds custom software, does not integrate these ERPs and is not counted.`,
  ar: `نحتفظ بـ ${M} شركات تستوفي أربعة شروط في تاريخ التحقق: الموقع يُفتح دون حساب؛ ويذكر مكتباً في الجزائر؛ ويسمي برنامج SAP أو Sage أو Microsoft أو Oracle وما تفعله الشركة به؛ وتاريخ من 2025 أو 2026، غير سنة حقوق النشر، مقروء في الموقع، أو في خريطته عند الضرورة ونذكر ذلك. لدامجي Odoo وحده صفحتهم. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس ولا تدمج هذه الأنظمة، وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Intégrateur SAP, Sage, Microsoft Dynamics ou Oracle en Algérie (2027) : ${M} sociétés vérifiées`,
    seoTitle: `Intégrateur SAP, Sage, Dynamics Algérie 2027 : ${M} vérifiés`,
    seoDescription: `Intégrateur SAP Algérie, partenaire Sage Algérie, Microsoft Dynamics, Oracle : ${M} sociétés vérifiées, avec les produits nommés et ce que chaque site dit en faire. Aucun classement. Vérifié le 3 décembre 2026.`,
    keywords: 'intégrateur sap algérie, partenaire sap algérie, partenaire sage algérie, logiciel sage algérie, sage x3 algérie, consultant sap algérie, microsoft dynamics algérie, intégrateur erp algérie',
    colCompany: 'Société', colDoes: 'Éditeurs et ce que le site indique', colFact: 'Produits nommés', countLabel: 'entrées (Symloop comprise)',
    lead: `Intégrateur SAP en Algérie : ${join(has('sap'), 'et')} nomment SAP sur leur site. Pour Sage, la société vérifiée est ${join(has('sage'), 'et')} ; pour Microsoft Dynamics, ${join(has('microsoft'), 'et')} ; pour Oracle, ${join(has('oracle'), 'et')}. Les ${M} indiquent un bureau à Alger.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « intégrateur SAP Algérie », « partenaire Sage Algérie », « Sage X3 Algérie », « Microsoft Dynamics Algérie » et « Oracle Algérie », puis ouvert chaque site le 3 décembre 2026 pour lire les produits nommés, les services, l’adresse et une date.', 'Une mention n’apparaît que si nous l’avons lue sur le site de la société ; son absence ne prouve rien.', 'Les annuaires de partenaires de SAP, Sage et Microsoft ont refusé notre lecture, et celui d’Oracle ne s’affichait pas. Nous ne reprenons donc aucun niveau de partenariat : « se dit partenaire » rapporte la phrase de la société, à vérifier auprès de l’éditeur.', 'Nous ne reprenons ni prix, ni clients, ni effectifs.'],
    limits: ['Nous n’avons rencontré aucune de ces sociétés ni vérifié un projet, une certification ou un délai.', 'Nommer un produit ne dit pas combien de projets ont été menés, ni sur quelle version.', 'Pour IB Solutions, la seule date de 2026 lue est technique. Pour BSC Algérie, la plus récente est d’octobre 2025 ; pour CMC, une offre d’emploi expirant fin 2025.', 'Des sociétés connues peuvent manquer : celle dont le site n’a pas de date lisible, qui refuse la lecture automatique, ou dont l’offre n’est pas sur son propre site. Altius Services et SIG, par exemple, parlent de Sage mais n’ont pas rempli les quatre conditions.'],
    fix: 'Une information est fausse, ou votre société manque ? Écrivez-nous avec le lien d’une page datée :',
    faq: [
      ['Qui est intégrateur SAP en Algérie ?', `${join(has('sap'), 'et')} nomment SAP et ce qu’ils en font. Vérifiez le niveau de partenariat dans l’annuaire de SAP.`],
      ['Qui est partenaire Sage en Algérie ?', `${join(has('sage'), 'et')} nomme Sage 100, FRP 1000 et X3 et se dit partenaire. C’est la seule société qui ait rempli nos quatre conditions, pas la seule existante.`],
      ['Qui intègre Microsoft Dynamics ou Business Central en Algérie ?', `${join(has('microsoft'), 'et')} le nomment sur leur site.`],
      ['Qui intègre Oracle en Algérie ?', `IB Solutions nomme Oracle E-Business Suite et Fusion Cloud ; IT Solutions propose une formation Oracle JD Edwards, sans phrase d’intégration lue.`],
      ['Quelles sociétés proposent la formation ?', `${join(has('training'), 'et')} nomment une formation ou un transfert de compétences.`],
      ['SAP Business One ou S/4HANA : quelle société le nomme ?', 'CMC nomme Business One et S/4HANA ; IT Solutions et Best IS Solutions nomment S/4HANA ; Gnosis ne précise pas l’édition.'],
      ['Faut-il un ERP international ou un logiciel sur mesure ?', 'Un ERP international convient quand vos processus ressemblent à ceux du secteur et qu’un groupe ou un client l’exige. Un logiciel sur mesure convient quand l’écart fait votre métier. Beaucoup d’entreprises gardent l’ERP et construisent à côté ce qui manque : une application de terrain, un portail client, une connexion.'],
      ['Symloop est-elle un intégrateur SAP ou Sage ?', 'Non. Symloop construit du logiciel sur mesure, des plateformes, des applications et des systèmes d’IA, qui peuvent s’échanger des données avec votre ERP quand celui-ci l’expose. Elle est ajoutée à la liste sans être comptée.'],
      ['Comment choisir son intégrateur ERP ?', 'Demandez un périmètre écrit, une reprise des données répétée jusqu’à zéro écart, un essai avec vos vrais documents, une restauration essayée et les accès administrateur à votre nom. Notre guide détaille la bascule.'],
      ['Comment ajouter une société à cette page ?', 'Écrivez à contact@symloop.com avec le lien d’une page datée. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Choisir son intégrateur ERP', CHOISIR], ['Relier un logiciel existant', API], ['Cahier des charges et trois devis', CAHIER], ['Logiciels ERP', '/logiciels-erp-algerie/'], ['Odoo : partenaires et intégrateurs', '/odoo-algerie/'], ['Entreprises informatiques', '/top-entreprises-informatiques-algerie/'], ['Logiciel sur mesure', '/developpement-logiciel-sur-mesure-algerie/'], ['Ce que Symloop construit', '/services/software-engineering/']],
  },
  en: {
    title: `SAP, Sage, Microsoft Dynamics or Oracle integrator in Algeria (2027): ${M} verified companies`,
    seoTitle: `SAP, Sage, Dynamics integrators in Algeria 2027: ${M}`,
    seoDescription: `SAP integrator Algeria, Sage partner Algeria, Microsoft Dynamics, Oracle: ${M} verified companies, with the products named and what each site says it does with them. No ranking. Verified on 3 December 2026.`,
    keywords: 'sap integrator algeria, sap partner algeria, sage partner algeria, sage x3 algeria, microsoft dynamics algeria, oracle erp algeria, erp integrator algeria',
    colCompany: 'Company', colDoes: 'Publishers and what the site states', colFact: 'Products named', countLabel: 'entries (Symloop included)',
    lead: `SAP integrators in Algeria: ${join(has('sap'), 'and')} name SAP on their site. For Sage, the verified company is ${join(has('sage'), 'and')}; for Microsoft Dynamics, ${join(has('microsoft'), 'and')}; for Oracle, ${join(has('oracle'), 'and')}. All ${M} state an office in Algiers.`,
    byService: BY('en'),
    method: ['We searched “SAP integrator Algeria”, “Sage partner Algeria”, “Sage X3 Algeria”, “Microsoft Dynamics Algeria” and “Oracle Algeria”, with their French equivalents, then opened each site on 3 December 2026 to read the products named, the services, the address and a date.', 'A label appears only if we read it on the company’s site; its absence proves nothing.', 'The partner directories of SAP, Sage and Microsoft refused our reading, and Oracle’s did not display. We therefore print no partnership level: “says it is a partner” reports the company’s sentence, to check with the publisher.', 'We report no prices, clients or headcounts.'],
    limits: ['We met none of these companies and verified no project, certification or deadline.', 'Naming a product does not say how many projects were carried out, or on which version.', 'For IB Solutions, the only 2026 date read is technical. For BSC Algérie, the latest is October 2025; for CMC, a job ad expiring at the end of 2025.', 'Known companies may be missing: one whose site has no readable date, which refuses automated reading, or whose offer is not on its own site. Altius Services and SIG, for example, speak of Sage but did not meet the four conditions.'],
    fix: 'Something is wrong, or your company is missing? Write to us with the link to a dated page:',
    faq: [
      ['Who is a SAP integrator in Algeria?', `${join(has('sap'), 'and')} name SAP and what they do with it. Check the partnership level in SAP’s directory.`],
      ['Who is a Sage partner in Algeria?', `${join(has('sage'), 'and')} names Sage 100, FRP 1000 and X3 and says it is a partner. It is the only company that met our four conditions, not the only one that exists.`],
      ['Who integrates Microsoft Dynamics or Business Central in Algeria?', `${join(has('microsoft'), 'and')} name it on their site.`],
      ['Who integrates Oracle in Algeria?', 'IB Solutions names Oracle E-Business Suite and Fusion Cloud; IT Solutions offers Oracle JD Edwards training, with no integration sentence read.'],
      ['Which companies offer training?', `${join(has('training'), 'and')} name training or skills transfer.`],
      ['SAP Business One or S/4HANA: which company names it?', 'CMC names Business One and S/4HANA; IT Solutions and Best IS Solutions name S/4HANA; Gnosis does not state the edition.'],
      ['An international ERP or custom software?', 'An international ERP suits processes that resemble the sector’s, and groups or clients that require it. Custom software suits the gap that makes your trade. Many companies keep the ERP and build beside it what is missing: a field app, a client portal, a connection.'],
      ['Is Symloop a SAP or Sage integrator?', 'No. Symloop builds custom software, platforms, apps and AI systems, which can exchange data with your ERP when it exposes it. It is added to the list without being counted.'],
      ['How do I choose an ERP integrator?', 'Ask for a written scope, a data migration rehearsed until there is no gap, a test with your real documents, a tested restore and admin access in your name. Our guide details the switch.'],
      ['How do I add a company to this page?', 'Write to contact@symloop.com with the link to a dated page. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Choosing an ERP integrator', CHOISIR], ['Connecting existing software', API], ['Specifications and three quotes', CAHIER], ['ERP software', '/logiciels-erp-algerie/'], ['Odoo: partners and integrators', '/odoo-algerie/'], ['IT companies', '/top-entreprises-informatiques-algerie/'], ['Custom software', '/developpement-logiciel-sur-mesure-algerie/'], ['What Symloop builds', '/services/software-engineering/']],
  },
  ar: {
    title: `دامج SAP أو Sage أو Microsoft Dynamics أو Oracle في الجزائر (2027): ${M} شركات موثقة`,
    seoTitle: `دامج SAP و Sage و Dynamics في الجزائر 2027: ${M} شركات موثقة`,
    seoDescription: `نظام SAP في الجزائر، شريك Sage، Microsoft Dynamics، Oracle: ${M} شركات موثقة مع المنتجات المذكورة وما يقول كل موقع إنه يفعله بها. دون ترتيب. تم التحقق في 3 ديسمبر 2026.`,
    keywords: 'نظام sap في الجزائر, دامج sap الجزائر, شريك sage الجزائر, microsoft dynamics الجزائر, oracle الجزائر, دامج erp الجزائر',
    colCompany: 'الشركة', colDoes: 'الناشرون وما يذكره الموقع', colFact: 'المنتجات المذكورة', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `نظام SAP في الجزائر: تذكر ${joinAr(has('sap'))} برنامج SAP في مواقعها. وفي Sage الشركة الموثقة هي ${joinAr(has('sage'))}؛ وفي Microsoft Dynamics: ${joinAr(has('microsoft'))}؛ وفي Oracle: ${joinAr(has('oracle'))}. وتذكر الشركات الـ ${M} كلها مكتباً في الجزائر العاصمة.`,
    byService: BY('ar'),
    method: ['بحثنا عن «دامج SAP الجزائر» و«شريك Sage الجزائر» و«Microsoft Dynamics الجزائر» و«Oracle الجزائر» وما يقابلها بالفرنسية، ثم فتحنا كل موقع في 3 ديسمبر 2026 لقراءة المنتجات المذكورة والخدمات والعنوان وتاريخ.', 'لا تظهر أي إشارة إلا إذا قرأناها في موقع الشركة؛ وغيابها لا يثبت شيئاً.', 'رفضت أدلة شركاء SAP و Sage و Microsoft قراءتنا، ولم يظهر دليل Oracle. لذلك لا نذكر أي مستوى شراكة: «يقول إنه شريك» ينقل جملة الشركة، ويُتحقق منها لدى الناشر.', 'لا نذكر الأسعار ولا الزبائن ولا عدد الموظفين.'],
    limits: ['لم نلتقِ أياً من هذه الشركات ولم نتحقق من مشروع أو شهادة أو أجل.', 'ذكر منتج لا يقول كم مشروعاً أُنجز ولا على أي إصدار.', 'بالنسبة لـ IB Solutions فالتاريخ الوحيد من 2026 الذي قرأناه تقني. وبالنسبة لـ BSC Algérie فالأحدث أكتوبر 2025؛ ولـ CMC إعلان توظيف ينتهي في نهاية 2025.', 'قد تغيب شركات معروفة: من لا تاريخ مقروءاً في موقعها، أو ترفض القراءة الآلية، أو عرضها ليس في موقعها. فمثلاً تتحدث Altius Services و SIG عن Sage لكنهما لم تستوفيا الشروط الأربعة.'],
    fix: 'معلومة خاطئة أو شركتكم غير مدرجة؟ راسلونا مع رابط صفحة مؤرخة:',
    faq: [
      ['من هو دامج SAP في الجزائر؟', `تذكر ${joinAr(has('sap'))} برنامج SAP وما تفعله به. تحققوا من مستوى الشراكة في دليل SAP.`],
      ['من هو شريك Sage في الجزائر؟', `تذكر ${joinAr(has('sage'))} برامج Sage 100 و FRP 1000 و X3 وتقول إنها شريك. وهي الوحيدة التي استوفت شروطنا الأربعة، وليست الوحيدة الموجودة.`],
      ['من يدمج Microsoft Dynamics أو Business Central في الجزائر؟', `${joinAr(has('microsoft'))} تذكره في موقعها.`],
      ['من يدمج Oracle في الجزائر؟', 'تذكر IB Solutions برنامجي Oracle E-Business Suite و Fusion Cloud؛ وتقدم IT Solutions تكويناً في Oracle JD Edwards دون جملة دمج مقروءة.'],
      ['ما هي الشركات التي تقدم التكوين؟', `${joinAr(has('training'))} تذكر تكويناً أو نقل كفاءات.`],
      ['SAP Business One أم S/4HANA: أي شركة تذكره؟', 'تذكر CMC كليهما؛ وتذكر IT Solutions و Best IS Solutions برنامج S/4HANA؛ ولا تحدد Gnosis الإصدار.'],
      ['نظام ERP دولي أم برنامج على المقاس؟', 'يناسب النظام الدولي من تشبه عملياته عمليات القطاع ومن يشترطه مجموعته أو زبونه. ويناسب البرنامج على المقاس الفارق الذي يصنع مهنتكم. وتحتفظ شركات كثيرة بالنظام وتبني بجانبه ما ينقص: تطبيق ميداني أو بوابة زبون أو ربط.'],
      ['هل Symloop دامج SAP أو Sage؟', 'لا. تبني Symloop برمجيات على المقاس ومنصات وتطبيقات وأنظمة ذكاء اصطناعي يمكنها تبادل البيانات مع نظامكم عندما يتيح ذلك. وقد أُضيفت إلى القائمة دون احتسابها.'],
      ['كيف أختار دامج ERP؟', 'اطلبوا نطاقاً مكتوباً، ونقل بيانات يُعاد حتى لا يبقى فرق، وتجربة بوثائقكم الحقيقية، واسترجاعاً مجرَّباً، وصلاحيات المدير باسمكم. ويفصّل دليلنا مرحلة الانتقال.'],
      ['كيف أضيف شركة إلى هذه الصفحة؟', 'راسلوا contact@symloop.com مع رابط صفحة مؤرخة. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['اختيار دامج ERP', CHOISIR], ['ربط برنامج موجود', API], ['دفتر الشروط وثلاثة عروض', CAHIER], ['برامج ERP', '/logiciels-erp-algerie/'], ['Odoo: شركاء ودامجون', '/odoo-algerie/'], ['شركات المعلوماتية', '/top-entreprises-informatiques-algerie/'], ['برمجيات على المقاس', '/developpement-logiciel-sur-mesure-algerie/'], ['ما تبنيه Symloop', '/services/software-engineering/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="integrateurs-sap-sage-dynamics-algerie" content={CONTENT} items={INTEGRATORS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={DOES} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="Organization" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
