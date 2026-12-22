// /applications-medicales-algerie/ — source page: verified list of health apps for patients in
// Algeria (find a doctor and book, consultation at a distance, care at home, medicines and
// pharmacies), FR / EN / AR. Data: src/data/sources/algeria-health-apps.js.
// Every count covers only the apps checked against the three criteria; Symloop is listed in
// addition and not counted. No prices, no counts, no ratings, no medical or legal statement.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { HEALTH_APPS, UNDATED, VERIFIED_ON } from '../data/sources/algeria-health-apps';

const BOOKING_POST = '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/';
const CABINET_POST = '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/';
const CHECKED = HEALTH_APPS.filter((x) => !x.self).sort((a, b) => a.name.localeCompare(b.name));
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (k) => names(CHECKED.filter((x) => x.focus === k));
const ALL = names(CHECKED);
const BOOK = has('booking');
const SEARCH = has('search');
const TELE = has('teleconsult');
const HOME = has('home');
const LAB = has('lab');
const PHARMACY = has('pharmacy');
const MEDS = has('medicines');
const RECORDS = has('records');
const ANDROID = has('android');
const IOS = has('ios');
const DOCTORS = kind('doctors');
const ONLINE = kind('online');
const HOMECARE = kind('home');
const MEDICINES = kind('medicines');

