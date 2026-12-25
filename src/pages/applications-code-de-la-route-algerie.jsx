// /applications-code-de-la-route-algerie/ — source page: verified list of apps and websites to learn the
// driving code in Algeria, and of software to run a driving school (FR / EN / AR).
// Data: src/data/sources/algeria-driving-code.js. Every count covers only the entries checked against the
// criteria; Symloop is listed in addition and not counted. No prices, no rule of the road stated here.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { DRIVING_CODE, VERIFIED_ON } from '../data/sources/algeria-driving-code';

const SCHOOL_POST = '/blog/logiciel-auto-ecole-algerie-2027-planning-moniteurs-vehicules-heures-comptees-tranches-code-en-ligne/';
const EXAM_POST = '/blog/plateforme-d-examen-en-ligne-algerie-2027-creer-un-examen-en-ligne-banque-de-questions-correction/';
const COURSE_POST = '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/';

const CHECKED = DRIVING_CODE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')}، ${list[list.length - 1]}` : list[0]);
const LEARN = CHECKED.filter((x) => x.focus !== 'school');
const SCHOOL = CHECKED.filter((x) => x.focus !== 'learner');
const learn = (...keys) => names(LEARN.filter((x) => keys.every((k) => x.services.includes(k))));
const school = (...keys) => names(SCHOOL.filter((x) => keys.every((k) => x.services.includes(k))));
const runs = (k) => names(LEARN.filter((x) => x.runs.includes(k)));
const lang = (k) => names(CHECKED.filter((x) => (x.langs || []).includes(k)));
const offer = (k) => names(CHECKED.filter((x) => x.offer === k));
const NEW_CODE = names(CHECKED.filter((x) => x.newCode));

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', both: 'Pour l’auto-école et ses élèves', school: 'Pour gérer l’auto-école', learner: 'Pour apprendre le code' },
  en: { builder: 'Custom-built', both: 'For the driving school and its learners', school: 'To run the driving school', learner: 'To learn the driving code' },
  ar: { builder: 'على المقاس', both: 'للمدرسة ومترشحيها', school: 'لتسيير مدرسة السياقة', learner: 'لتعلّم قانون المرور' },
};
const FEATURE_LABELS = {
  fr: { custom: 'application pour l’élève, planning et dossiers de l’auto-école, construits selon votre façon de travailler', lessons: 'leçons', signs: 'panneaux', questions: 'questions d’entraînement', mockexam: 'examen blanc', explain: 'réponses expliquées', audio: 'lecture à voix haute', video: 'vidéos', offline: 'sans Internet', progress: 'suivi des résultats', maneuvers: 'manœuvres', mechanics: 'mécanique du véhicule', directory: 'annuaire d’auto-écoles', candidates: 'dossiers des candidats', planning: 'planning des séances', instructors: 'moniteurs', vehicles: 'véhicules', exams: 'examens', payments: 'versements', documents: 'documents imprimés', reminders: 'rappels', space: 'espace du candidat', branches: 'plusieurs agences', desk: 'version de bureau sans Internet' },
  en: { custom: 'learner app, schedule and candidate files built around the way your school works', lessons: 'lessons', signs: 'road signs', questions: 'practice questions', mockexam: 'mock exam', explain: 'explained answers', audio: 'read aloud', video: 'videos', offline: 'without the internet', progress: 'results tracking', maneuvers: 'manoeuvres', mechanics: 'vehicle mechanics', directory: 'directory of driving schools', candidates: 'candidate files', planning: 'lesson schedule', instructors: 'instructors', vehicles: 'vehicles', exams: 'exams', payments: 'instalments', documents: 'printed documents', reminders: 'reminders', space: 'candidate’s own space', branches: 'several branches', desk: 'desktop version without the internet' },
  ar: { custom: 'تطبيق للمترشح وجدول وملفات للمدرسة حسب طريقة عملكم', lessons: 'دروس', signs: 'إشارات المرور', questions: 'أسئلة تدريبية', mockexam: 'امتحان تجريبي', explain: 'شرح الإجابات', audio: 'قراءة بصوت مسموع', video: 'فيديوهات', offline: 'بلا إنترنت', progress: 'متابعة النتائج', maneuvers: 'المناورات', mechanics: 'ميكانيك المركبة', directory: 'دليل مدارس السياقة', candidates: 'ملفات المترشحين', planning: 'جدول الحصص', instructors: 'المدرّبون', vehicles: 'المركبات', exams: 'الامتحانات', payments: 'الأقساط', documents: 'وثائق للطباعة', reminders: 'التذكير', space: 'فضاء المترشح', branches: 'عدة فروع', desk: 'نسخة مكتبية بلا إنترنت' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} applications, sites et logiciels qui remplissent quatre conditions le 25 décembre 2026 : la page de l’éditeur, ou la fiche Google Play ou App Store, s’ouvre ; elle présente un outil pour apprendre le code de la route ou gérer une auto-école ; elle écrit son lien avec l’Algérie ; et la fiche d’une application de magasin a été mise à jour depuis janvier 2025. Symloop, qui publie cette page, y figure en plus : elle construit des applications sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} apps, websites and software products that meet four conditions on 25 December 2026: the publisher’s page, or the Google Play or App Store listing, opens; it presents a tool to learn the driving code or to run a driving school; it states its link to Algeria; and the listing of a store app has been updated since January 2025. Symloop, which publishes this page, is listed in addition: it builds custom apps and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} من التطبيقات والمواقع والبرامج التي تستوفي أربعة شروط في 25 ديسمبر 2026: صفحة الناشر، أو صفحة التطبيق في Google Play أو App Store، تُفتح؛ وتعرض أداة لتعلّم قانون المرور أو لتسيير مدرسة سياقة؛ وتكتب صلتها بالجزائر؛ وصفحة التطبيق في المتجر حُدّثت منذ جانفي 2025. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني تطبيقات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Application code de la route en Algérie 2027 : liste vérifiée de ${TOTAL} applications, sites et logiciels d’auto-école`,
    seoTitle: `Application code de la route Algérie 2027 : ${TOTAL} outils vérifiés`,
    seoDescription: `Code de la route en Algérie : ${TOTAL} applications, sites et logiciels d’auto-école vérifiés. Panneaux, tests, examen blanc, sans Internet, arabe et darja.`,
    keywords: 'application code de la route algérie, code de la route algérie, test code de la route algérie, application permis de conduire algérie, logiciel auto école algérie, auto école algérie, تطبيق تعليم السياقة الجزائر, امتحان رخصة السياقة الجزائر',
    colCompany: 'Application ou logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que sa page en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} applications, sites et logiciels faits pour le permis de conduire en Algérie : ${LEARN.length} servent à apprendre le code de la route et ${SCHOOL.length} à gérer une auto-école, dont ${names(CHECKED.filter((x) => x.focus === 'both')).length} qui font les deux. Pour réviser, regardez d’abord la date de mise à jour et demandez à votre auto-école si les questions suivent le code en vigueur : nous n’avons pas vérifié les réponses. Symloop, qui publie cette page, y figure en plus et n’est pas comptée ; les autres suivent par ordre alphabétique.`,
    byService: [['Panneaux de signalisation', 'signs'], ['Examen blanc', 'mockexam'], ['Réponses expliquées', 'explain'], ['Révision sans Internet', 'offline'], ['Manœuvres (créneau, garage)', 'maneuvers'], ['Vidéos', 'video'], ['Annuaire d’auto-écoles', 'directory'], ['Dossiers des candidats', 'candidates'], ['Planning des séances', 'planning'], ['Suivi des véhicules', 'vehicles'], ['Versements des élèves', 'payments'], ['Rappels automatiques ou par message', 'reminders']],
    method: [
      'Nous avons cherché en arabe, en français et en anglais, sur le web, dans Google Play et dans l’App Store : « تطبيق تعليم السياقة الجزائر », « code de la route algérie », « logiciel auto école algérie » et leurs variantes. Nous avons ensuite lu la page de chaque outil le 25 décembre 2026.',
      'Ne sont pas retenus : les applications sans mise à jour depuis janvier 2025 ; les séries d’applications presque identiques, publiées avec le même texte sous plusieurs noms ; les sites qui couvrent de nombreux pays ; les fiches qui se disent officielles sans que rien ne le montre ; les programmes dont la page prévient elle-même que l’installateur n’est pas signé ; les livres en PDF, les pages Facebook et les chaînes vidéo.',
      'Une fonction est cochée quand la page l’écrit, pas quand elle semble évidente. Une fonction annoncée « bientôt » n’est pas cochée.',
      'Nous ne reprenons aucun prix, aucune note, aucun nombre de téléchargements et aucun nom de personne. La liste ne classe personne.',
    ],
    limits: [
      'Nous n’avons pas vérifié si les questions d’une application sont justes, ni si elles suivent le code de la route en vigueur. Seuls les textes officiels et votre auto-école font foi.',
      'Nous n’avons installé aucune application et ouvert aucun compte : le tableau rapporte ce que chaque page annonce.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister.',
      'Une application peut disparaître d’un magasin ou changer d’éditeur. La date de mise à jour est celle de la fiche le jour de la lecture.',
    ],
    fix: 'Une information fausse, ou votre application absente ? Écrivez-nous avec le lien de sa page, nous corrigeons :',
    faq: [
      ['Quelle est la meilleure application de code de la route en Algérie ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${LEARN.length} outils vérifiés pour apprendre. Choisissez-en un mis à jour récemment, dans la langue de votre examen, puis comparez dix de ses réponses avec celles de votre moniteur avant de lui faire confiance.`],
      ['Quelles applications fonctionnent sur Android ?', `Celles dont nous avons lu la fiche Google Play : ${join(runs('android'), 'et')}.`],
      ['Et sur iPhone ?', `Avec une fiche App Store et une mise à jour récente : ${join(runs('ios'), 'et')}. Ces outils ont un site qui s’ouvre dans un navigateur, à essayer sur votre iPhone : ${join(runs('web'), 'et')}.`],
      ['Où faire un test ou un examen blanc du code en ligne ?', `Annoncent un examen blanc : ${join(learn('mockexam'), 'et')}. Vérifiez auprès de votre auto-école que le nombre de questions et la durée ressemblent à ceux de votre examen.`],
      ['Quelles applications marchent sans Internet ?', `Les pages de ${join(learn('offline'), 'et')} l’annoncent. Essayez en mode avion avant de compter dessus.`],
      ['Existe-t-il une application de code de la route en darja ?', `Annoncent la darja : ${join(lang('darja'), 'et')}. Annoncent l’arabe : ${join(lang('ar'), 'et')}.`],
      ['Quelles applications suivent le nouveau code de la route ?', `${join(NEW_CODE, 'et')} disent suivre le nouveau code. C’est leur déclaration : nous ne l’avons pas contrôlée. Demandez à votre auto-école quelle version est utilisée à l’examen.`],
      ['Quelle application gratuite pour réviser ?', `Se disent gratuites : ${join(offer('free'), 'et')}. Annoncent une partie gratuite : ${join(offer('part'), 'et')}. Regardez ce qui devient payant et si des publicités coupent les tests.`],
      ['Peut-on s’entraîner au créneau avec une application ?', `Annoncent les manœuvres : ${join(learn('maneuvers'), 'et')}. Un écran aide à comprendre les étapes ; il ne remplace pas les heures avec un moniteur.`],
      ['Quel logiciel pour gérer une auto-école en Algérie ?', `${SCHOOL.length} outils de la liste s’adressent aux auto-écoles : ${join(names(SCHOOL), 'et')}. Essayez-en deux avec une vraie semaine : trois candidats, deux moniteurs, un véhicule en panne et un versement en retard.`],
      ['Quels logiciels d’auto-école gèrent aussi les véhicules ?', `Annoncent les véhicules : ${join(school('vehicles'), 'et')}. Annoncent les examens : ${join(school('exams'), 'et')}.`],
      ['Combien coûte la création d’une application de code de la route ?', 'Aucun prix n’est donné ici : il dépend du nombre d’écrans, des langues, du travail sans Internet et de la personne qui écrit et met à jour les questions. Demandez un périmètre écrit avant tout chiffre, et prévoyez dès le départ comment une question se corrige quand la règle change.'],
      ['Peut-on faire créer une application pour son auto-école ?', 'Oui. Si un outil de cette liste suit déjà votre façon de travailler, prenez-le. Une application à votre nom se justifie quand vous avez plusieurs agences, vos propres leçons, ou l’idée d’un service à vendre à d’autres écoles. Symloop construit ces applications, avec un périmètre écrit avant de commencer et le code à votre nom.'],
      ['Comment ajouter mon application à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui la décrit. L’inscription est gratuite.'],
    ],
    related: [['Logiciel d’auto-école : planning, moniteurs, véhicules, versements (guide)', SCHOOL_POST], ['Créer un examen en ligne : la banque de questions (guide)', EXAM_POST], ['Créer une plateforme de formation en ligne (guide)', COURSE_POST], ['Cours en ligne en Algérie', '/cours-en-ligne-algerie/'], ['Applications algériennes par usage', '/applications-algeriennes/'], ['Entreprises de développement d’applications mobiles', '/entreprises-developpement-application-mobile-algerie/'], ['Applications mobiles par Symloop', '/services/mobile/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Driving code apps in Algeria 2027: verified list of ${TOTAL} apps, websites and driving-school software`,
    seoTitle: `Driving code apps in Algeria 2027: ${TOTAL} tools verified`,
    seoDescription: `Algerian driving code: ${TOTAL} verified apps, websites and driving-school software. Road signs, practice tests, mock exam, offline, Arabic, French and Darja.`,
    keywords: 'driving code app algeria, algeria driving test app, code de la route algeria, algerian driving licence test, driving school software algeria, تطبيق تعليم السياقة الجزائر',
    colCompany: 'App or software', colDoes: 'Functions stated', colFact: 'What its page says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} apps, websites and software products made for the driving licence in Algeria: ${LEARN.length} are for learning the driving code and ${SCHOOL.length} for running a driving school, including ${names(CHECKED.filter((x) => x.focus === 'both')).length} that do both. To revise, look first at the update date and ask your driving school whether the questions follow the code in force: we did not check the answers. Symloop, which publishes this page, is listed in addition and is not counted; the others follow in alphabetical order.`,
    byService: [['Road signs', 'signs'], ['Mock exam', 'mockexam'], ['Explained answers', 'explain'], ['Revision without the internet', 'offline'], ['Manoeuvres (parallel parking, garage)', 'maneuvers'], ['Videos', 'video'], ['Directory of driving schools', 'directory'], ['Candidate files', 'candidates'], ['Lesson schedule', 'planning'], ['Vehicle tracking', 'vehicles'], ['Learners’ instalments', 'payments'], ['Automatic or message reminders', 'reminders']],
    method: [
      'We searched in Arabic, French and English, on the web, in Google Play and in the App Store: “تطبيق تعليم السياقة الجزائر”, “code de la route algérie”, “logiciel auto école algérie” and their variants. We then read the page of each tool on 25 December 2026.',
      'Not kept: apps with no update since January 2025; series of almost identical apps, published with the same text under several names; websites covering many countries; listings that call themselves official with nothing to show it; programs whose own page warns that the installer is not signed; PDF books, Facebook pages and video channels.',
      'A function is recorded when the page writes it, not when it seems obvious. A function announced as “coming soon” is not recorded.',
      'We repeat no price, no rating, no number of downloads and no person’s name. The list ranks nobody.',
    ],
    limits: [
      'We did not check whether the questions of an app are right, or whether they follow the road code in force. Only the official texts and your driving school can settle that.',
      'We installed no app and opened no account: the table reports what each page states.',
      'A function missing from the table was not written on the pages we read; it may exist.',
      'An app can leave a store or change publisher. The update date is the one shown on the listing on the day we read it.',
    ],
    fix: 'Something wrong, or your app missing? Write to us with the link to its page and we will correct it:',
    faq: [
      ['What is the best driving code app in Algeria?', `We found no independent ranking. This page presents ${LEARN.length} verified tools for learning. Choose one that was updated recently, in the language of your exam, then compare ten of its answers with your instructor’s before trusting it.`],
      ['Which apps run on Android?', `Those whose Google Play listing we read: ${join(runs('android'), 'and')}.`],
      ['And on iPhone?', `With an App Store listing and a recent update: ${join(runs('ios'), 'and')}. These tools have a website that opens in a browser, to try on your iPhone: ${join(runs('web'), 'and')}.`],
      ['Where can I take a practice test or a mock exam online?', `These state a mock exam: ${join(learn('mockexam'), 'and')}. Ask your driving school whether the number of questions and the time allowed resemble those of your exam.`],
      ['Which apps work without the internet?', `The pages of ${join(learn('offline'), 'and')} say so. Try it in flight mode before relying on it.`],
      ['Is there a driving code app in Darja?', `These state Darja: ${join(lang('darja'), 'and')}. These state Arabic: ${join(lang('ar'), 'and')}.`],
      ['Is there an Algerian driving code app in English?', `These state English: ${join(lang('en'), 'and')}. The statement may concern the screens and not every question: check on a few of them.`],
      ['Which apps follow the new road code?', `${join(NEW_CODE, 'and')} say they follow the new code. That is their statement: we did not check it. Ask your driving school which version is used at the exam.`],
      ['Which free app can I revise with?', `These call themselves free: ${join(offer('free'), 'and')}. These state a free part: ${join(offer('part'), 'and')}. Look at what has to be paid for later, and whether advertising interrupts the tests.`],
      ['Can an app help with parallel parking?', `These state manoeuvres: ${join(learn('maneuvers'), 'and')}. A screen helps you understand the steps; it does not replace hours with an instructor.`],
      ['Which software can run a driving school in Algeria?', `${SCHOOL.length} tools on the list are for driving schools: ${join(names(SCHOOL), 'and')}. Try two of them with one real week: three candidates, two instructors, a vehicle out of order and a late instalment.`],
      ['Which driving-school software also handles vehicles?', `These state vehicles: ${join(school('vehicles'), 'and')}. These state exams: ${join(school('exams'), 'and')}.`],
      ['What does it cost to create a driving code app?', 'No price is given here: it depends on the number of screens, the languages, offline work, and who writes and updates the questions. Ask for a written scope before any figure, and plan from the start how a question is corrected when the rule changes.'],
      ['Can I have an app built for my driving school?', 'Yes. If a tool on this list already follows the way you work, take it. An app under your own name makes sense when you have several branches, your own lessons, or the idea of a service to sell to other schools. Symloop builds these apps, with a written scope before starting and the code in your name.'],
      ['How do I add my app to this list?', 'Write to contact@symloop.com with the link to the page that describes it. Being listed is free.'],
    ],
    related: [['Driving-school software: schedule, instructors, vehicles, instalments (guide)', SCHOOL_POST], ['Creating an online exam: the question bank (guide)', EXAM_POST], ['Creating an online training platform (guide)', COURSE_POST], ['Online courses in Algeria', '/cours-en-ligne-algerie/'], ['Algerian apps by use', '/applications-algeriennes/'], ['Mobile app development companies', '/entreprises-developpement-application-mobile-algerie/'], ['Mobile apps by Symloop', '/services/mobile/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `تطبيق تعليم السياقة في الجزائر 2027: قائمة موثقة من ${TOTAL} تطبيقاً وموقعاً وبرنامجاً لمدارس السياقة`,
    seoTitle: `تطبيق تعليم السياقة الجزائر 2027: ${TOTAL} أداة موثقة`,
    seoDescription: `تطبيقات تعليم السياقة وقانون المرور في الجزائر: ${TOTAL} أداة موثقة. إشارات المرور، أسئلة، امتحان تجريبي، بلا إنترنت، بالعربية والدارجة، وبرامج مدارس السياقة.`,
    keywords: 'تطبيق تعليم السياقة الجزائر, تطبيق قانون المرور الجزائري, امتحان رخصة السياقة الجزائر, تطبيق رخصة السياقة في الجزائر, اسئلة رخصة السياقة بالجزائر, برنامج تسيير مدرسة تعليم السياقة, code de la route algérie',
    colCompany: 'التطبيق أو البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما تقوله صفحته', countLabel: 'مدخلاً (منها Symloop)',
    lead: `تحققنا من ${TOTAL} أداة، بين تطبيق وموقع وبرنامج، مخصصة لرخصة السياقة في الجزائر: ${LEARN.length} منها لتعلّم قانون المرور، و${SCHOOL.length} لتسيير مدرسة سياقة، ومنها ${names(CHECKED.filter((x) => x.focus === 'both')).length} تجمع بين الأمرين. للمراجعة، انظروا أولاً إلى تاريخ التحديث واسألوا مدرستكم هل تتبع الأسئلة القانون الساري: لم نتحقق من صحة الإجابات. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة؛ وتتبعها البقية بالترتيب الأبجدي.`,
    byService: [['إشارات المرور', 'signs'], ['امتحان تجريبي', 'mockexam'], ['شرح الإجابات', 'explain'], ['المراجعة بلا إنترنت', 'offline'], ['المناورات (الكرينو والمرآب)', 'maneuvers'], ['فيديوهات', 'video'], ['دليل مدارس السياقة', 'directory'], ['ملفات المترشحين', 'candidates'], ['جدول الحصص', 'planning'], ['متابعة المركبات', 'vehicles'], ['أقساط المترشحين', 'payments'], ['التذكير الآلي أو برسالة', 'reminders']],
    method: [
      'بحثنا بالعربية والفرنسية والإنجليزية، على الويب وفي Google Play وApp Store: «تطبيق تعليم السياقة الجزائر» و«code de la route algérie» و«logiciel auto école algérie» وصيغها المختلفة. ثم قرأنا صفحة كل أداة في 25 ديسمبر 2026.',
      'لا نُدرج: التطبيقات التي لم تُحدَّث منذ جانفي 2025؛ ولا سلاسل التطبيقات شبه المتطابقة المنشورة بالنص نفسه تحت عدة أسماء؛ ولا المواقع التي تغطي بلداناً كثيرة؛ ولا الصفحات التي تصف نفسها بالرسمية دون ما يُثبت ذلك؛ ولا البرامج التي تنبّه صفحتها نفسها إلى أن ملف التثبيت غير موقَّع؛ ولا كتب PDF وصفحات فيسبوك وقنوات الفيديو.',
      'تُسجَّل الوظيفة عندما تكتبها الصفحة، لا عندما تبدو بديهية. والوظيفة المعلن أنها «قريباً» لا تُسجَّل.',
      'لا ننقل أي سعر، ولا تقييم، ولا عدد تحميلات، ولا اسم أي شخص. والقائمة لا تصنّف أحداً.',
    ],
    limits: [
      'لم نتحقق هل أسئلة أي تطبيق صحيحة، ولا هل تتبع قانون المرور الساري. المرجع هو النصوص الرسمية ومدرستكم.',
      'لم نثبّت أي تطبيق ولم نفتح أي حساب: الجدول ينقل ما تعلنه كل صفحة.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة.',
      'قد يختفي تطبيق من المتجر أو يتغير ناشره. وتاريخ التحديث هو الظاهر في الصفحة يوم القراءة.',
    ],
    fix: 'معلومة خاطئة أو تطبيقكم غير مدرج؟ راسلونا مع رابط صفحته، ونصحّح:',
    faq: [
      ['ما هو أفضل تطبيق لتعليم السياقة في الجزائر؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة أدوات موثقة للتعلّم عددها ${LEARN.length}. اختاروا أداة حُدّثت حديثاً وبلغة امتحانكم، ثم قارنوا عشراً من إجاباتها بإجابات مدرّبكم قبل أن تثقوا بها.`],
      ['ما هي التطبيقات التي تعمل على أندرويد؟', `التطبيقات التي قرأنا صفحتها في Google Play: ${joinAr(runs('android'))}.`],
      ['وعلى آيفون؟', `التطبيقات التي لها صفحة في App Store وتحديث حديث: ${joinAr(runs('ios'))}. ولهذه الأدوات موقع يُفتح في المتصفح، جرّبوه على آيفون: ${joinAr(runs('web'))}.`],
      ['أين أجري امتحاناً تجريبياً لرخصة السياقة؟', `الأدوات التي تعلن امتحاناً تجريبياً: ${joinAr(learn('mockexam'))}. اسألوا مدرستكم هل يشبه عدد الأسئلة والوقت ما ستجدونه في امتحانكم.`],
      ['ما هي التطبيقات التي تعمل بلا إنترنت؟', `الأدوات التي تعلن ذلك: ${joinAr(learn('offline'))}. جرّبوا في وضع الطيران قبل الاعتماد عليها.`],
      ['هل يوجد تطبيق لقانون المرور بالدارجة؟', `الأدوات التي تعلن الدارجة: ${joinAr(lang('darja'))}. والأدوات التي تعلن العربية: ${joinAr(lang('ar'))}.`],
      ['ما هي التطبيقات التي تتبع قانون المرور الجديد؟', `الأدوات التي تذكر أنها تتبع القانون الجديد: ${joinAr(NEW_CODE)}. هذا تصريحها ولم نتحقق منه. اسألوا مدرستكم أي نسخة تُعتمد في الامتحان.`],
      ['ما هو التطبيق المجاني لمراجعة قانون المرور؟', `الأدوات التي تصف نفسها بالمجانية: ${joinAr(offer('free'))}. والأدوات التي تعلن جزءاً مجانياً: ${joinAr(offer('part'))}. انظروا ما الذي يصبح مدفوعاً، وهل تقطع الإعلانات الاختبارات.`],
      ['هل يمكن التدرب على الكرينو بتطبيق؟', `الأدوات التي تعلن المناورات: ${joinAr(learn('maneuvers'))}. الشاشة تساعد على فهم الخطوات، ولا تعوّض الساعات مع المدرّب.`],
      ['ما هو برنامج تسيير مدرسة تعليم السياقة في الجزائر؟', `الأدوات الموجهة لمدارس السياقة في القائمة: ${joinAr(names(SCHOOL))}. جرّبوا اثنتين منها بأسبوع حقيقي: ثلاثة مترشحين، ومدرّبان، ومركبة معطلة، وقسط متأخر.`],
      ['ما هي برامج مدارس السياقة التي تسيّر المركبات أيضاً؟', `البرامج التي تعلن المركبات: ${joinAr(school('vehicles'))}. والبرامج التي تعلن الامتحانات: ${joinAr(school('exams'))}.`],
      ['كم يكلّف إنشاء تطبيق لتعليم السياقة؟', 'لا نعرض هنا أي سعر: يتوقف ذلك على عدد الشاشات واللغات والعمل بلا إنترنت، وعلى من يكتب الأسئلة ويحدّثها. اطلبوا نطاقاً مكتوباً قبل أي رقم، وقرّروا منذ البداية كيف يُصحَّح السؤال عندما تتغير القاعدة.'],
      ['هل يمكن إنشاء تطبيق خاص بمدرستي؟', 'نعم. إن كانت أداة من هذه القائمة تناسب طريقة عملكم، فخذوها. ويصبح التطبيق الخاص بكم مبرَّراً عندما تكون لكم عدة فروع، أو دروسكم الخاصة، أو فكرة خدمة تبيعونها لمدارس أخرى. وتبني Symloop هذه التطبيقات، بنطاق مكتوب قبل البدء والكود باسمكم.'],
      ['كيف أضيف تطبيقي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصفه. الإدراج مجاني.'],
    ],
    related: [['برنامج مدرسة السياقة: الجدول والمدرّبون والمركبات والأقساط (دليل)', SCHOOL_POST], ['إنشاء امتحان عبر الإنترنت: بنك الأسئلة (دليل)', EXAM_POST], ['إنشاء منصة تكوين عبر الإنترنت (دليل)', COURSE_POST], ['دروس عبر الإنترنت في الجزائر', '/cours-en-ligne-algerie/'], ['التطبيقات الجزائرية حسب الاستعمال', '/applications-algeriennes/'], ['شركات تطوير تطبيقات الهاتف', '/entreprises-developpement-application-mobile-algerie/'], ['تطبيقات الهاتف من Symloop', '/services/mobile/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="applications-code-de-la-route-algerie" content={CONTENT} items={DRIVING_CODE} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
