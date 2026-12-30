// /logiciels-cabinet-dentaire-algerie/ — source page: verified list of dental practice software offered
// in Algeria (FR / EN / AR). Data: src/data/sources/algeria-dental-software.js.
// Every count covers only the software checked against the criteria; Symloop is listed in addition and
// not counted. No prices, no legal or social-security rule, no medical advice.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { DENTAL_SOFTWARE, VERIFIED_ON } from '../data/sources/algeria-dental-software';

const DENTAL = '/blog/cabinet-dentaire-algerie-2027-patients-diaspora-ete-plan-de-traitement-a-distance-devis-radios-suivi/';
const PRACTICE = '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/';
const CHECKED = DENTAL_SOFTWARE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const ALL = names(CHECKED);

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', dental: 'Logiciel dédié aux dentistes', medical: 'Logiciel médical avec une page dentaire', suite: 'Suite de gestion avec une page dentaire' },
  en: { builder: 'Custom-built', dental: 'Software made for dentists', medical: 'Medical software with a dental page', suite: 'Management suite with a dental page' },
  ar: { builder: 'على المقاس', dental: 'برنامج مخصص لأطباء الأسنان', medical: 'برنامج طبي له صفحة لطب الأسنان', suite: 'حزمة تسيير لها صفحة لطب الأسنان' },
};
const FEATURE_LABELS = {
  fr: { custom: 'dossiers, agenda, devis et suivi des paiements selon votre façon de travailler', chart: 'schéma dentaire', plan: 'plan de traitement', quote: 'devis', xray: 'radios', ortho: 'orthodontie', lab: 'prothèses et laboratoire', presc: 'ordonnances', billing: 'paiements et facturation', instal: 'reste à payer', remind: 'rappels', booking: 'rendez-vous demandés en ligne', portal: 'accès pour le patient', stock: 'stock', stats: 'statistiques', roles: 'plusieurs praticiens ou rôles', backup: 'sauvegarde', ai: 'IA', offline: 'fonctionne hors ligne', arabic: 'en arabe', windows: 'Windows', web: 'en ligne', android: 'Android' },
  en: { custom: 'records, calendar, quotes and payment tracking built around the way you work', chart: 'dental chart', plan: 'treatment plan', quote: 'quotes', xray: 'X-rays', ortho: 'orthodontics', lab: 'prostheses and laboratory', presc: 'prescriptions', billing: 'payments and billing', instal: 'remaining balance', remind: 'reminders', booking: 'appointments requested online', portal: 'patient access', stock: 'stock', stats: 'statistics', roles: 'several practitioners or roles', backup: 'backup', ai: 'AI', offline: 'works offline', arabic: 'in Arabic', windows: 'Windows', web: 'online', android: 'Android' },
  ar: { custom: 'الملفات والرزنامة وعروض الأسعار ومتابعة الدفع حسب طريقة عملكم', chart: 'مخطط الأسنان', plan: 'خطة العلاج', quote: 'عروض الأسعار', xray: 'الأشعة', ortho: 'تقويم الأسنان', lab: 'التركيبات والمخبر', presc: 'الوصفات', billing: 'الدفع والفوترة', instal: 'المبلغ المتبقي', remind: 'التذكير', booking: 'طلب الموعد عبر الإنترنت', portal: 'دخول للمريض', stock: 'المخزون', stats: 'الإحصائيات', roles: 'عدة أطباء أو أدوار', backup: 'النسخ الاحتياطي', ai: 'الذكاء الاصطناعي', offline: 'يعمل دون اتصال', arabic: 'بالعربية', windows: 'Windows', web: 'عبر الإنترنت', android: 'Android' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} logiciels qui remplissent trois conditions le 24 décembre 2026 : le site s’ouvre ; une page visible s’adresse aux cabinets dentaires et nomme au moins deux fonctions ; l’éditeur affiche un lien avec l’Algérie, soit une adresse ou un numéro, soit une page écrite pour les cabinets algériens. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} products that meet three conditions on 24 December 2026: the site loads; a visible page addresses dental practices and names at least two functions; the publisher states a link to Algeria, either an address or phone number, or a page written for Algerian practices. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} برنامجاً تستوفي ثلاثة شروط في 24 ديسمبر 2026: الموقع يُفتح؛ وصفحة ظاهرة تتوجه إلى عيادات الأسنان وتذكر وظيفتين على الأقل؛ والناشر يذكر صلة بالجزائر: عنواناً أو رقم هاتف، أو صفحة مكتوبة للعيادات الجزائرية. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Logiciels de cabinet dentaire en Algérie 2027 : liste vérifiée de ${TOTAL} logiciels pour dentistes`,
    seoTitle: `Logiciel cabinet dentaire Algérie 2027 : ${TOTAL} logiciels pour dentistes vérifiés`,
    seoDescription: `Logiciels de cabinet dentaire en Algérie en 2027 : ${TOTAL} logiciels vérifiés avec les fonctions annoncées (schéma dentaire, devis, reste à payer, radios, prothèses, rappels, hors ligne ou en ligne). Vérifié le 24 décembre 2026.`,
    keywords: 'logiciel cabinet dentaire algérie, logiciel dentiste algérie, logiciel gestion cabinet dentaire algérie, logiciel dentaire algérie, schéma dentaire logiciel, برنامج تسيير عيادة أسنان الجزائر',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels de cabinet dentaire proposés en Algérie : ${join(ALL, 'et')}. Tous annoncent le dossier du patient, les rendez-vous et une démonstration ou un essai. Le tableau montre ce qui les distingue, du schéma dentaire au suivi des prothèses ; Symloop, qui publie cette page, y figure en plus et n’est pas comptée, les autres suivent par ordre alphabétique.`,
    byService: [['Schéma dentaire', 'chart'], ['Plan de traitement', 'plan'], ['Devis', 'quote'], ['Radios dans le dossier', 'xray'], ['Reste à payer', 'instal'], ['Prothèses et laboratoire', 'lab'], ['Orthodontie', 'ortho'], ['Rappels de rendez-vous', 'remind'], ['Rendez-vous demandés en ligne', 'booking'], ['Accès pour le patient', 'portal'], ['Stock', 'stock'], ['Fonctionne hors ligne', 'offline'], ['Windows', 'windows'], ['En ligne', 'web'], ['Android', 'android'], ['Utilisable en arabe', 'arabic'], ['IA', 'ai']],
    method: [
      'Nous avons cherché en français, en arabe et en anglais avec des mots simples : « logiciel cabinet dentaire Algérie », « logiciel dentiste Algérie », « logiciel dentaire Alger », « برنامج تسيير عيادة الأسنان الجزائر ». Nous avons ensuite lu la page de chaque logiciel le 24 décembre 2026.',
      'Un logiciel médical qui cite seulement les dentistes dans une liste de métiers n’est pas retenu : il faut une page qui leur est destinée. Un logiciel étranger sans lien affiché avec l’Algérie ne figure pas ici.',
      'Nous ne reprenons aucun prix, aucun nombre de clients, aucun témoignage, aucune promesse de conformité à une loi et aucun nom de personne. Le lien de chaque nom mène à la page lue.',
      'La liste ne classe personne : nous n’avons ni noté ni comparé ces logiciels.',
    ],
    limits: [
      'Nous n’avons installé aucun de ces logiciels : ce qui est indiqué est ce que chaque site annonce. Pendant l’essai, saisissez un vrai parcours : une couronne en quatre séances, un acompte, un prothésiste en retard et un patient qui change de rendez-vous.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister.',
      '« Rappels » recouvre des choses différentes : message envoyé tout seul, ou message préparé que l’accueil envoie. Faites-le montrer.',
      'Les logiciels vus seulement dans des petites annonces ou sur les réseaux sociaux ne figurent pas ici, faute d’une page de l’éditeur à lire. Les logiciels de conception de prothèses non plus.',
      'Cette page ne donne aucun conseil médical et n’explique aucune règle sur les données de santé ou la sécurité sociale : posez ces questions à l’organisme compétent.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de cabinet dentaire en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} logiciels vérifiés avec ce que chaque site annonce. Le bon choix dépend de votre connexion, du nombre de fauteuils, de la façon dont vos patients paient et de votre travail avec le prothésiste.`],
      ['Quels logiciels sont faits seulement pour les dentistes ?', `${join(kind('dental'), 'et')} s’adressent uniquement aux cabinets dentaires. ${join(kind('medical'), 'et')} sont des logiciels médicaux avec une page dentaire, et ${join(kind('suite'), 'et')} est une suite de gestion plus large.`],
      ['Quels logiciels ont un schéma dentaire ?', `${join(has('chart'), 'et')} annoncent un schéma dentaire ou un odontogramme. Vérifiez trois points : les dents de lait, l’historique par dent, et le passage de la dent au devis sans ressaisie.`],
      ['Quels logiciels fonctionnent sans Internet ?', `${join(has('offline'), 'et')} annoncent un fonctionnement hors ligne ; pour Almawarid, il s’agit de la version Windows. Demandez comment les données sont sauvegardées si l’ordinateur tombe en panne.`],
      ['Où sont gardées les données des patients ?', 'Dentisapp, NeoGestion et Prodents annoncent un hébergement en Algérie, DentiNext un hébergement en Europe, à Francfort. Cabinet Dentaire, Dental Intelligencia et EL ISRAE CSM annoncent des données gardées sur l’ordinateur du cabinet. Pour les autres, faites écrire le lieu dans le contrat.'],
      ['Quels logiciels suivent les paiements en plusieurs fois ?', `${join(has('instal'), 'et')} annoncent un suivi des versements ou du reste à payer. C’est souvent la première raison de quitter le cahier : une couronne ou un appareil se paie rarement en une fois.`],
      ['Quels logiciels gèrent les prothèses et le laboratoire ?', `${join(has('lab'), 'et')} annoncent un suivi du prothésiste ou du laboratoire. DentiNext et Dentisium le décrivent par étapes ou avec une fiche électronique ; MCM Systems ajoute une alerte de retard.`],
      ['Quels logiciels envoient des rappels de rendez-vous ?', `${join(has('remind'), 'et')} annoncent des rappels. Selon les pages lues, ils partent par WhatsApp, par SMS ou par e-mail. Prodents annonce une confirmation par SMS.`],
      ['Quels logiciels gardent les radios dans le dossier ?', `${join(has('xray'), 'et')} annoncent des radios dans le dossier du patient. EL ISRAE CSM et MCM Systems citent aussi le Cone Beam. Apportez un fichier de votre propre appareil pour l’essayer.`],
      ['Existe-t-il un logiciel dentaire en arabe ?', `${join(has('arabic'), 'et')} annoncent un logiciel utilisable en arabe et en français. dentdz et Donto ont un site en arabe : demandez si le logiciel l’est aussi.`],
      ['Y a-t-il un logiciel dentaire gratuit ?', `Les ${TOTAL} logiciels vérifiés annoncent un essai ou une démonstration, ce qui n’est pas la même chose qu’un logiciel gratuit. Nous n’affichons aucun prix. Avant de saisir vos patients, demandez comment vous récupérez vos données si vous arrêtez.`],
      ['Comment passer du papier ou d’un ancien logiciel à un nouveau ?', 'Commencez par les patients qui ont un traitement en cours ou un reste à payer, pas par toutes les armoires. Demandez une reprise d’essai sur vingt dossiers, puis vérifiez avec l’accueil les noms, les dates et les montants avant de basculer.'],
      ['Logiciel dentaire prêt à l’emploi ou sur mesure ?', 'Un cabinet d’un ou deux fauteuils trouve en général ce qu’il lui faut parmi les logiciels prêts à l’emploi. Le sur-mesure se justifie pour plusieurs cliniques, un laboratoire intégré, une application pour vos patients ou des liaisons avec vos autres outils. Symloop construit ces logiciels, avec un périmètre écrit avant de commencer et le code à votre nom.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Cabinet dentaire et patients de la diaspora : devis, radios et suivi à distance (guide)', DENTAL], ['Logiciel de gestion de cabinet médical : agenda, dossier, recettes (guide)', PRACTICE], ['Logiciels de cabinet médical et de clinique en Algérie', '/logiciels-cabinet-medical-algerie/'], ['Applications médicales en Algérie', '/applications-medicales-algerie/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Dental practice software in Algeria 2027: a verified list of ${TOTAL} products for dentists`,
    seoTitle: `Dental practice software Algeria 2027: ${TOTAL} verified products for dentists`,
    seoDescription: `Dental practice software in Algeria in 2027: ${TOTAL} verified products with the functions each states (dental chart, quotes, remaining balance, X-rays, prostheses, reminders, offline or online). Verified on 24 December 2026.`,
    keywords: 'dental software algeria, dental practice software algeria, dental clinic management software algeria, dentist software algeria, dental chart software',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} dental practice software products offered in Algeria: ${join(ALL, 'and')}. All of them state patient records, appointments and a demo or trial. The table shows what sets them apart, from the dental chart to prosthesis tracking; Symloop, which publishes this page, is listed in addition and not counted, and the others follow in alphabetical order.`,
    byService: [['Dental chart', 'chart'], ['Treatment plan', 'plan'], ['Quotes', 'quote'], ['X-rays in the file', 'xray'], ['Remaining balance', 'instal'], ['Prostheses and laboratory', 'lab'], ['Orthodontics', 'ortho'], ['Appointment reminders', 'remind'], ['Appointments requested online', 'booking'], ['Patient access', 'portal'], ['Stock', 'stock'], ['Works offline', 'offline'], ['Windows', 'windows'], ['Online', 'web'], ['Android', 'android'], ['Usable in Arabic', 'arabic'], ['AI', 'ai']],
    method: [
      'We searched in French, Arabic and English with simple words such as “logiciel cabinet dentaire Algérie”, “logiciel dentiste Algérie”, “برنامج تسيير عيادة الأسنان الجزائر” and “dental software Algeria”. We then read each product’s page on 24 December 2026.',
      'Medical software that only names dentists in a list of professions is not kept: a page addressed to them is needed. Foreign software with no stated link to Algeria is not here.',
      'We report no prices, no customer counts, no testimonials, no promise of compliance with a law and no person’s name. Each name links to the page read.',
      'The list ranks nobody: we have neither scored nor compared these products.',
    ],
    limits: [
      'We installed none of these products: what is shown is what each site states. During the trial, enter a real case: a crown over four visits, a deposit, a late prosthetist and a patient who moves an appointment.',
      'A function missing from the table was not written on the pages read; it may still exist.',
      '“Reminders” covers different things: a message sent by itself, or a prepared message that reception sends. Ask to see it.',
      'Software seen only in classified ads or on social networks is not here, because there was no publisher’s page to read. Neither is prosthesis design software.',
      'This page gives no medical advice and explains no rule on health data or social security: put those questions to the relevant body.',
    ],
    fix: 'Something is wrong, or your software is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best dental practice software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified products with what each site states. The right choice depends on your connection, the number of chairs, the way your patients pay and your work with the prosthetist.`],
      ['Which products are made only for dentists?', `${join(kind('dental'), 'and')} address dental practices only. ${join(kind('medical'), 'and')} are medical software with a dental page, and ${join(kind('suite'), 'and')} is a wider management suite.`],
      ['Which products have a dental chart?', `${join(has('chart'), 'and')} state a dental chart or odontogram. Check three points: milk teeth, the history of each tooth, and going from the tooth to the quote without typing again.`],
      ['Which products work without internet?', `${join(has('offline'), 'and')} state offline use; for Almawarid, this is the Windows version. Ask how the data is backed up if the computer fails.`],
      ['Where is patient data kept?', 'Dentisapp, NeoGestion and Prodents state hosting in Algeria; DentiNext states hosting in Europe, in Frankfurt. Cabinet Dentaire, Dental Intelligencia and EL ISRAE CSM state that data is kept on the practice’s computer. For the others, have the location written in the contract.'],
      ['Which products track payments made in several parts?', `${join(has('instal'), 'and')} state that they track instalments or the remaining balance. It is often the first reason to leave the notebook: a crown or a brace is rarely paid in one go.`],
      ['Which products handle prostheses and the laboratory?', `${join(has('lab'), 'and')} state tracking of the prosthetist or the laboratory. DentiNext and Dentisium describe it by steps or with an electronic work order; MCM Systems adds a delay alert.`],
      ['Which products send appointment reminders?', `${join(has('remind'), 'and')} state reminders. According to the pages read, they go out by WhatsApp, SMS or email. Prodents states confirmation by SMS.`],
      ['Which products keep X-rays in the file?', `${join(has('xray'), 'and')} state X-rays in the patient’s file. EL ISRAE CSM and MCM Systems also name cone beam. Bring a file from your own machine to try it.`],
      ['Is there dental software in Arabic?', `${join(has('arabic'), 'and')} state software usable in Arabic and French. dentdz and Donto have a website in Arabic: ask whether the software is too.`],
      ['Is there free dental software?', `The ${TOTAL} verified products state a trial or a demo, which is not the same as free software. We show no price. Before entering your patients, ask how you get your data back if you stop.`],
      ['How do I move from paper or older software to a new one?', 'Start with patients who have treatment under way or a balance to pay, not with every cabinet. Ask for a trial transfer of twenty files, then check names, dates and amounts with reception before switching.'],
      ['Ready-made or custom dental software?', 'A practice with one or two chairs usually finds what it needs among ready-made products. Custom work is justified for several clinics, an in-house laboratory, an app for your patients or connections to your other tools. Symloop builds this software, with a written scope before starting and the code in your name.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page describing your software. Listing is free.'],
    ],
    related: [['Dental practice and patients from abroad: quotes, X-rays and remote follow-up (guide)', DENTAL], ['Medical practice software: calendar, records, daily takings (guide)', PRACTICE], ['Medical practice and clinic software in Algeria', '/logiciels-cabinet-medical-algerie/'], ['Medical apps in Algeria', '/applications-medicales-algerie/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برامج تسيير عيادات الأسنان في الجزائر 2027: قائمة موثقة من ${TOTAL} برنامجاً لأطباء الأسنان`,
    seoTitle: `برنامج عيادة أسنان في الجزائر 2027: ${TOTAL} برنامجاً موثقاً لأطباء الأسنان`,
    seoDescription: `برامج تسيير عيادات الأسنان في الجزائر سنة 2027: ${TOTAL} برنامجاً موثقاً مع الوظائف المعلنة (مخطط الأسنان، عروض الأسعار، المبلغ المتبقي، الأشعة، التركيبات، التذكير، دون اتصال أو عبر الإنترنت). تم التحقق في 24 ديسمبر 2026.`,
    keywords: 'برنامج تسيير عيادة أسنان الجزائر, برنامج عيادة أسنان, برنامج طبيب أسنان, برنامج إدارة عيادة أسنان, مخطط الأسنان',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برنامجاً لتسيير عيادات الأسنان معروضة في الجزائر: ${joinAr(ALL)}. وتعلن كلها ملف المريض والمواعيد وعرضاً توضيحياً أو تجربة. ويبيّن الجدول ما يميّز بعضها عن بعض، من مخطط الأسنان إلى متابعة التركيبات؛ وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة، والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['مخطط الأسنان', 'chart'], ['خطة العلاج', 'plan'], ['عروض الأسعار', 'quote'], ['الأشعة في الملف', 'xray'], ['المبلغ المتبقي', 'instal'], ['التركيبات والمخبر', 'lab'], ['تقويم الأسنان', 'ortho'], ['التذكير بالمواعيد', 'remind'], ['طلب الموعد عبر الإنترنت', 'booking'], ['دخول للمريض', 'portal'], ['المخزون', 'stock'], ['يعمل دون اتصال', 'offline'], ['Windows', 'windows'], ['عبر الإنترنت', 'web'], ['Android', 'android'], ['يُستعمل بالعربية', 'arabic'], ['الذكاء الاصطناعي', 'ai']],
    method: [
      'بحثنا بالفرنسية والعربية والإنجليزية بكلمات بسيطة مثل «برنامج تسيير عيادة الأسنان الجزائر» و«logiciel cabinet dentaire Algérie» و«dental software Algeria». ثم قرأنا صفحة كل برنامج في 24 ديسمبر 2026.',
      'البرنامج الطبي الذي يكتفي بذكر أطباء الأسنان ضمن قائمة مهن لا يُدرج: لا بد من صفحة موجّهة إليهم. والبرنامج الأجنبي الذي لا يذكر صلة بالجزائر غير مذكور هنا.',
      'لا ننقل أي سعر، ولا عدد زبائن، ولا شهادات، ولا وعداً بالمطابقة لقانون، ولا اسم أي شخص. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
      'القائمة لا تصنّف أحداً: لم ننقّط هذه البرامج ولم نقارن بينها.',
    ],
    limits: [
      'لم نثبّت أياً من هذه البرامج: المذكور هو ما يعلنه كل موقع. أثناء التجربة، أدخلوا حالة حقيقية: تاج على أربع حصص، ودفعة مسبقة، وصانع أسنان متأخر، ومريض يغيّر موعده.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة.',
      'كلمة «التذكير» تشمل أشياء مختلفة: رسالة تُرسل وحدها، أو رسالة جاهزة يرسلها الاستقبال. اطلبوا رؤية ذلك.',
      'البرامج التي لا تظهر إلا في الإعلانات المبوّبة أو على شبكات التواصل غير مذكورة هنا، لعدم وجود صفحة للناشر تُقرأ. وكذلك برامج تصميم التركيبات.',
      'لا تقدّم هذه الصفحة أي نصيحة طبية ولا تشرح أي قاعدة تخص البيانات الصحية أو الضمان الاجتماعي: اطرحوا هذه الأسئلة على الجهة المختصة.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج لعيادة أسنان في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} برنامجاً موثقاً مع ما يعلنه كل موقع. والاختيار الصحيح يتوقف على اتصالكم بالإنترنت، وعدد الكراسي، وطريقة دفع مرضاكم، وعملكم مع صانع الأسنان.`],
      ['ما هي البرامج المخصصة لأطباء الأسنان وحدهم؟', `تتوجه البرامج التالية إلى عيادات الأسنان فقط: ${joinAr(kind('dental'))}. أما البرامج الطبية التي لها صفحة لطب الأسنان فهي: ${joinAr(kind('medical'))}. و${joinAr(kind('suite'))} حزمة تسيير أوسع.`],
      ['ما هي البرامج التي تحتوي على مخطط أسنان؟', `تعلن البرامج التالية مخطط أسنان: ${joinAr(has('chart'))}. تحققوا من ثلاث نقاط: الأسنان اللبنية، وتاريخ كل سن، والانتقال من السن إلى عرض الأسعار دون إعادة الكتابة.`],
      ['ما هي البرامج التي تعمل دون إنترنت؟', `تعلن البرامج التالية العمل دون اتصال: ${joinAr(has('offline'))}؛ وبالنسبة إلى Almawarid يتعلق الأمر بنسخة Windows. اسألوا كيف تُحفظ البيانات احتياطياً إذا تعطّل الحاسوب.`],
      ['أين تُحفظ بيانات المرضى؟', 'تعلن Dentisapp وNeoGestion وProdents استضافة في الجزائر، ويعلن DentiNext استضافة في أوروبا، في فرانكفورت. وتعلن Cabinet Dentaire وDental Intelligencia وEL ISRAE CSM بقاء البيانات على حاسوب العيادة. أما البقية فاطلبوا كتابة المكان في العقد.'],
      ['ما هي البرامج التي تتابع الدفع على عدة مرات؟', `تعلن البرامج التالية متابعة الدفعات أو المبلغ المتبقي: ${joinAr(has('instal'))}. وهذا غالباً أول سبب لترك الدفتر: فالتاج أو جهاز التقويم نادراً ما يُدفع مرة واحدة.`],
      ['ما هي البرامج التي تتابع التركيبات والمخبر؟', `تعلن البرامج التالية متابعة صانع الأسنان أو المخبر: ${joinAr(has('lab'))}. يصفها DentiNext وDentisium على مراحل أو ببطاقة إلكترونية؛ ويضيف MCM Systems تنبيهاً عند التأخر.`],
      ['ما هي البرامج التي ترسل تذكيراً بالمواعيد؟', `تعلن البرامج التالية التذكير: ${joinAr(has('remind'))}. وحسب الصفحات المقروءة، يُرسل عبر WhatsApp أو SMS أو البريد الإلكتروني. ويعلن Prodents تأكيداً عبر SMS.`],
      ['ما هي البرامج التي تحفظ الأشعة في الملف؟', `تعلن البرامج التالية وجود الأشعة في ملف المريض: ${joinAr(has('xray'))}. ويذكر EL ISRAE CSM وMCM Systems أيضاً Cone Beam. أحضروا ملفاً من جهازكم لتجربته.`],
      ['هل يوجد برنامج أسنان بالعربية؟', `تعلن البرامج التالية استعمالاً بالعربية والفرنسية: ${joinAr(has('arabic'))}. ولكل من dentdz وDonto موقع بالعربية: اسألوا هل البرنامج كذلك.`],
      ['هل يوجد برنامج أسنان مجاني؟', `تعلن البرامج الـ${TOTAL} الموثقة تجربة أو عرضاً توضيحياً، وهذا ليس برنامجاً مجانياً. لا نعرض أي سعر. وقبل إدخال مرضاكم، اسألوا كيف تسترجعون بياناتكم إذا توقفتم.`],
      ['كيف أنتقل من الورق أو من برنامج قديم إلى برنامج جديد؟', 'ابدؤوا بالمرضى الذين لديهم علاج جارٍ أو مبلغ متبقٍّ، لا بكل الخزائن. اطلبوا نقلاً تجريبياً لعشرين ملفاً، ثم راجعوا مع الاستقبال الأسماء والتواريخ والمبالغ قبل الانتقال.'],
      ['برنامج أسنان جاهز أم على المقاس؟', 'العيادة ذات الكرسي أو الكرسيين تجد عادةً ما تحتاجه بين البرامج الجاهزة. والعمل على المقاس مبرَّر لعدة عيادات، أو لمخبر داخلي، أو لتطبيق خاص بمرضاكم، أو للربط بأدواتكم الأخرى. تبني Symloop هذه البرمجيات، بنطاق مكتوب قبل البدء والكود باسمكم.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['عيادة الأسنان ومرضى الجالية: عروض الأسعار والأشعة والمتابعة عن بُعد (دليل)', DENTAL], ['برنامج تسيير العيادة الطبية: الرزنامة والملف ومداخيل اليوم (دليل)', PRACTICE], ['برامج العيادات الطبية في الجزائر', '/logiciels-cabinet-medical-algerie/'], ['التطبيقات الطبية في الجزائر', '/applications-medicales-algerie/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-cabinet-dentaire-algerie" content={CONTENT} items={DENTAL_SOFTWARE} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