const KIND_LABELS = {
  fr: { builder: 'Construit des applications à la commande', doctors: 'Trouver un médecin et prendre rendez-vous', online: 'Séances psychologiques à distance', home: 'Soins et analyses à domicile', medicines: 'Médicaments et pharmacies', followup: 'Suivi d’une maladie avec son médecin' },
  en: { builder: 'Builds apps to order', doctors: 'Find a doctor and book an appointment', online: 'Psychological sessions at a distance', home: 'Care and lab tests at home', medicines: 'Medicines and pharmacies', followup: 'Follow-up of a condition with your doctor' },
  ar: { builder: 'تبني التطبيقات حسب الطلب', doctors: 'إيجاد طبيب وحجز موعد', online: 'جلسات نفسية عن بعد', home: 'العلاج والتحاليل في المنزل', medicines: 'الأدوية والصيدليات', followup: 'متابعة مرض مع الطبيب' },
};
const FEATURE_LABELS = {
  fr: { builds: 'construit des applications iOS et Android et des plateformes web', booking: 'rendez-vous en ligne', search: 'recherche par spécialité et wilaya ou ville', teleconsult: 'consultation à distance', home: 'soins à domicile', lab: 'analyses ou laboratoires', pharmacy: 'pharmacies', medicines: 'médicaments', records: 'documents médicaux', queue: 'file d’attente à distance', reminders: 'rappels', followup: 'suivi partagé avec le médecin', android: 'Android', ios: 'iPhone' },
  en: { builds: 'builds iOS and Android apps and web platforms', booking: 'online appointments', search: 'search by specialty and wilaya or city', teleconsult: 'consultation at a distance', home: 'care at home', lab: 'lab tests or laboratories', pharmacy: 'pharmacies', medicines: 'medicines', records: 'medical documents', queue: 'queue at a distance', reminders: 'reminders', followup: 'follow-up shared with the doctor', android: 'Android', ios: 'iPhone' },
  ar: { builds: 'تبني تطبيقات iOS و Android ومنصات ويب', booking: 'مواعيد عبر الإنترنت', search: 'بحث حسب التخصص والولاية أو المدينة', teleconsult: 'استشارة عن بعد', home: 'علاج في المنزل', lab: 'تحاليل أو مخابر', pharmacy: 'صيدليات', medicines: 'أدوية', records: 'وثائق طبية', queue: 'طابور عن بعد', reminders: 'تذكيرات', followup: 'متابعة مشتركة مع الطبيب', android: 'Android', ios: 'iPhone' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} applications qui remplissent trois conditions le 23 décembre 2026 : le site de l’application, ou sa fiche Google Play ou App Store, s’ouvre ; cette page présente d’abord l’application comme un service de santé pour les patients en Algérie (trouver un médecin ou prendre rendez-vous, consultation à distance, soins à domicile, médicaments ou pharmacies) et indique un lien avec l’Algérie ; une date d’activité en 2026 se lit (mise à jour de l’application ou publication datée), et pas seulement l’année du pied de page. Symloop, qui publie cette page, y figure en plus : elle construit de telles applications à la commande et n’est pas comptée.`,
  en: `We keep ${TOTAL} apps that meet three conditions on 23 December 2026: the app’s site, or its Google Play or App Store page, loads; that page presents the app first as a health service for patients in Algeria (finding a doctor or booking an appointment, consultation at a distance, care at home, medicines or pharmacies) and states a link with Algeria; a 2026 activity date can be read (app update or dated post), not just a footer year. Symloop, which publishes this page, is listed in addition: it builds such apps to order and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} تطبيقات تستوفي ثلاثة شروط في 23 ديسمبر 2026: موقع التطبيق أو صفحته على Google Play أو App Store يُفتح؛ وهذه الصفحة تقدّم التطبيق أولاً كخدمة صحية للمرضى في الجزائر (إيجاد طبيب أو حجز موعد، استشارة عن بعد، علاج في المنزل، أدوية أو صيدليات) وتذكر صلة بالجزائر؛ ويمكن قراءة تاريخ نشاط في 2026 (تحديث للتطبيق أو منشور مؤرَّخ) لا مجرد سنة أسفل الصفحة. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني مثل هذه التطبيقات حسب الطلب وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Meilleures applications médicales en Algérie 2027 : liste vérifiée de ${TOTAL} applications`,
    seoTitle: `Application médicale Algérie 2027 : ${TOTAL} applications vérifiées (rendez-vous médecin, téléconsultation)`,
    seoDescription: `Applications médicales en Algérie en 2027 : ${TOTAL} applications vérifiées pour trouver un médecin et prendre rendez-vous en ligne, consulter à distance, recevoir des soins à domicile, chercher un médicament ou une pharmacie, avec Android et iOS. Vérifié le 23 décembre 2026.`,
    keywords: 'application médicale algérie, application médecin algérie, application rendez-vous médecin algérie, rdv médecin algérie, médecin en ligne algérie, téléconsultation algérie, télémédecine algérie, تطبيق طبي الجزائر, حجز موعد طبيب الجزائر',
    colCompany: 'Application', colDoes: 'Ce qu’elle propose', colFact: 'Ce qu’en dit son site ou sa fiche', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} applications médicales pour les patients en Algérie : ${join(ALL, 'et')}. ${join(DOCTORS, 'et')} servent à trouver un médecin et à prendre rendez-vous, ${join(ONLINE, 'et')} propose des séances psychologiques à distance, ${join(HOMECARE, 'et')} des soins et des analyses à domicile et ${join(MEDICINES, 'et')} la recherche de médicaments et de pharmacies ; la téléconsultation est annoncée par ${join(TELE, 'et')}. Chacune a un site ou une fiche de store qui s’ouvre, une présentation comme service de santé pour les patients en Algérie et une date d’activité en 2026 ; Symloop, qui publie cette page, y figure en plus et n’est pas comptée, les autres suivent par ordre alphabétique.`,
    byService: [['Rendez-vous en ligne', 'booking'], ['Recherche par spécialité et wilaya ou ville', 'search'], ['Consultation à distance (téléconsultation)', 'teleconsult'], ['Soins à domicile', 'home'], ['Analyses ou laboratoires', 'lab'], ['Pharmacies', 'pharmacy'], ['Médicaments', 'medicines'], ['Documents médicaux dans l’application', 'records'], ['Android', 'android'], ['iPhone (iOS)', 'ios']],
    method: [
      'Nous avons cherché avec des mots simples : « application médicale algérie », « application médecin algérie », « application rendez-vous médecin algérie », « rdv médecin algérie », « médecin en ligne algérie », « téléconsultation algérie », « télémédecine algérie », « تطبيق طبي الجزائر », « حجز موعد طبيب الجزائر », « استشارة طبية عن بعد الجزائر », ainsi que la pharmacie et les analyses, sur le web et dans l’App Store pour l’Algérie. Nous avons aussi revérifié les trois applications de santé de notre liste des sites de réservation en ligne. Le lien de chaque nom mène au site ou à la fiche lus le 23 décembre 2026.',
      'La date d’activité est celle de la dernière version de l’application, lue sur sa fiche App Store et dans les données publiques de l’App Store pour l’Algérie, qui donnent l’année. Les fiches Google Play ne se sont pas ouvertes à notre outil de lecture ce jour-là : Android est indiqué quand le site de l’application renvoie vers Google Play ou annonce une version Android.',
      'Nous ne reprenons ni prix, ni nombre d’utilisateurs, de téléchargements ou de médecins, ni note, ni nom de personne. Le mot « meilleures » du titre renvoie à ces critères publiés : la liste ne classe personne, et nous n’avons ni noté ni comparé ces applications.',
    ],
    limits: [
      'Nous n’avons pris aucun rendez-vous ni aucune consultation : ce qui est indiqué est ce que chaque application annonce. Cette page ne juge ni la qualité des soins, ni la disponibilité des médecins, ni la façon dont une application traite les données de santé, et elle ne décrit aucun statut légal ou réglementaire. Posez ces questions à l’application et à votre médecin.',
      'Une fonction absente du tableau n’était pas écrite sur la page lue ; elle peut exister dans l’application. Une ville « non indiquée » veut dire que la page lue n’en donne pas.',
      `Ne pas figurer ici ne veut pas dire qu’une application n’existe pas. Pour ${join(UNDATED, 'et')}, nous n’avons pas pu lire de date d’activité en 2026 : leur fiche Google Play ne s’est pas ouverte à notre outil, et nous n’avons trouvé ni fiche App Store ni publication datée ; elles ne sont pas comptées. Les applications de réservation générales qui listent aussi des cliniques, comme Maw3id, figurent dans notre liste des sites de réservation en ligne ; les logiciels réservés aux cabinets figurent dans notre liste des logiciels de cabinet médical.`,
      'Pour corriger une entrée ou ajouter une application, écrivez-nous depuis notre page contact (symloop.com/contact/) ou à l’adresse ci-dessous, avec le lien de la page qui la décrit.',
    ],
    fix: 'Une information est fausse, ou votre application manque ? Écrivez-nous avec le lien de son site ou de sa fiche de store, nous corrigeons :',
    faq: [
      ['Quelle application pour prendre rendez-vous chez un médecin en ligne en Algérie ?', `${join(BOOK, 'et')} annoncent la prise de rendez-vous en ligne ; ${join(SEARCH, 'et')} permettent aussi de chercher un médecin par spécialité et par wilaya ou ville. Vérifiez dans l’application que le médecin choisi accepte les rendez-vous en ligne.`],
      ['Peut-on consulter un médecin en ligne en Algérie (téléconsultation) ?', `${join(TELE, 'et')} annoncent une consultation à distance, par vidéo, audio ou texte selon l’application. Cette page ne dit rien du cadre de la télémédecine ni de la qualité des consultations : posez vos questions à l’application.`],
      ['Quelles applications médicales sont sur Android et sur iPhone ?', `Android : ${join(ANDROID, 'et')} ; iPhone (iOS) : ${join(IOS, 'et')}, selon le site ou la fiche lus.`],
      ['Où chercher un médicament ou une pharmacie de garde en Algérie ?', `${join(MEDS, 'et')} annoncent la recherche ou l’information sur les médicaments ; ${join(PHARMACY, 'et')} la recherche de pharmacies.`],
      ['Peut-on faire des analyses ou recevoir des soins à domicile ?', `${join(HOME, 'et')} annonce des soins à domicile ; ${join(LAB, 'et')} citent les analyses ou les laboratoires. ${join(RECORDS, 'et')} gardent aussi des documents médicaux dans l’application.`],
      ['Quelle est la meilleure application médicale en Algérie ?', `Il n’existe pas de classement indépendant, et cette liste n’en est pas un. Elle présente ${TOTAL} applications vérifiées avec ce que chacune annonce. Le bon choix dépend de ce dont vous avez besoin (rendez-vous, consultation à distance, soins à domicile, médicaments), de votre wilaya et de votre téléphone.`],
      ['Qui peut créer une application médicale ou de téléconsultation en Algérie ?', 'Il faut un agenda qui ne donne jamais deux fois le même créneau, des rappels, un compte pour chaque praticien, la consultation vidéo si elle est prévue, des droits qui décident qui voit quoi dans le dossier du patient, et une application iOS et Android. Symloop, qui publie cette page, construit de telles applications à la commande, avec un périmètre écrit avant de commencer, le code et les comptes au nom du client et une démonstration toutes les deux semaines. Nos guides sur la réservation sans double créneau et sur le logiciel de cabinet médical détaillent ces choix.'],
      ['Comment ajouter mon application à cette liste ?', 'Écrivez à contact@symloop.com avec le lien du site ou de la fiche de store de votre application. L’inscription est gratuite.'],
    ],
    related: [['Applications mobiles par Symloop', '/services/mobile/'], ['Réservation en ligne : jamais deux fois le même créneau (guide)', BOOKING_POST], ['Logiciel de cabinet médical : agenda, dossier patient, ordonnances (guide)', CABINET_POST], ['Sites de réservation en ligne en Algérie', '/sites-reservation-en-ligne-algerie/'], ['Logiciels de cabinet médical en Algérie', '/logiciels-cabinet-medical-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Best medical apps in Algeria 2027: a verified list of ${TOTAL} apps`,
    seoTitle: `Medical apps in Algeria 2027: ${TOTAL} verified apps (doctor appointments, teleconsultation)`,
    seoDescription: `Medical apps in Algeria in 2027: ${TOTAL} verified apps to find a doctor and book an appointment online, consult at a distance, get care at home, search for a medicine or a pharmacy, on Android and iOS. Verified on 23 December 2026.`,
    keywords: 'medical app algeria, doctor app algeria, doctor appointment app algeria, online doctor algeria, teleconsultation algeria, telemedicine algeria, application médicale algérie, rdv médecin algérie',
    colCompany: 'App', colDoes: 'What it offers', colFact: 'What its site or store page says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} medical apps for patients in Algeria: ${join(ALL, 'and')}. ${join(DOCTORS, 'and')} are for finding a doctor and booking an appointment, ${join(ONLINE, 'and')} offers psychological sessions at a distance, ${join(HOMECARE, 'and')} care and lab tests at home and ${join(MEDICINES, 'and')} medicine and pharmacy search; teleconsultation is announced by ${join(TELE, 'and')}. Each has a site or store page that loads, presents itself as a health service for patients in Algeria and shows a 2026 activity date; Symloop, which publishes this page, is listed in addition and not counted, and the others follow in alphabetical order.`,
    byService: [['Online appointments', 'booking'], ['Search by specialty and wilaya or city', 'search'], ['Consultation at a distance (teleconsultation)', 'teleconsult'], ['Care at home', 'home'], ['Lab tests or laboratories', 'lab'], ['Pharmacies', 'pharmacy'], ['Medicines', 'medicines'], ['Medical documents in the app', 'records'], ['Android', 'android'], ['iPhone (iOS)', 'ios']],
    method: [
      'We searched with simple words such as “application médicale algérie”, “application médecin algérie”, “application rendez-vous médecin algérie”, “rdv médecin algérie”, “médecin en ligne algérie”, “téléconsultation algérie” and “télémédecine algérie”, the same in Arabic, and for pharmacies and lab tests, on the web and in the App Store for Algeria. We also rechecked the three health apps of our online booking list. Each name links to the site or store page read on 23 December 2026.',
      'The activity date is that of the app’s latest version, read on its App Store page and in the App Store’s public data for Algeria, which gives the year. Google Play pages did not open for our reading tool that day: Android is shown when the app’s site links to Google Play or announces an Android version.',
      'We report no prices, no number of users, downloads or doctors, no ratings and no names of people. The word “best” in the title refers to these published criteria: the list ranks nobody, and we have neither scored nor compared these apps.',
    ],
    limits: [
      'We booked no appointment and had no consultation: what is shown is what each app announces. This page does not judge the quality of care, the availability of doctors or how an app handles health data, and it describes no legal or regulatory status. Ask the app and your doctor.',
      'A feature missing from the table was not written on the page read; it may exist in the app. A city “not stated” means the page read gives none.',
      `Not being listed here does not mean an app does not exist. For ${join(UNDATED, 'and')}, we could not read a 2026 activity date: their Google Play page did not open for our tool, and we found neither an App Store page nor a dated post; they are not counted. General booking apps that also list clinics, such as Maw3id, are in our list of online booking sites; software reserved for practices is in our list of medical practice software.`,
      'To correct an entry or add an app, write to us from our contact page (symloop.com/contact/) or at the address below, with the link to the page describing it.',
    ],
    fix: 'Something is wrong, or your app is missing? Write to us with the link to its site or store page, and we correct it:',
    faq: [
      ['Which app can I use to book a doctor’s appointment online in Algeria?', `${join(BOOK, 'and')} announce online appointments; ${join(SEARCH, 'and')} also let you search for a doctor by specialty and by wilaya or city. Check in the app that the doctor you choose accepts online appointments.`],
      ['Can I see a doctor online in Algeria (teleconsultation)?', `${join(TELE, 'and')} announce consultation at a distance, by video, audio or text depending on the app. This page says nothing about the framework of telemedicine or the quality of consultations: ask the app.`],
      ['Which medical apps are on Android and on iPhone?', `Android: ${join(ANDROID, 'and')}; iPhone (iOS): ${join(IOS, 'and')}, according to the site or store page read.`],
      ['Where can I search for a medicine or an on-duty pharmacy in Algeria?', `${join(MEDS, 'and')} announce medicine search or information; ${join(PHARMACY, 'and')} pharmacy search.`],
      ['Can I get lab tests or care at home?', `${join(HOME, 'and')} announces care at home; ${join(LAB, 'and')} mention lab tests or laboratories. ${join(RECORDS, 'and')} also keep medical documents in the app.`],
      ['What is the best medical app in Algeria?', `There is no independent ranking, and this list is not one. It presents ${TOTAL} verified apps with what each announces. The right choice depends on what you need (appointment, consultation at a distance, care at home, medicines), your wilaya and your phone.`],
      ['Who can build a medical or teleconsultation app in Algeria?', 'You need a calendar that never gives the same slot twice, reminders, an account for each practitioner, video consultation if it is planned, permissions that decide who sees what in the patient’s file, and an iOS and Android app. Symloop, which publishes this page, builds such apps to order, with a written scope before starting, code and accounts in the client’s name and a demo every two weeks. Our guides on booking without double slots and on medical practice software detail these choices.'],
      ['How do I add my app to this list?', 'Write to contact@symloop.com with the link to your app’s site or store page. Listing is free.'],
    ],
    related: [['Mobile apps by Symloop', '/services/mobile/'], ['Online booking: never the same slot twice (guide)', BOOKING_POST], ['Medical practice software: calendar, patient file, prescriptions (guide)', CABINET_POST], ['Online booking sites in Algeria', '/sites-reservation-en-ligne-algerie/'], ['Medical practice software in Algeria', '/logiciels-cabinet-medical-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `أفضل التطبيقات الطبية في الجزائر 2027: قائمة موثقة من ${TOTAL} تطبيقات`,
    seoTitle: `تطبيق طبي الجزائر 2027: ${TOTAL} تطبيقات موثقة (حجز موعد طبيب، استشارة عن بعد)`,
    seoDescription: `التطبيقات الطبية في الجزائر سنة 2027: ${TOTAL} تطبيقات موثقة لإيجاد طبيب وحجز موعد عبر الإنترنت، والاستشارة عن بعد، والعلاج في المنزل، والبحث عن دواء أو صيدلية، على Android و iOS. تم التحقق في 23 ديسمبر 2026.`,
    keywords: 'تطبيق طبي الجزائر, حجز موعد طبيب الجزائر, استشارة طبية عن بعد الجزائر, طبيب عبر الإنترنت الجزائر, تطبيق طبيب الجزائر, application médicale algérie, téléconsultation algérie',
    colCompany: 'التطبيق', colDoes: 'ما يقدّمه', colFact: 'ما يقوله موقعه أو صفحته', countLabel: 'مدخلات (مع Symloop)',
    lead: `تحققنا من ${TOTAL} تطبيقات طبية للمرضى في الجزائر: ${joinAr(ALL)}. تُستعمل ${joinAr(DOCTORS)} لإيجاد طبيب وحجز موعد، ويقدّم ${joinAr(ONLINE)} جلسات نفسية عن بعد، و${joinAr(HOMECARE)} العلاج والتحاليل في المنزل، و${joinAr(MEDICINES)} البحث عن الأدوية والصيدليات؛ وتعلن الاستشارة عن بعد ${joinAr(TELE)}. لكل واحد موقع أو صفحة في متجر تُفتح، ويقدّم نفسه كخدمة صحية للمرضى في الجزائر، ويُظهر تاريخ نشاط في 2026؛ وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وغير محسوبة، والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['مواعيد عبر الإنترنت', 'booking'], ['بحث حسب التخصص والولاية أو المدينة', 'search'], ['استشارة عن بعد', 'teleconsult'], ['علاج في المنزل', 'home'], ['تحاليل أو مخابر', 'lab'], ['صيدليات', 'pharmacy'], ['أدوية', 'medicines'], ['وثائق طبية داخل التطبيق', 'records'], ['Android', 'android'], ['iPhone (iOS)', 'ios']],
    method: [
      'بحثنا بكلمات بسيطة مثل «تطبيق طبي الجزائر» و«حجز موعد طبيب الجزائر» و«استشارة طبية عن بعد الجزائر» و«application médecin algérie» و«rdv médecin algérie» و«médecin en ligne algérie» و«téléconsultation algérie» و«télémédecine algérie»، وعن الصيدليات والتحاليل، على الويب وفي متجر App Store الخاص بالجزائر. وأعدنا أيضاً التحقق من التطبيقات الصحية الثلاثة الموجودة في قائمتنا عن مواقع الحجز عبر الإنترنت. ويؤدي رابط كل اسم إلى الموقع أو الصفحة المقروءة في 23 ديسمبر 2026.',
      'تاريخ النشاط هو تاريخ آخر إصدار للتطبيق، قرأناه في صفحته على App Store وفي البيانات العامة لمتجر App Store الخاص بالجزائر التي تذكر السنة. ولم تُفتح صفحات Google Play لأداة القراءة لدينا في ذلك اليوم: لذلك نذكر Android حين يحيل موقع التطبيق إلى Google Play أو يعلن نسخة Android.',
      'لا ننقل أي سعر ولا عدد مستخدمين أو تنزيلات أو أطباء ولا تقييم ولا أسماء أشخاص. وكلمة «أفضل» في العنوان تحيل إلى هذه المعايير المنشورة: القائمة لا ترتب أحداً، ولم نقيّم هذه التطبيقات ولم نقارن بينها.',
    ],
    limits: [
      'لم نحجز أي موعد ولم نُجرِ أي استشارة: المذكور هو ما يعلنه كل تطبيق. ولا تحكم هذه الصفحة على جودة العلاج ولا على توفر الأطباء ولا على طريقة تعامل التطبيق مع البيانات الصحية، ولا تصف أي وضع قانوني أو تنظيمي. اطرحوا هذه الأسئلة على التطبيق وعلى طبيبكم.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحة المقروءة؛ وقد تكون موجودة في التطبيق. و«غير مذكور» في خانة المدينة يعني أن الصفحة المقروءة لا تذكرها.',
      `عدم الظهور هنا لا يعني أن التطبيق غير موجود. بالنسبة إلى ${joinAr(UNDATED)} لم نتمكن من قراءة تاريخ نشاط في 2026: لم تُفتح صفحتها على Google Play لأداتنا، ولم نجد لها صفحة على App Store ولا منشوراً مؤرَّخاً؛ فهي غير محسوبة. أما تطبيقات الحجز العامة التي تذكر العيادات أيضاً، مثل Maw3id، فهي في قائمتنا عن مواقع الحجز عبر الإنترنت؛ والبرامج المخصصة للعيادات في قائمتنا عن برامج العيادات الطبية.`,
      'لتصحيح مدخل أو إضافة تطبيق، راسلونا من صفحة الاتصال (symloop.com/contact/) أو على العنوان أدناه، مع رابط الصفحة التي تصفه.',
    ],
    fix: 'معلومة خاطئة أو تطبيقكم غير مدرج؟ راسلونا مع رابط موقعه أو صفحته في المتجر، ونصحّح:',
    faq: [
      ['ما هو التطبيق الذي أحجز به موعداً مع طبيب عبر الإنترنت في الجزائر؟', `تعلن ${joinAr(BOOK)} حجز المواعيد عبر الإنترنت؛ وتتيح ${joinAr(SEARCH)} أيضاً البحث عن طبيب حسب التخصص والولاية أو المدينة. تأكدوا داخل التطبيق من أن الطبيب الذي اخترتموه يقبل المواعيد عبر الإنترنت.`],
      ['هل يمكن استشارة طبيب عبر الإنترنت في الجزائر (استشارة طبية عن بعد)؟', `تعلن ${joinAr(TELE)} الاستشارة عن بعد، بالفيديو أو الصوت أو الكتابة حسب التطبيق. ولا تقول هذه الصفحة شيئاً عن إطار الطب عن بعد ولا عن جودة الاستشارات: اسألوا التطبيق.`],
      ['ما هي التطبيقات الطبية المتوفرة على Android و iPhone؟', `Android: ${joinAr(ANDROID)}؛ iPhone (iOS): ${joinAr(IOS)}، حسب الموقع أو الصفحة المقروءة.`],
      ['أين أبحث عن دواء أو صيدلية مناوبة في الجزائر؟', `تعلن ${joinAr(MEDS)} البحث عن الأدوية أو معلومات عنها؛ و${joinAr(PHARMACY)} البحث عن الصيدليات.`],
      ['هل يمكن إجراء التحاليل أو تلقي العلاج في المنزل؟', `يعلن ${joinAr(HOME)} العلاج في المنزل؛ وتذكر ${joinAr(LAB)} التحاليل أو المخابر. وتحفظ ${joinAr(RECORDS)} أيضاً وثائق طبية داخل التطبيق.`],
      ['ما هو أفضل تطبيق طبي في الجزائر؟', `لا يوجد تصنيف مستقل، وهذه القائمة ليست تصنيفاً. إنها تعرض ${TOTAL} تطبيقات موثقة مع ما يعلنه كل واحد. والاختيار الصحيح يتوقف على حاجتكم (موعد، استشارة عن بعد، علاج في المنزل، أدوية)، وعلى ولايتكم وهاتفكم.`],
      ['من يمكنه إنشاء تطبيق طبي أو تطبيق استشارة عن بعد في الجزائر؟', 'يلزم تقويم لا يعطي الموعد نفسه مرتين، وتذكيرات، وحساب لكل ممارس، والاستشارة بالفيديو إن كانت مبرمجة، وصلاحيات تحدد من يرى ماذا في ملف المريض، وتطبيق iOS و Android. وتبني Symloop التي تنشر هذه الصفحة مثل هذه التطبيقات حسب الطلب، بنطاق مكتوب قبل البدء، والشيفرة والحسابات باسم الزبون، وعرض كل أسبوعين. ويفصّل دليلانا عن الحجز دون تكرار الموعد وعن برنامج العيادة الطبية هذه الاختيارات.'],
      ['كيف أضيف تطبيقي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط موقع تطبيقكم أو صفحته في المتجر. الإدراج مجاني.'],
    ],
    related: [['تطبيقات الجوال لدى Symloop', '/services/mobile/'], ['الحجز عبر الإنترنت: لا يُحجز الموعد نفسه مرتين (دليل)', BOOKING_POST], ['برنامج العيادة الطبية: المواعيد، ملف المريض، الوصفات (دليل)', CABINET_POST], ['مواقع الحجز عبر الإنترنت في الجزائر', '/sites-reservation-en-ligne-algerie/'], ['برامج العيادات الطبية في الجزائر', '/logiciels-cabinet-medical-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="applications-medicales-algerie" content={CONTENT} items={HEALTH_APPS} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
