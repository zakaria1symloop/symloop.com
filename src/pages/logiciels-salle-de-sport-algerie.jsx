// /logiciels-salle-de-sport-algerie/ — source page: verified list of gym management software
// offered in Algeria (FR / EN / AR). Data: src/data/sources/algeria-gym-software.js.
// Every count covers only the solutions checked against the criteria; Symloop is listed in addition
// and not counted. No prices, no legal or health rule.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { GYM_SOFTWARE, VERIFIED_ON } from '../data/sources/algeria-gym-software';

const POST = '/blog/creer-application-salle-de-sport-algerie-2027-abonnement-acces-renouvellement/';
const CLUB = '/blog/logiciel-club-de-sport-algerie-2027-application-club-sportif-equipes-convocations-matchs-licences/';
const CHECKED = GYM_SOFTWARE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const on = (key) => names(CHECKED.filter((x) => (x.platforms || []).includes(key)));
const ALL = names(CHECKED);

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', gym: 'Logiciel de salle de sport', module: 'Offre d’une suite de gestion', sport: 'Plateforme pour les sports, salles comprises' },
  en: { builder: 'Custom-built', gym: 'Gym management software', module: 'Offer of a business suite', sport: 'Platform for sports, gyms included' },
  ar: { builder: 'على المقاس', gym: 'برنامج قاعة رياضة', module: 'عرض ضمن حزمة تسيير', sport: 'منصة للرياضات تشمل القاعات' },
};
const FEATURE_LABELS = {
  fr: { custom: 'abonnements, accès, cours, application de la salle', members: 'fiches des adhérents', subscriptions: 'abonnements et échéances', entry: 'statut affiché à l’accueil', door: 'porte ou tourniquet', attendance: 'présences', classes: 'cours collectifs', coaches: 'coachs', cash: 'caisse et paiements', debts: 'restes à payer', alerts: 'alertes et rappels', shop: 'boutique et stock', mobile: 'accès par téléphone', roles: 'droits ou suivi par employé', reports: 'rapports', offline: 'fonctionne sans internet', arabic: 'interface en arabe', onprem: 'installé dans la salle', trial: 'démo ou essai' },
  en: { custom: 'memberships, access, classes, the gym’s own app', members: 'member files', subscriptions: 'memberships and end dates', entry: 'status shown at the front desk', door: 'door or turnstile', attendance: 'attendance', classes: 'group classes', coaches: 'coaches', cash: 'cash desk and payments', debts: 'unpaid balances', alerts: 'alerts and reminders', shop: 'shop and stock', mobile: 'phone access', roles: 'rights or log per employee', reports: 'reports', offline: 'works without the internet', arabic: 'Arabic interface', onprem: 'installed in the gym', trial: 'demo or trial' },
  ar: { custom: 'الاشتراكات، الدخول، الحصص، تطبيق القاعة', members: 'بطاقات المنخرطين', subscriptions: 'الاشتراكات وتواريخ انتهائها', entry: 'حالة الاشتراك عند الاستقبال', door: 'باب أو بوابة دوّارة', attendance: 'الحضور', classes: 'الحصص الجماعية', coaches: 'المدربون', cash: 'الصندوق والمدفوعات', debts: 'المبالغ المتبقية', alerts: 'التنبيهات والتذكير', shop: 'المتجر والمخزون', mobile: 'الدخول بالهاتف', roles: 'صلاحيات أو سجل لكل موظف', reports: 'التقارير', offline: 'يعمل دون إنترنت', arabic: 'واجهة بالعربية', onprem: 'يُركَّب في القاعة', trial: 'عرض أو تجربة' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} solutions qui remplissent trois conditions le 24 décembre 2026 : le site s’ouvre sans erreur de sécurité ; une page visible y présente un logiciel ou une offre pour salles de sport et nomme au moins deux fonctions ; le site affiche un lien avec l’Algérie, soit une adresse, soit une société ou un studio qui se dit algérien, soit une offre explicite aux salles du pays. Symloop, qui publie cette page, y figure en plus : elle construit des applications et des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} solutions that meet three conditions on 24 December 2026: the site loads without a security error; a visible page presents software or an offer for gyms and names at least two functions; the site states a link to Algeria, either an address, or a company or studio that calls itself Algerian, or an explicit offer to gyms in the country. Symloop, which publishes this page, is listed in addition: it builds custom apps and software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} حلول تستوفي ثلاثة شروط في 24 ديسمبر 2026: الموقع يُفتح دون خطأ أمان؛ وصفحة ظاهرة تعرض برنامجاً أو عرضاً لقاعات الرياضة وتذكر وظيفتين على الأقل؛ والموقع يذكر صلة بالجزائر: عنواناً، أو شركة أو استوديو يقدّم نفسه على أنه جزائري، أو عرضاً صريحاً لقاعات البلاد. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني تطبيقات وبرمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Logiciels de salle de sport en Algérie 2027 : liste vérifiée de ${TOTAL} solutions`,
    seoTitle: `Logiciel salle de sport Algérie 2027 : ${TOTAL} solutions vérifiées (abonnements, accès, caisse)`,
    seoDescription: `Logiciels de gestion de salle de sport en Algérie en 2027 : ${TOTAL} solutions vérifiées avec les fonctions annoncées (abonnements, badge RFID, tourniquet, présences, cours, caisse, application) et la démo. Vérifié le 24 décembre 2026.`,
    keywords: 'logiciel salle de sport algérie, logiciel gestion salle de sport algérie, application salle de sport algérie, tourniquet salle de sport algérie, برنامج تسيير قاعة رياضية الجزائر',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels de salle de sport proposés en Algérie : ${join(ALL, 'et')}. Chacun a un site qui s’ouvre, une page qui s’adresse aux salles et un lien affiché avec le pays. Le tableau donne les fonctions que chacun annonce, de l’abonnement au tourniquet ; Symloop, qui publie cette page, y figure en plus et n’est pas comptée, les autres suivent par ordre alphabétique.`,
    byService: [['Statut affiché à l’accueil', 'entry'], ['Porte ou tourniquet', 'door'], ['Cours collectifs', 'classes'], ['Coachs', 'coaches'], ['Caisse et paiements', 'cash'], ['Restes à payer', 'debts'], ['Alertes et rappels', 'alerts'], ['Boutique et stock', 'shop'], ['Accès par téléphone', 'mobile'], ['Fonctionne sans internet', 'offline'], ['Interface en arabe', 'arabic'], ['Démo ou essai (selon le site)', 'trial']],
    method: [
      'Nous avons cherché en français, en arabe et en anglais avec des mots simples : « logiciel salle de sport Algérie », « logiciel gestion salle de sport Algérie », « application salle de sport Algérie », « برنامج تسيير قاعة رياضية الجزائر », « gym management software Algeria ». Nous avons ensuite ouvert la page de chaque logiciel le 24 décembre 2026.',
      'Une page qui répète « salle de sport Algérie » sans adresse, sans société et sans offre précise ne suffit pas. Un logiciel annoncé mais pas encore disponible n’est pas retenu.',
      'Nous ne reprenons aucun prix, aucun nombre de clients, aucune mention « meilleur » ou « numéro 1 » et aucun nom de personne. Le lien de chaque nom mène à la page lue.',
      'La liste ne classe personne : nous n’avons ni noté ni comparé ces logiciels.',
    ],
    limits: [
      'Nous n’avons testé aucun de ces logiciels : ce qui est indiqué est ce que chaque site annonce. Avant de choisir, faites passer en démonstration un vrai cas : un adhérent expiré se présente à l’entrée, paie une partie, puis revient le lendemain.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister dans le logiciel.',
      'Plusieurs sites n’affichent ni adresse ni nom de société. Demandez qui édite le logiciel, qui répond en cas de panne et comment vous récupérez vos données.',
      'Les logiciels pour clubs et équipes, les applications d’entraînement, les vendeurs de tourniquets sans logiciel et les salles elles-mêmes ne figurent pas ici.',
      'Cette page n’explique aucune règle sur l’ouverture d’une salle, l’empreinte digitale, la photo des adhérents ou la facturation : posez la question à l’organisme compétent.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de salle de sport en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} solutions vérifiées avec ce que chaque site annonce. Le bon choix dépend de votre entrée (accueil ou tourniquet), de vos cours collectifs, de votre connexion et de la personne qui vous dépannera.`],
      ['Quels logiciels commandent une porte ou un tourniquet ?', `${join(has('door'), 'et')} annoncent un contrôle d’accès physique. Almawarid écrit que cette fonction est en préparation. Demandez quel matériel est compatible et ce qui se passe pendant une coupure de courant.`],
      ['Peut-on contrôler l’entrée sans tourniquet ?', `Oui. ${join(has('entry'), 'et')} affichent l’état de l’abonnement à l’accueil quand l’adhérent se présente. GymMaster propose aussi des versions sans tourniquet.`],
      ['Badge, empreinte, visage ou QR code ?', 'GYMEZ et GymMaster annoncent le badge, l’empreinte et le visage selon le matériel choisi ; GYMEZ et Baramiji le QR code ; Actiflex, DariaGym et Smart Gym la technologie RFID ; Rakiza la carte NFC. Un badge se prête ; une empreinte ne se remplace pas si elle est mal protégée.'],
      ['Quels logiciels gèrent les cours collectifs ?', `${join(has('classes'), 'et')} annoncent des cours collectifs.`],
      ['Peut-on séparer les horaires des femmes et des hommes ?', 'GYMEZ écrit que l’on peut séparer la gestion et les horaires. Pour les autres logiciels, posez la question : ce n’était pas écrit sur les pages lues.'],
      ['Quels logiciels suivent les adhérents qui n’ont pas tout payé ?', `${join(has('debts'), 'et')} annoncent un suivi des restes à payer ou des impayés.`],
      ['Quels logiciels préviennent avant la fin de l’abonnement ?', `${join(has('alerts'), 'et')} annoncent des alertes ou des rappels. Demandez qui les reçoit : l’accueil, l’adhérent ou les deux, et par quel canal.`],
      ['Quels logiciels proposent un accès par téléphone ?', `${join(has('mobile'), 'et')} annoncent un accès pour l’adhérent et pour le responsable de la salle.`],
      ['Le logiciel fonctionne-t-il sans internet ?', `${join(has('offline'), 'et')} l’écrit clairement. Pour un logiciel en ligne, demandez ce que voit l’accueil pendant une coupure.`],
      ['Existe-t-il un logiciel de salle de sport en arabe ?', `${join(has('arabic'), 'et')} indiquent une utilisation en arabe.`],
      ['Quel logiciel pour une salle avec piscine ?', 'DariaGym est présenté pour les salles de sport et les piscines, avec des bracelets étanches. Baramiji propose une plateforme séparée pour les piscines.'],
      ['Logiciel prêt à l’emploi ou application sur mesure ?', 'Un logiciel prêt à l’emploi convient à une salle qui vend des abonnements classiques. Le sur-mesure se justifie quand vous voulez votre propre application pour vos adhérents, quand vous avez plusieurs salles avec des règles différentes, ou quand vous créez une plateforme pour d’autres salles. Notre guide détaille ce qu’elle doit contenir.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Créer une application de salle de sport en Algérie (guide)', POST], ['Logiciel de club de sport : équipes, convocations, matchs (guide)', CLUB], ['Applications iOS et Android par Symloop', '/services/mobile/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['Pointeuses et contrôle d’accès en Algérie', '/pointeuse-controle-acces-algerie/'], ['Solutions de paiement en ligne en Algérie', '/solutions-paiement-en-ligne-algerie/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Gym management software in Algeria 2027: a verified list of ${TOTAL} solutions`,
    seoTitle: `Gym management software Algeria 2027: ${TOTAL} verified solutions (memberships, access, cash desk)`,
    seoDescription: `Gym management software in Algeria in 2027: ${TOTAL} verified solutions with the functions each states (memberships, RFID badge, turnstile, attendance, classes, cash desk, app) and the demo. Verified on 24 December 2026.`,
    keywords: 'gym management software algeria, gym software algeria, fitness club software algeria, gym access control algeria',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} gym software products offered in Algeria: ${join(ALL, 'and')}. Each has a site that loads, a page addressed to gyms and a stated link to the country. The table gives the functions each one states, from the membership to the turnstile; Symloop, which publishes this page, is listed in addition and not counted, and the others follow in alphabetical order.`,
    byService: [['Status shown at the front desk', 'entry'], ['Door or turnstile', 'door'], ['Group classes', 'classes'], ['Coaches', 'coaches'], ['Cash desk and payments', 'cash'], ['Unpaid balances', 'debts'], ['Alerts and reminders', 'alerts'], ['Shop and stock', 'shop'], ['Phone access', 'mobile'], ['Works without the internet', 'offline'], ['Arabic interface', 'arabic'], ['Demo or trial (per the site)', 'trial']],
    method: [
      'We searched in French, Arabic and English with simple words such as “logiciel salle de sport Algérie”, “برنامج تسيير قاعة رياضية الجزائر” and “gym management software Algeria”. We then opened each product’s page on 24 December 2026.',
      'A page that repeats “gym Algeria” with no address, no company and no precise offer is not enough. Software that is announced but not yet available is not kept.',
      'We report no prices, no customer counts, no “best” or “number 1” claims and no person’s name. Each name links to the page read.',
      'The list ranks nobody: we have neither scored nor compared these products.',
    ],
    limits: [
      'We tested none of these products: what is shown is what each site states. Before choosing, run one real case through a demo: a member whose plan has expired arrives, pays part of it, then comes back the next day.',
      'A function missing from the table was not written on the pages read; the product may still have it.',
      'Several sites show neither an address nor a company name. Ask who publishes the software, who answers when it breaks down and how you get your data back.',
      'Software for clubs and teams, workout apps, turnstile sellers without software and the gyms themselves are not here.',
      'This page explains no rule on opening a gym, fingerprints, member photos or invoicing: ask the relevant body.',
    ],
    fix: 'Something is wrong, or your software is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best gym software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified solutions with what each site states. The right choice depends on your entrance (front desk or turnstile), your group classes, your connection and the person who will help when something breaks.`],
      ['Which software controls a door or a turnstile?', `${join(has('door'), 'and')} state physical access control. Almawarid writes that this function is in preparation. Ask which hardware is compatible and what happens during a power cut.`],
      ['Can entry be checked without a turnstile?', `Yes. ${join(has('entry'), 'and')} show the state of the membership at the front desk when the member arrives. GymMaster also offers versions without a turnstile.`],
      ['Badge, fingerprint, face or QR code?', 'GYMEZ and GymMaster state badge, fingerprint and face depending on the hardware chosen; GYMEZ and Baramiji QR codes; Actiflex, DariaGym and Smart Gym RFID technology; Rakiza an NFC card. A badge can be lent; a fingerprint cannot be replaced if it is badly protected.'],
      ['Which software manages group classes?', `${join(has('classes'), 'and')} state group classes.`],
      ['Can women’s and men’s hours be separated?', 'GYMEZ writes that management and hours can be separated. For the others, ask: it was not written on the pages read.'],
      ['Which software tracks members who have not paid in full?', `${join(has('debts'), 'and')} state tracking of unpaid balances.`],
      ['Which software warns before a membership ends?', `${join(has('alerts'), 'and')} state alerts or reminders. Ask who receives them, the front desk, the member or both, and through which channel.`],
      ['Which software offers phone access?', `${join(has('mobile'), 'and')} state access for the member and for the person running the gym.`],
      ['Does the software work without the internet?', `${join(has('offline'), 'and')} says so clearly. For online software, ask what the front desk sees during an outage.`],
      ['Is there gym software in Arabic?', `${join(has('arabic'), 'and')} state use in Arabic.`],
      ['Which software for a gym with a swimming pool?', 'DariaGym is presented for gyms and swimming pools, with waterproof wristbands. Baramiji offers a separate platform for pools.'],
      ['Ready-made software or a custom app?', 'Ready-made software suits a gym that sells standard memberships. Custom work is justified when you want your own app for your members, when you run several gyms with different rules, or when you are creating a platform for other gyms. Our guide details what it must contain.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page describing your software. Listing is free.'],
    ],
    related: [['Building a gym app in Algeria (guide)', POST], ['Sports club software: teams, call-ups, matches (guide)', CLUB], ['iOS and Android apps by Symloop', '/services/mobile/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Time clocks and access control in Algeria', '/pointeuse-controle-acces-algerie/'], ['Online payment solutions in Algeria', '/solutions-paiement-en-ligne-algerie/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برامج تسيير قاعات الرياضة في الجزائر 2027: قائمة موثقة من ${TOTAL} حلول`,
    seoTitle: `برنامج تسيير قاعة رياضية في الجزائر 2027: ${TOTAL} حلول موثقة (الاشتراكات، الدخول، الصندوق)`,
    seoDescription: `برامج تسيير قاعات الرياضة في الجزائر سنة 2027: ${TOTAL} حلول موثقة مع الوظائف المعلنة (الاشتراكات، بطاقة RFID، البوابة الدوّارة، الحضور، الحصص، الصندوق، التطبيق) والعرض التطبيقي. تم التحقق في 24 ديسمبر 2026.`,
    keywords: 'برنامج تسيير قاعة رياضية الجزائر, برنامج تسيير قاعة رياضة, برنامج إدارة صالة رياضية, برنامج قاعة كمال الأجسام الجزائر',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مداخل (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برامج لقاعات الرياضة معروضة في الجزائر: ${joinAr(ALL)}. لكل واحد منها موقع يُفتح، وصفحة موجّهة إلى القاعات، وصلة معلنة بالبلاد. ويعرض الجدول الوظائف التي يعلنها كل واحد، من الاشتراك إلى البوابة الدوّارة؛ وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة، والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['حالة الاشتراك عند الاستقبال', 'entry'], ['باب أو بوابة دوّارة', 'door'], ['الحصص الجماعية', 'classes'], ['المدربون', 'coaches'], ['الصندوق والمدفوعات', 'cash'], ['المبالغ المتبقية', 'debts'], ['التنبيهات والتذكير', 'alerts'], ['المتجر والمخزون', 'shop'], ['الدخول بالهاتف', 'mobile'], ['يعمل دون إنترنت', 'offline'], ['واجهة بالعربية', 'arabic'], ['عرض أو تجربة (حسب الموقع)', 'trial']],
    method: [
      'بحثنا بالفرنسية والعربية والإنجليزية بكلمات بسيطة مثل «برنامج تسيير قاعة رياضية الجزائر» و«logiciel salle de sport Algérie» و«gym management software Algeria». ثم فتحنا صفحة كل برنامج في 24 ديسمبر 2026.',
      'الصفحة التي تكرّر «قاعة رياضة الجزائر» دون عنوان ولا شركة ولا عرض محدد لا تكفي. والبرنامج المعلن عنه وغير المتوفر بعد لا يُدرج.',
      'لا ننقل أي سعر، ولا عدد زبائن، ولا عبارة «الأفضل» أو «رقم 1»، ولا اسم أي شخص. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
      'القائمة لا تصنّف أحداً: لم ننقّط هذه البرامج ولم نقارن بينها.',
    ],
    limits: [
      'لم نختبر أياً من هذه البرامج: المذكور هو ما يعلنه كل موقع. قبل الاختيار، مرّروا في العرض التطبيقي حالة حقيقية: منخرط انتهى اشتراكه يصل إلى المدخل، يدفع جزءاً، ثم يعود في الغد.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة في البرنامج.',
      'عدة مواقع لا تعرض عنواناً ولا اسم شركة. اسألوا من ينشر البرنامج، ومن يجيب عند العطل، وكيف تستعيدون بياناتكم.',
      'برامج النوادي والفرق، وتطبيقات التمارين، وبائعو البوابات دون برنامج، والقاعات نفسها غير مذكورين هنا.',
      'لا تشرح هذه الصفحة أي قاعدة تخص فتح قاعة أو البصمة أو صور المنخرطين أو الفوترة: اسألوا الجهة المختصة.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج لتسيير قاعة رياضية في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} حلول موثقة مع ما يعلنه كل موقع. والاختيار الصحيح يتوقف على المدخل (استقبال أو بوابة دوّارة)، وعلى حصصكم الجماعية، وعلى الاتصال لديكم، وعلى من يساعدكم عند العطل.`],
      ['ما هي البرامج التي تتحكم في باب أو بوابة دوّارة؟', `تعلن البرامج التالية تحكماً فعلياً في الدخول: ${joinAr(has('door'))}. ويكتب Almawarid أن هذه الوظيفة قيد التحضير. اسألوا عن العتاد المتوافق وعمّا يحدث عند انقطاع الكهرباء.`],
      ['هل يمكن مراقبة الدخول دون بوابة دوّارة؟', `نعم. تعرض البرامج التالية حالة الاشتراك عند الاستقبال حين يصل المنخرط: ${joinAr(has('entry'))}. ويقترح GymMaster أيضاً نسخاً دون بوابة.`],
      ['بطاقة أم بصمة أم وجه أم رمز QR؟', 'يعلن GYMEZ وGymMaster البطاقة والبصمة والوجه حسب العتاد المختار؛ ويعلن GYMEZ وBaramiji رمز QR؛ ويعلن Actiflex وDariaGym وSmart Gym تقنية RFID؛ ويعلن Rakiza بطاقة NFC. البطاقة يمكن إعارتها؛ والبصمة لا تُستبدل إن لم تُحفظ جيداً.'],
      ['ما هي البرامج التي تسيّر الحصص الجماعية؟', `تعلن البرامج التالية حصصاً جماعية: ${joinAr(has('classes'))}.`],
      ['هل يمكن فصل أوقات النساء عن أوقات الرجال؟', 'يكتب GYMEZ أنه يمكن فصل التسيير والأوقات. أما البقية فاسألوا عنها: لم يكن ذلك مكتوباً في الصفحات المقروءة.'],
      ['ما هي البرامج التي تتابع المنخرطين الذين لم يدفعوا كل المبلغ؟', `تعلن البرامج التالية متابعة المبالغ المتبقية: ${joinAr(has('debts'))}.`],
      ['ما هي البرامج التي تنبّه قبل انتهاء الاشتراك؟', `تعلن البرامج التالية تنبيهات أو تذكيراً: ${joinAr(has('alerts'))}. اسألوا من يستقبلها: الاستقبال أم المنخرط أم كلاهما، وعبر أي قناة.`],
      ['ما هي البرامج التي تتيح الدخول بالهاتف؟', `يعلن البرنامجان التاليان دخولاً للمنخرط ولمسؤول القاعة: ${joinAr(has('mobile'))}.`],
      ['هل يعمل البرنامج دون إنترنت؟', `يكتب ذلك بوضوح: ${joinAr(has('offline'))}. وبالنسبة إلى برنامج عبر الإنترنت، اسألوا ماذا يرى الاستقبال أثناء الانقطاع.`],
      ['هل يوجد برنامج قاعة رياضة بالعربية؟', `تذكر البرامج التالية استعمالاً بالعربية: ${joinAr(has('arabic'))}.`],
      ['أي برنامج لقاعة فيها مسبح؟', 'يُعرض DariaGym لقاعات الرياضة والمسابح، مع أساور مقاومة للماء. ويقترح Baramiji منصة منفصلة للمسابح.'],
      ['برنامج جاهز أم تطبيق على المقاس؟', 'البرنامج الجاهز يناسب قاعة تبيع اشتراكات عادية. والعمل على المقاس مبرَّر حين تريدون تطبيقكم الخاص لمنخرطيكم، أو لديكم عدة قاعات بقواعد مختلفة، أو تنشئون منصة لقاعات أخرى. ودليلنا يفصّل ما يجب أن يحتويه.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['إنشاء تطبيق لقاعة رياضة في الجزائر (دليل)', POST], ['برنامج نادٍ رياضي: الفرق والاستدعاءات والمباريات (دليل)', CLUB], ['تطبيقات iOS وأندرويد من Symloop', '/services/mobile/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['أجهزة الحضور والتحكم في الدخول في الجزائر', '/pointeuse-controle-acces-algerie/'], ['حلول الدفع الإلكتروني في الجزائر', '/solutions-paiement-en-ligne-algerie/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-salle-de-sport-algerie" content={CONTENT} items={GYM_SOFTWARE} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
