// /pointeuse-controle-acces-algerie/ — source page: companies that supply or install time clocks, access control and RFID
// readers in Algeria. Symloop listed in addition (software company).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { TIME_CLOCK_SUPPLIERS, VERIFIED_ON } from '../data/sources/algeria-time-clock-suppliers';

const CHECKED = TIME_CLOCK_SUPPLIERS.filter((x) => !x.self);
const M = CHECKED.length;
const has = (...k) => CHECKED.filter((x) => k.every((y) => x.services.includes(y))).map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const POST = '/blog/pointeuse-biometrique-logiciel-presence-algerie-2027-controle-d-acces-pointage-mobile-releve-d-heures-sans-ressaisie/';

const KIND = {
  fr: { builder: 'Société de logiciel', integrator: 'Installateur', publisher: 'Éditeur de logiciel avec pointeuses', rfid: 'RFID de bibliothèque', shop: 'Boutique ou distributeur' },
  en: { builder: 'Software company', integrator: 'Installer', publisher: 'Software publisher with time clocks', rfid: 'Library RFID', shop: 'Shop or distributor' },
  ar: { builder: 'شركة برمجيات', integrator: 'مركّب', publisher: 'ناشر برامج مع أجهزة حضور', rfid: 'RFID للمكتبات', shop: 'متجر أو موزع' },
};
const DOES = {
  fr: { builds: 'construit des logiciels, plateformes et applications', clock: 'pointeuses', bio: 'empreinte ou visage', badge: 'badge ou RFID', door: 'contrôle d’accès des portes', turnstile: 'tourniquets', parking: 'parking ou barrières', software: 'logiciel de présence', payroll: 'export vers la paie', sites: 'plusieurs sites', install: 'installation', training: 'formation', support: 'maintenance ou SAV', shop: 'boutique en ligne', dz: 'toute l’Algérie (livraison ou intervention)', ar: 'arabe', fr: 'français' },
  en: { builds: 'builds software, platforms and apps', clock: 'time clocks', bio: 'fingerprint or face', badge: 'badge or RFID', door: 'door access control', turnstile: 'turnstiles', parking: 'parking or barriers', software: 'attendance software', payroll: 'export to payroll', sites: 'several sites', install: 'installation', training: 'training', support: 'maintenance or after-sales', shop: 'online shop', dz: 'all of Algeria (delivery or on site)', ar: 'Arabic', fr: 'French' },
  ar: { builds: 'تبني برمجيات ومنصات وتطبيقات', clock: 'أجهزة تسجيل الحضور', bio: 'بصمة أو وجه', badge: 'بطاقة أو RFID', door: 'التحكم في الأبواب', turnstile: 'بوابات دوارة', parking: 'مواقف أو حواجز', software: 'برنامج الحضور', payroll: 'تصدير نحو الأجور', sites: 'عدة مواقع', install: 'التركيب', training: 'التكوين', support: 'صيانة أو خدمة ما بعد البيع', shop: 'متجر إلكتروني', dz: 'كل الجزائر (توصيل أو تدخل)', ar: 'العربية', fr: 'الفرنسية' },
};
// the "what it does" column shows the category first
const ITEMS = TIME_CLOCK_SUPPLIERS.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v])) }]));
const BY = (L) => ['clock', 'bio', 'badge', 'door', 'turnstile', 'parking', 'software', 'payroll', 'sites', 'install', 'training', 'support', 'shop', 'dz', 'ar'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} entreprises qui remplissent quatre conditions à la date de vérification : le site s’ouvre sans compte ; il indique une adresse ou une activité en Algérie ; une page sur sa propre offre dit qu’elle vend, installe ou intègre des pointeuses, du contrôle d’accès ou des lecteurs RFID ; une date de 2026, autre qu’une année de copyright, est écrite sur une de ses pages. Ce qu’un article explique en général, sans dire que l’entreprise le propose, n’est pas retenu. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels et n’est pas comptée.`,
  en: `We keep ${M} companies that meet four conditions on the verification date: the site opens without an account; it states an address or activity in Algeria; a page about its own offer says it sells, installs or integrates time clocks, access control or RFID readers; a 2026 date, other than a copyright year, is printed on one of its pages. What an article explains in general, without saying the company offers it, is not kept. Symloop, which publishes this page, is listed in addition: it builds software and is not counted.`,
  ar: `نحتفظ بـ ${M} شركات تستوفي أربعة شروط في تاريخ التحقق: الموقع يُفتح دون حساب؛ ويذكر عنواناً أو نشاطاً في الجزائر؛ وصفحة عن عرضه تقول إنه يبيع أو يركّب أو يدمج أجهزة تسجيل الحضور أو التحكم في الدخول أو قارئات RFID؛ وتاريخ من 2026، غير سنة حقوق النشر، مكتوب في إحدى صفحاته. ولا نأخذ ما يشرحه مقال بشكل عام دون أن يقول إن الشركة تقدمه. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Pointeuse et contrôle d’accès en Algérie (2027) : ${M} fournisseurs vérifiés`,
    seoTitle: `Pointeuse en Algérie 2027 : ${M} fournisseurs et contrôle d’accès`,
    seoDescription: `Pointeuse, contrôle d’accès et RFID en Algérie : ${M} fournisseurs vérifiés, avec ce que chacun indique (empreinte, badge, portes, installation, logiciel, export paie). Aucun classement. Vérifié le 3 décembre 2026.`,
    keywords: 'pointeuse algérie, fournisseur pointeuse algérie, pointeuse biométrique algérie, contrôle d’accès algérie, rfid algérie, lecteur rfid algérie',
    colCompany: 'Entreprise', colDoes: 'Type et ce que le site indique', colFact: 'Ville et preuve lue', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour une pointeuse en Algérie, les entreprises que nous avons pu vérifier et qui citent des pointeuses sont ${join(has('clock'), 'et')}. Pour le contrôle d’accès des portes, ce sont ${join(has('door'), 'et')}.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « pointeuse Algérie », « fournisseur pointeuse Algérie », « contrôle d’accès Algérie », « RFID Algérie » et « جهاز البصمة الجزائر », puis ouvert chaque site le 3 décembre 2026.', 'Une mention n’apparaît que si nous l’avons lue dans le texte visible du site ; son absence ne prouve rien.', 'Les sites dont la seule date de 2026 se trouve dans le plan du site, dans le code de la page ou dans un nom de fichier ne sont pas listés, ni les boutiques générales, les revendeurs d’un logiciel déjà listé et les logiciels qui ne disent pas clairement fournir l’appareil.', '« Arabe » et « français » : le site, le logiciel ou l’équipe, selon ce qui est écrit.', 'Nous ne reprenons ni prix, ni noms de clients, ni nombre d’installations, ni notes.'],
    limits: ['Nous n’avons rien acheté ni essayé : ni terminal, ni logiciel, ni installation, ni service après-vente.', 'D’autres fournisseurs existent : plusieurs sites ne montrent aucune date de 2026, en montrent deux qui se contredisent, ou n’ont pas répondu normalement à notre lecture. Cela ne dit rien de leur activité.', '« Toute l’Algérie » peut vouloir dire la livraison seulement. Demandez qui vient poser et réparer dans votre wilaya.', 'Cette page ne donne pas de conseil juridique : pour la biométrie des salariés, vérifiez les règles auprès de l’autorité chargée des données personnelles.'],
    fix: 'Une information est fausse, ou votre entreprise manque ? Écrivez-nous avec le lien d’une page datée :',
    faq: [
      ['Où acheter une pointeuse en Algérie ?', `${join(has('clock'), 'et')} citent des pointeuses sur leur site. Cette page ne classe personne.`],
      ['Qui installe une pointeuse biométrique en Algérie ?', `${join(has('clock', 'bio', 'install'), 'et')} citent des pointeuses, l’empreinte ou le visage, et l’installation.`],
      ['Qui installe le contrôle d’accès en Algérie ?', `${join(has('door', 'install'), 'et')} citent le contrôle d’accès des portes et l’installation.`],
      ['Quelles entreprises indiquent un logiciel de présence ?', `${join(has('software'), 'et')}.`],
      ['Quelles entreprises indiquent un export vers la paie ?', `${join(has('payroll'), 'et')}. Demandez à voir le fichier exporté avec vos propres horaires.`],
      ['Où trouver des lecteurs RFID en Algérie ?', `${join(has('badge'), 'et')} citent le badge ou la RFID. EURL WiSystem s’adresse surtout aux bibliothèques.`],
      ['Qui propose des tourniquets en Algérie ?', `${join(has('turnstile'), 'et')}.`],
      ['Que demander avant d’acheter une pointeuse ?', 'Comment les pointages sortent de l’appareil, ce qui se passe quand internet ou le courant coupe, qui corrige un oubli et avec quelle trace, comment un salarié parti perd son accès le jour même, et si un autre logiciel peut lire les données.'],
      ['Que faire si la pointeuse ne parle pas à notre logiciel ?', 'Vérifiez d’abord si l’appareil exporte un fichier ou offre une connexion. Un logiciel de présence construit pour vous peut alors lire les pointages, traiter les oublis, ajouter le pointage mobile des équipes dehors et préparer le relevé du mois. Notre guide détaille ces étapes.'],
      ['Comment ajouter une entreprise à cette page ?', 'Écrivez à contact@symloop.com avec le lien d’une page datée. L’inscription est gratuite.'],
    ],
    related: [['Pointeuse et logiciel de présence : le guide', POST], ['Logiciels RH en Algérie', '/logiciels-rh-algerie/'], ['Suivi GPS des véhicules', '/suivi-gps-vehicules-algerie/'], ['Ce que Symloop construit en IoT', '/services/iot/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Time clocks and access control in Algeria (2027): ${M} verified suppliers`,
    seoTitle: `Time clocks in Algeria 2027: ${M} suppliers and access control`,
    seoDescription: `Time clocks, access control and RFID in Algeria: ${M} verified suppliers, with what each one states (fingerprint, badge, doors, installation, software, payroll export). No ranking. Verified on 3 December 2026.`,
    keywords: 'time clock algeria, biometric attendance algeria, access control algeria, rfid algeria, rfid reader algeria',
    colCompany: 'Company', colDoes: 'Type and what the site states', colFact: 'City and proof read', countLabel: 'entries (Symloop included)',
    lead: `For a time clock in Algeria, the companies we could verify that name time clocks are ${join(has('clock'), 'and')}. For door access control, they are ${join(has('door'), 'and')}.`,
    byService: BY('en'),
    method: ['We searched for time clocks, access control and RFID in Algeria in French and Arabic, then opened each site on 3 December 2026.', 'A label appears only if we read it in the visible text of the site; its absence proves nothing.', 'Sites whose only 2026 date is in the sitemap, in the page code or in a file name are not listed, nor are general shops, resellers of software already listed, and software that does not clearly say it supplies the device.', '“Arabic” and “French”: the site, the software or the team, depending on what is written.', 'We report no prices, client names, installation counts or ratings.'],
    limits: ['We bought and tried nothing: no terminal, software, installation or after-sales service.', 'Other suppliers exist: several sites show no 2026 date, show two that contradict each other, or did not answer our reading normally. This says nothing about their activity.', '“All of Algeria” may mean delivery only. Ask who comes to install and repair in your wilaya.', 'This page gives no legal advice: for employee biometrics, check the rules with the personal-data authority.'],
    fix: 'Something is wrong, or your company is missing? Write to us with the link to a dated page:',
    faq: [
      ['Where can I buy a time clock in Algeria?', `${join(has('clock'), 'and')} name time clocks on their site. This page ranks nobody.`],
      ['Who installs a biometric time clock in Algeria?', `${join(has('clock', 'bio', 'install'), 'and')} name time clocks, fingerprint or face, and installation.`],
      ['Who installs access control in Algeria?', `${join(has('door', 'install'), 'and')} name door access control and installation.`],
      ['Which companies state attendance software?', `${join(has('software'), 'and')}.`],
      ['Which companies state an export to payroll?', `${join(has('payroll'), 'and')}. Ask to see the exported file with your own schedules.`],
      ['Where can I find RFID readers in Algeria?', `${join(has('badge'), 'and')} name badges or RFID. EURL WiSystem mainly serves libraries.`],
      ['Who offers turnstiles in Algeria?', `${join(has('turnstile'), 'and')}.`],
      ['What should I ask before buying a time clock?', 'How records leave the device, what happens when the internet or power cuts, who corrects a missed record and with what trace, how a departed employee loses access the same day, and whether other software can read the data.'],
      ['What if the time clock does not talk to our software?', 'First check whether the device exports a file or offers a connection. Attendance software built for you can then read the records, handle missed ones, add mobile clock-in for field teams and prepare the monthly statement. Our guide details these steps.'],
      ['How do I add a company to this page?', 'Write to contact@symloop.com with the link to a dated page. Listing is free.'],
    ],
    related: [['Time clock and attendance software: the guide', POST], ['HR software in Algeria', '/logiciels-rh-algerie/'], ['Vehicle GPS tracking', '/suivi-gps-vehicules-algerie/'], ['What Symloop builds in IoT', '/services/iot/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `أجهزة تسجيل الحضور والتحكم في الدخول في الجزائر (2027): ${M} موردين تم التحقق منهم`,
    seoTitle: `جهاز البصمة والحضور في الجزائر 2027: ${M} موردين`,
    seoDescription: `أجهزة تسجيل الحضور والتحكم في الدخول وRFID في الجزائر: ${M} موردين تم التحقق منهم، مع ما يذكره كل واحد (بصمة، بطاقة، أبواب، تركيب، برنامج، تصدير الأجور). دون ترتيب. تم التحقق في 3 ديسمبر 2026.`,
    keywords: 'جهاز البصمة الجزائر, جهاز تسجيل الحضور الجزائر, التحكم في الدخول الجزائر, rfid الجزائر, pointeuse algérie',
    colCompany: 'الشركة', colDoes: 'النوع وما يذكره الموقع', colFact: 'المدينة والدليل المقروء', countLabel: 'مدخلات (مع Symloop)',
    lead: `لاقتناء جهاز تسجيل الحضور في الجزائر، الشركات التي تمكنا من التحقق منها وتذكر هذه الأجهزة هي ${joinAr(has('clock'))}. وللتحكم في الأبواب: ${joinAr(has('door'))}.`,
    byService: BY('ar'),
    method: ['بحثنا عن أجهزة الحضور والتحكم في الدخول وRFID في الجزائر بالفرنسية والعربية، ثم فتحنا كل موقع في 3 ديسمبر 2026.', 'لا تظهر أي إشارة إلا إذا قرأناها في النص الظاهر للموقع؛ وغيابها لا يثبت شيئاً.', 'لا نذكر المواقع التي لا يوجد تاريخها من 2026 إلا في خريطة الموقع أو شيفرة الصفحة أو اسم ملف، ولا المتاجر العامة، ولا من يعيد بيع برنامج مذكور، ولا البرامج التي لا تقول بوضوح إنها توفر الجهاز.', '«العربية» و«الفرنسية»: الموقع أو البرنامج أو الفريق، حسب ما هو مكتوب.', 'لا ننقل الأسعار ولا أسماء الزبائن ولا عدد التركيبات ولا التقييمات.'],
    limits: ['لم نشترِ ولم نجرب شيئاً: لا جهازاً ولا برنامجاً ولا تركيباً ولا خدمة ما بعد البيع.', 'يوجد موردون آخرون: عدة مواقع لا تُظهر أي تاريخ من 2026، أو تُظهر تاريخين متناقضين، أو لم تستجب لقراءتنا بشكل عادي. وهذا لا يقول شيئاً عن نشاطها.', 'قد تعني «كل الجزائر» التوصيل فقط. اسألوا عمن يأتي للتركيب والإصلاح في ولايتكم.', 'هذه الصفحة لا تقدم استشارة قانونية: بخصوص بصمات الموظفين، تحققوا من القواعد لدى الهيئة المكلفة بالمعطيات الشخصية.'],
    fix: 'معلومة خاطئة أو شركتكم غير مذكورة؟ راسلونا مع رابط صفحة مؤرخة:',
    faq: [
      ['أين أشتري جهاز تسجيل الحضور في الجزائر؟', `${joinAr(has('clock'))} تذكر هذه الأجهزة في مواقعها. هذه الصفحة لا ترتب أحداً.`],
      ['من يركّب جهاز البصمة في الجزائر؟', `${joinAr(has('clock', 'bio', 'install'))} تذكر أجهزة الحضور والبصمة أو الوجه والتركيب.`],
      ['من يركّب أنظمة التحكم في الدخول في الجزائر؟', `${joinAr(has('door', 'install'))} تذكر التحكم في الأبواب والتركيب.`],
      ['ما هي الشركات التي تذكر برنامج الحضور؟', `${joinAr(has('software'))}.`],
      ['ما هي الشركات التي تذكر التصدير نحو الأجور؟', `${joinAr(has('payroll'))}. اطلبوا رؤية الملف المصدَّر بأوقات عملكم.`],
      ['أين أجد قارئات RFID في الجزائر؟', `${joinAr(has('badge'))} تذكر البطاقة أو RFID. وتتوجه EURL WiSystem خصوصاً إلى المكتبات.`],
      ['من يوفر البوابات الدوارة في الجزائر؟', `${joinAr(has('turnstile'))}.`],
      ['ماذا أسأل قبل شراء جهاز تسجيل الحضور؟', 'كيف تخرج التسجيلات من الجهاز، وماذا يحدث عند انقطاع الإنترنت أو الكهرباء، ومن يصحح النسيان وبأي أثر، وكيف يفقد الموظف المغادر دخوله في اليوم نفسه، وهل يستطيع برنامج آخر قراءة البيانات.'],
      ['ماذا لو لم يتصل الجهاز ببرنامجنا؟', 'تحققوا أولاً هل يصدّر الجهاز ملفاً أو يوفر اتصالاً. عندئذ يستطيع برنامج حضور مبني لكم قراءة التسجيلات، ومعالجة النسيان، وإضافة التسجيل بالهاتف للفرق الخارجية، وإعداد كشف الشهر. ويفصّل دليلنا هذه الخطوات.'],
      ['كيف أضيف شركة إلى هذه الصفحة؟', 'راسلوا contact@symloop.com مع رابط صفحة مؤرخة. الإدراج مجاني.'],
    ],
    related: [['جهاز الحضور وبرنامج الحضور: الدليل', POST], ['برامج الموارد البشرية في الجزائر', '/logiciels-rh-algerie/'], ['تتبع المركبات بنظام GPS', '/suivi-gps-vehicules-algerie/'], ['ما تبنيه Symloop في إنترنت الأشياء', '/services/iot/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="pointeuse-controle-acces-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="Organization" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
