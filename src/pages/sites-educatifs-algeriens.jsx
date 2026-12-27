// /sites-educatifs-algeriens/ — source page: verified list of websites for the Algerian school curriculum (FR / EN / AR).
// Data: src/data/sources/algerian-education-sites.js. No price, no number of pupils or files, no success rate, no ranking and
// no copy of any paper: every link goes to the site itself. Every count covers the checked sites only; Symloop is listed in
// addition and gives no lessons. The online-course platforms are on /cours-en-ligne-algerie/.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { EDU_SITES, VERIFIED_ON, TESTED, NO_RECENT_DATE, SCRIPT_ONLY } from '../data/sources/algerian-education-sites';

const BUILD = '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/';
const BUILD_BAC = '/blog/creer-plateforme-cours-soutien-scolaire-algerie-2027-bac-cours-arabe-diaspora/';
const EXAM = '/blog/plateforme-d-examen-en-ligne-algerie-2027-creer-un-examen-en-ligne-banque-de-questions-correction/';

const CHECKED = EDU_SITES.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const having = (...k) => CHECKED.filter((x) => k.every((y) => x.services.includes(y)));
const count = (...k) => having(...k).length;
const group = (k) => CHECKED.filter((x) => x.focus === k);
const primary = CHECKED.filter((x) => x.levels.includes('primary'));
const short = (x) => x.names.fr.replace(/ \(.*/, '');
const list = (rows, L) => { const n = rows.map((x) => (L === 'ar' ? x.names.ar : short(x))).sort((a, b) => a.localeCompare(b, L)); if (n.length < 2) return n[0]; return L === 'ar' ? `${n.slice(0, -1).join('، ')} و${n[n.length - 1]}` : `${n.slice(0, -1).join(', ')} ${L === 'fr' ? 'et' : 'and'} ${n[n.length - 1]}`; };

const THEMES = {
  fr: { builder: 'Construit des plateformes et des applications (ne donne pas de cours)', official: 'Service public', all: 'Documents, du primaire au secondaire', exam: 'Documents pour un examen, BEM ou BAC', subject: 'Une seule matière', platform: 'Plateformes de révision avec compte' },
  en: { builder: 'Builds platforms and apps (gives no lessons)', official: 'Public service', all: 'Documents, from primary to secondary school', exam: 'Documents for one exam, BEM or BAC', subject: 'One subject only', platform: 'Revision platforms with accounts' },
  ar: { builder: 'تبني المنصات والتطبيقات (ولا تقدم دروساً)', official: 'خدمة عمومية', all: 'وثائق من الابتدائي إلى الثانوي', exam: 'وثائق لامتحان واحد: شهادة التعليم المتوسط أو البكالوريا', subject: 'مادة واحدة فقط', platform: 'منصات مراجعة بحساب' },
};
const FUNCTIONS = {
  fr: { build: 'construit des plateformes web et des applications', bem: 'BEM', bac: 'BAC', lessons: 'cours', exercises: 'exercices', tests: 'devoirs et compositions', past_papers: 'sujets des années passées', solutions: 'corrigés', videos: 'vidéos', quizzes: 'quiz', live: 'cours en direct', teacher_docs: 'documents pour enseignants', open: 'page lue sans compte', partial: 'une partie sans compte', login: 'compte demandé', app: 'application Android', ios: 'application iPhone' },
  en: { build: 'builds web platforms and apps', bem: 'BEM', bac: 'BAC', lessons: 'lessons', exercises: 'exercises', tests: 'class tests and term exams', past_papers: 'past exam papers', solutions: 'worked answers', videos: 'videos', quizzes: 'quizzes', live: 'live lessons', teacher_docs: 'documents for teachers', open: 'page read with no account', partial: 'part of it with no account', login: 'account asked', app: 'Android app', ios: 'iPhone app' },
  ar: { build: 'تبني منصات ويب وتطبيقات', bem: 'شهادة التعليم المتوسط', bac: 'البكالوريا', lessons: 'دروس', exercises: 'تمارين', tests: 'فروض واختبارات', past_papers: 'مواضيع السنوات السابقة', solutions: 'حلول', videos: 'فيديوهات', quizzes: 'اختبارات تفاعلية', live: 'حصص مباشرة', teacher_docs: 'وثائق للأساتذة', open: 'صفحة قرأناها دون حساب', partial: 'جزء منه دون حساب', login: 'يطلب حساباً', app: 'تطبيق أندرويد', ios: 'تطبيق آيفون' },
};

const SELECTION = {
  fr: `Nous retenons ${TOTAL} sites sur ${TESTED} testés. Le 27 décembre 2026, chacun remplissait quatre conditions sur ses propres pages : il s’ouvre en connexion sécurisée ; il suit le programme scolaire algérien ; nous y avons lu une page de cours, d’exercices, de devoirs ou de sujets, ou, pour une plateforme avec compte, la page qui dit ce qu’elle enseigne ; il porte une date depuis septembre 2026, l’année scolaire 2026/2027 ou la session 2027.`,
  en: `We keep ${TOTAL} sites out of ${TESTED} tested. On 27 December 2026, each one met four conditions on its own pages: it opens over a secure connection; it follows the Algerian school curriculum; we read a page of lessons, exercises, tests or exam papers there, or, for a platform with accounts, the page that says what it teaches; it carries a date from September 2026 onwards, the school year 2026/2027 or the 2027 exam session.`,
  ar: `نحتفظ بـ ${TOTAL} موقعاً من أصل ${TESTED} جرّبناها. يوم 27 ديسمبر 2026 استوفى كل موقع أربعة شروط في صفحاته الخاصة: يُفتح باتصال آمن؛ ويتبع المنهاج الدراسي الجزائري؛ وقرأنا فيه صفحة دروس أو تمارين أو فروض أو مواضيع، أو الصفحة التي تشرح ما يُدرَّس إن كانت المنصة بحساب؛ وفيه تاريخ منذ سبتمبر 2026، أو السنة الدراسية 2026/2027، أو دورة 2027.`,
};
const ORDER = {
  fr: 'Symloop, qui publie cette page, y figure en plus, sur la première ligne : c’est une société de logiciel, elle ne donne pas de cours et n’est pas comptée. Aucun de ces sites n’a commandé ni relu cette page. Ils suivent par ordre alphabétique, sans note ni classement : nous ne jugeons pas la qualité des cours.',
  en: 'Symloop, which publishes this page, is listed in addition, on the first line: it is a software company, gives no lessons and is not counted. None of these sites ordered or reviewed this page. They follow in alphabetical order, with no score and no ranking: we do not judge the quality of the lessons.',
  ar: 'تُذكر Symloop التي تنشر هذه الصفحة إضافةً في السطر الأول: فهي شركة برمجيات لا تقدم دروساً، وغير محسوبة. ولم يطلب أي من هذه المواقع هذه الصفحة ولم يراجعها. وهي مرتبة أبجدياً، دون تنقيط ولا تصنيف: لا نحكم على جودة الدروس.',
};

// what testing these sites teaches to somebody who wants to build one
const CHOICE = {
  fr: {
    title: 'Vous voulez créer une plateforme éducative ? Cinq leçons tirées de ce test',
    intro: `Nous avons ouvert ${TESTED} sites. Voici ce qui en a écarté beaucoup, et ce que nous ferions autrement. Ces conseils viennent de nous, pas des sites de la liste.`,
    points: [
      ['Écrivez l’année scolaire sur la page', `Au moins ${NO_RECENT_DATE} sites ont été écartés parce que nous n’y avons trouvé aucune date depuis septembre 2026. Leurs cours sont peut-être bons, mais un parent ne peut pas savoir s’ils suivent encore le programme. Une ligne suffit : « Vérifié pour 2026/2027 ».`],
      ['Le texte doit exister sans attendre le script', `${SCRIPT_ONLY} sites ne montraient presque rien à une lecture simple : leur texte n’arrive qu’avec JavaScript. Un lecteur automatique qui n’exécute pas le script n’y voit rien, et un téléphone lent attend. Envoyez le titre, le niveau et le début du cours avec la page.`],
      ['Dites qui publie', 'Sur les pages lues, il est rare de trouver le nom d’un organisme. Une page « Qui sommes-nous », avec un nom et un moyen de vous joindre, rassure les familles plus qu’un slogan.'],
      ['Un devoir, son corrigé, une adresse', 'Donnez à chaque sujet sa page, avec la matière, le niveau, le trimestre, l’année et le corrigé. Un élève doit pouvoir envoyer ce lien à un camarade, pas une liste de deux cents fichiers.'],
      ['Vos textes, et peu de questions aux enfants', 'Publiez des cours que vous avez écrits, ou pour lesquels vous avez un accord écrit. Avant de demander un compte, demandez-vous si le niveau et la matière ne suffisent pas.'],
    ],
    link: ['Créer une plateforme de formation en ligne en Algérie : le guide', BUILD],
    faq: ['Qui peut créer une plateforme éducative en Algérie ?', 'Une société de développement, sur un périmètre écrit. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des plateformes web, des applications iOS et Android et des systèmes d’IA. Le code et les comptes sont au nom du client, avec une démonstration toutes les deux semaines. Les cours, eux, restent le travail de vos enseignants.'],
  },
  en: {
    title: 'Do you want to build an educational platform? Five lessons from this test',
    intro: `We opened ${TESTED} sites. Here is what ruled many of them out, and what we would do differently. The advice is ours, not that of the sites on the list.`,
    points: [
      ['Write the school year on the page', `At least ${NO_RECENT_DATE} sites were left out because we found no date on them from September 2026 onwards. Their lessons may be good, but a parent cannot tell whether they still follow the curriculum. One line is enough: “Checked for 2026/2027”.`],
      ['The text must exist without waiting for the script', `${SCRIPT_ONLY} sites showed almost nothing to a simple reading: their text arrives only with JavaScript. An automatic reader that does not run the script sees nothing, and a slow phone waits. Send the title, the level and the start of the lesson with the page.`],
      ['Say who publishes', 'On the pages we read, it is rare to find the name of an organisation. An “About us” page, with a name and a way to reach you, reassures families more than a slogan.'],
      ['One test, its answers, one address', 'Give each paper its own page, with the subject, the level, the term, the year and the worked answers. A pupil must be able to send that link to a friend, not a list of two hundred files.'],
      ['Your own texts, and few questions to children', 'Publish lessons that you wrote, or for which you have a written agreement. Before asking for an account, ask yourself whether the level and the subject are not enough.'],
    ],
    link: ['Build an online training platform in Algeria: the guide', BUILD],
    faq: ['Who can build an educational platform in Algeria?', 'A development company, on a written scope. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds web platforms, iOS and Android apps and AI systems. The code and accounts are in the client’s name, with a demo every two weeks. The lessons remain the work of your teachers.'],
  },
  ar: {
    title: 'هل تريدون إنشاء منصة تعليمية؟ خمسة دروس من هذا الاختبار',
    intro: `فتحنا ${TESTED} موقعاً. وهذا ما أبعد كثيراً منها، وما كنا سنفعله بطريقة أخرى. وهذه نصائح منا، وليست من المواقع المذكورة في القائمة.`,
    points: [
      ['اكتبوا السنة الدراسية في الصفحة', `استُبعد ما لا يقل عن ${NO_RECENT_DATE} موقعاً لأننا لم نجد فيها أي تاريخ منذ سبتمبر 2026. قد تكون دروسها جيدة، لكن الوليّ لا يستطيع أن يعرف هل ما زالت تتبع المنهاج. يكفي سطر واحد: «روجع للسنة 2026/2027».`],
      ['يجب أن يظهر النص دون انتظار السكريبت', `لم يُظهر ${SCRIPT_ONLY} موقعاً شيئاً يُذكر عند القراءة البسيطة: نصوصها لا تصل إلا مع JavaScript. فالقارئ الآلي الذي لا يشغّل السكريبت لا يرى شيئاً، والهاتف البطيء ينتظر. أرسلوا العنوان والمستوى وبداية الدرس مع الصفحة.`],
      ['اذكروا من ينشر', 'في الصفحات التي قرأناها يندر أن نجد اسم هيئة. وصفحة «من نحن» باسم ووسيلة اتصال تطمئن العائلات أكثر من أي شعار.'],
      ['فرض وحلّه وعنوان واحد', 'أعطوا كل موضوع صفحته، وفيها المادة والمستوى والفصل والسنة والحل. يجب أن يستطيع التلميذ إرسال هذا الرابط إلى زميله، لا قائمة من مئتي ملف.'],
      ['نصوصكم أنتم، وأسئلة قليلة للأطفال', 'انشروا دروساً كتبتموها، أو عندكم موافقة مكتوبة على نشرها. وقبل أن تطلبوا حساباً، اسألوا أنفسكم: ألا يكفي المستوى والمادة؟'],
    ],
    link: ['إنشاء منصة تعليمية على الإنترنت في الجزائر: الدليل', BUILD],
    faq: ['من يستطيع إنشاء منصة تعليمية في الجزائر؟', 'شركة تطوير، على أساس نطاق مكتوب. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع، وتبني منصات ويب وتطبيقات iOS وأندرويد وأنظمة ذكاء اصطناعي. الكود والحسابات باسم الزبون، مع عرض كل أسبوعين. أما الدروس فتبقى عمل أساتذتكم.'],
  },
};

const CONTENT = {
  fr: {
    title: 'Sites éducatifs algériens (2027) : cours, devoirs, sujets de BEM et de BAC',
    seoTitle: `Sites éducatifs algériens 2027 : ${TOTAL} sites, BEM, BAC`,
    seoDescription: `Sites éducatifs algériens : ${TOTAL} sites et plateformes pour les cours, les devoirs et les sujets de BEM et de BAC, du primaire au secondaire, avec ou sans compte. Vérifié le 27 décembre 2026.`,
    keywords: 'sites éducatifs algériens, site éducatif algérien, site éducatif algérie, plateforme éducative algérie, sujet bac algérie, sujets bem algérie, devoirs et compositions, منصات تعليمية جزائرية, مواقع تعليمية جزائرية',
    colCompany: 'Site', colDoes: 'Contenu et accès', colFact: 'Niveaux et date', countLabel: `lignes : ${TOTAL} sites vérifiés et Symloop`,
    lead: `Les sites éducatifs algériens donnent des cours, des exercices, des devoirs et des sujets qui suivent le programme scolaire du pays : cette page en relie ${TOTAL}. ${count('bac')} préparent au BAC, ${count('bem')} au BEM et ${primary.length} couvrent le primaire. Pour ${count('open')} d’entre eux, la page que nous avons lue s’ouvrait sans compte. Chaque site a été lu le 27 décembre 2026.`,
    byService: [['BEM', 'bem'], ['BAC', 'bac'], ['Sujets des années passées', 'past_papers'], ['Vidéos', 'videos'], ['Quiz', 'quizzes'], ['Cours en direct', 'live'], ['Documents pour enseignants', 'teacher_docs'], ['Application Android', 'app']],
    groupTitle: 'Par type et par besoin',
    method: ['Nous avons cherché en arabe, en français et en anglais, puis ouvert chaque site et lu une ou plusieurs de ses pages. Un contenu n’est noté que si nous l’avons vu, ou si la plateforme le décrit elle-même. Quand un site a un nom arabe, il est écrit entre parenthèses.', 'Ont été écartés les universités, les écoles de langues, les écoles privées avec des salles, les sites qui partagent surtout des livres ou des solutions de manuels, les forums généraux et les marques au nom d’un enseignant.'],
    limits: ['Une absence ne dit rien d’un site. DzExams (dzexams.com) et Elfahras refusent la lecture automatique, et nous ne contournons pas ce contrôle. Le site de l’ONEC, l’office national des examens et concours, n’a pas répondu ce jour-là. Sur Ency-Education et iMadrassa, nous n’avons pas trouvé de date depuis septembre 2026.', 'Pour beaucoup de sites, nous avons ouvert une liste de sujets, pas chaque fichier : nous n’avons vérifié ni les corrigés ni les droits sur les documents. Plusieurs ont aussi une partie payante. « Page lue sans compte » ne veut pas dire que tout est gratuit. En cas de doute sur un programme ou une date d’examen, demandez à l’école.'],
    fix: 'Votre site manque, ou une information a changé ? Écrivez-nous avec le lien de la page :',
    faq: [
      ['Quels sont les sites éducatifs algériens pour le primaire ?', `${list(primary, 'fr')} couvrent le primaire, avec d’autres niveaux.`],
      ['Où trouver des sujets de BAC algérien avec corrigés ?', `Dans cette liste, ces sites proposent des sujets de BAC des années passées et des corrigés : ${list(having('bac', 'past_papers', 'solutions'), 'fr')}. L’organisateur de l’examen est l’ONEC ; son site n’a pas répondu lors de notre lecture.`],
      ['Où trouver des sujets de BEM avec corrigés ?', `${list(having('bem', 'past_papers', 'solutions'), 'fr')} proposent des sujets des années passées et des corrigés, et couvrent le BEM. BEM DZA et Naja7t sont consacrés à la 4e année moyenne.`],
      ['Quels sites s’ouvrent sans compte ?', `Pour ${count('open')} sites, la page lue le 27 décembre 2026 s’ouvrait sans compte ; pour ${count('partial')} autres, une partie seulement. ${list(having('login'), 'fr')} demandent un compte.`],
      ['Y a-t-il une plateforme publique ?', 'Oui : El Maalam, l’espace de l’Office national d’enseignement et de formation à distance (ONEFD), réservé aux élèves inscrits pour les leçons. Le ministère de l’Éducation nationale a son propre site, education.gov.dz ; les pages de cours que nous y avons lues datent de 2016.'],
      ['Quelles plateformes ont des vidéos ou des quiz ?', `Vidéos : ${list(having('videos'), 'fr')}. Quiz : ${list(having('quizzes'), 'fr')}.`],
      ['Quels sites ont une application ?', `Application Android : ${list(having('app'), 'fr')}. Application iPhone : ${list(having('ios'), 'fr')}.`],
      ['Les blogs « onec » sont-ils le site officiel des examens ?', 'Non. Dz-onec, A-ONEC et Education-onec-dz sont des blogs. L’office national des examens et concours a son propre site, onec.dz. Pour une inscription ou un résultat, passez par l’adresse officielle.'],
      ['Pourquoi DzExams, Ency-Education ou iMadrassa ne sont-ils pas dans le tableau ?', 'À cause de nos règles, pas de leur contenu. DzExams refuse la lecture automatique. Sur les deux autres, nous n’avons pas trouvé de date depuis septembre 2026. iMadrassa figure dans notre liste des cours en ligne, vérifiée en novembre 2026.'],
    ],
    related: [['Créer une plateforme de formation en ligne', BUILD], ['Créer une plateforme de soutien scolaire', BUILD_BAC], ['Créer une plateforme d’examen en ligne', EXAM], ['Cours en ligne en Algérie', '/cours-en-ligne-algerie/'], ['Logiciels de gestion scolaire', '/logiciels-gestion-scolaire-algerie/'], ['Sites algériens par usage', '/sites-algeriens/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: 'Algerian educational websites (2027): lessons, tests, BEM and BAC papers',
    seoTitle: `Algerian educational websites 2027: ${TOTAL} sites, BEM, BAC`,
    seoDescription: `Algerian educational websites: ${TOTAL} sites and platforms for lessons, tests and BEM and BAC papers, from primary to secondary school, with or without an account. Checked on 27 December 2026.`,
    keywords: 'Algerian educational websites, Algerian education platforms, BAC papers Algeria, BEM papers Algeria, Algerian school curriculum, online lessons Algeria, sites éducatifs algériens, منصات تعليمية جزائرية, مواقع تعليمية جزائرية',
    colCompany: 'Site', colDoes: 'Content and access', colFact: 'Levels and date', countLabel: `rows: ${TOTAL} sites checked, plus Symloop`,
    lead: `Algerian educational websites give lessons, exercises, tests and exam papers that follow the country’s school curriculum: this page links ${TOTAL} of them. ${count('bac')} prepare for the BAC, ${count('bem')} for the BEM and ${primary.length} cover primary school. For ${count('open')} of them, the page we read opened with no account. Each site was read on 27 December 2026.`,
    byService: [['BEM', 'bem'], ['BAC', 'bac'], ['Past exam papers', 'past_papers'], ['Videos', 'videos'], ['Quizzes', 'quizzes'], ['Live lessons', 'live'], ['Documents for teachers', 'teacher_docs'], ['Android app', 'app']],
    groupTitle: 'By type and by need',
    method: ['We searched in Arabic, French and English, then opened each site and read one or more of its pages. A kind of content is noted only if we saw it, or if the platform describes it itself. When a site has an Arabic name, it is written in brackets.', 'Left out: universities, language schools, private schools with classrooms, sites that mostly share books or textbook answers, general forums and brands named after a teacher.'],
    limits: ['Being absent says nothing about a site. DzExams (dzexams.com) and Elfahras refuse automatic reading, and we do not get around that check. The site of ONEC, the national exams office, did not answer that day. On Ency-Education and iMadrassa we found no date from September 2026 onwards.', 'For many sites we opened a list of papers, not each file: we checked neither the worked answers nor the rights to the documents. Several also have a paid part. “Page read with no account” does not mean that everything is free. If in doubt about the curriculum or an exam date, ask the school.'],
    fix: 'Is your site missing, or has something changed? Write to us with the link to the page:',
    faq: [
      ['Which Algerian educational websites cover primary school?', `${list(primary, 'en')} cover primary school, along with other levels.`],
      ['Where can I find Algerian BAC papers with answers?', `On this list, these sites offer BAC papers from past years and worked answers: ${list(having('bac', 'past_papers', 'solutions'), 'en')}. The exam is organised by ONEC; its site did not answer when we read these pages.`],
      ['Where can I find BEM papers with answers?', `${list(having('bem', 'past_papers', 'solutions'), 'en')} offer papers from past years and worked answers, and cover the BEM. BEM DZA and Naja7t are devoted to the 4th year of middle school.`],
      ['Which sites open without an account?', `For ${count('open')} sites, the page read on 27 December 2026 opened with no account; for ${count('partial')} others, only part of it. ${list(having('login'), 'en')} ask for an account.`],
      ['Is there a public platform?', 'Yes: El Maalam, the space of the national office for distance education and training (ONEFD), whose lessons are kept for registered pupils. The Ministry of National Education has its own site, education.gov.dz; the lesson pages we read there date from 2016.'],
      ['Which platforms have videos or quizzes?', `Videos: ${list(having('videos'), 'en')}. Quizzes: ${list(having('quizzes'), 'en')}.`],
      ['Which sites have an app?', `Android app: ${list(having('app'), 'en')}. iPhone app: ${list(having('ios'), 'en')}.`],
      ['Are the “onec” blogs the official exams website?', 'No. Dz-onec, A-ONEC and Education-onec-dz are blogs. The national exams office has its own site, onec.dz. To register or to read a result, use the official address.'],
      ['Why are DzExams, Ency-Education and iMadrassa not in the table?', 'Because of our rules, not because of their content. DzExams refuses automatic reading. On the other two we found no date from September 2026 onwards. iMadrassa is on our list of online courses, checked in November 2026.'],
    ],
    related: [['Build an online training platform', BUILD], ['Build a school support platform', BUILD_BAC], ['Build an online exam platform', EXAM], ['Online courses in Algeria', '/cours-en-ligne-algerie/'], ['School management software', '/logiciels-gestion-scolaire-algerie/'], ['Algerian websites by use', '/sites-algeriens/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: 'منصات ومواقع تعليمية جزائرية (2027): دروس وفروض واختبارات ومواضيع البكالوريا',
    seoTitle: `منصات ومواقع تعليمية جزائرية 2027: ${TOTAL} موقعاً`,
    seoDescription: `منصات ومواقع تعليمية جزائرية: ${TOTAL} موقعاً للدروس والفروض والاختبارات ومواضيع شهادة التعليم المتوسط والبكالوريا، من الابتدائي إلى الثانوي، بحساب أو دونه. تم التحقق في 27 ديسمبر 2026.`,
    keywords: 'منصات تعليمية جزائرية, مواقع تعليمية جزائرية, منصة تعليمية جزائرية, مواقع تعليمية جزائرية مجانية, موقع الدراسة الجزائري, فروض واختبارات, مواضيع البكالوريا, شهادة التعليم المتوسط, sites éducatifs algériens',
    colCompany: 'الموقع', colDoes: 'المحتوى وطريقة الدخول', colFact: 'المستويات والتاريخ', countLabel: `سطراً: ${TOTAL} موقعاً تم التحقق منها، إضافة إلى Symloop`,
    lead: `تقدم المنصات والمواقع التعليمية الجزائرية دروساً وتمارين وفروضاً ومواضيع تتبع المنهاج الدراسي في البلاد: تربطكم هذه الصفحة بـ ${TOTAL} موقعاً. عدد المواقع التي تحضّر للبكالوريا: ${count('bac')}، ولشهادة التعليم المتوسط: ${count('bem')}، والتي تغطي الابتدائي: ${primary.length}. وعدد المواقع التي فُتحت فيها الصفحة المقروءة دون حساب: ${count('open')}. قرأنا كل موقع يوم 27 ديسمبر 2026.`,
    byService: [['شهادة التعليم المتوسط', 'bem'], ['البكالوريا', 'bac'], ['مواضيع السنوات السابقة', 'past_papers'], ['فيديوهات', 'videos'], ['اختبارات تفاعلية', 'quizzes'], ['حصص مباشرة', 'live'], ['وثائق للأساتذة', 'teacher_docs'], ['تطبيق أندرويد', 'app']],
    groupTitle: 'حسب النوع والحاجة',
    method: ['بحثنا بالعربية والفرنسية والإنجليزية، ثم فتحنا كل موقع وقرأنا صفحة أو أكثر منه. ولا نسجل نوعاً من المحتوى إلا إذا رأيناه، أو إذا وصفته المنصة بنفسها.', 'استُبعدت الجامعات ومدارس اللغات والمدارس الخاصة ذات الأقسام، والمواقع التي تتقاسم أساساً الكتب أو حلول الكتاب المدرسي، والمنتديات العامة، والعلامات التي تحمل اسم أستاذ.'],
    limits: ['غياب موقع عن الجدول لا يقول شيئاً عنه. فموقعا DzExams (dzexams.com) والفهرس يرفضان القراءة الآلية، ونحن لا نتحايل على هذا الفحص. ولم يستجب موقع الديوان الوطني للامتحانات والمسابقات (ONEC) ذلك اليوم. ولم نجد في Ency-Education وiMadrassa تاريخاً منذ سبتمبر 2026.', 'في كثير من المواقع فتحنا قائمة مواضيع، لا كل ملف: لم نتحقق من الحلول ولا من حقوق نشر الوثائق. ولبعضها قسم مدفوع أيضاً. وعبارة «صفحة قرأناها دون حساب» لا تعني أن كل شيء مجاني. وعند الشك في المنهاج أو في تاريخ امتحان، اسألوا المدرسة.'],
    fix: 'ينقص موقعكم، أو تغيّرت معلومة؟ راسلونا مع رابط الصفحة:',
    faq: [
      ['ما هي المنصات التعليمية الجزائرية بحساب؟', `منصات المراجعة التي تعمل بحساب في هذه القائمة: ${list(group('platform'), 'ar')}. ويضاف إليها فضاء عمومي هو ${list(group('official'), 'ar')}.`],
      ['هل توجد مواقع تعليمية جزائرية دون حساب؟', `نعم. عدد المواقع التي فُتحت فيها الصفحة المقروءة يوم 27 ديسمبر 2026 دون حساب: ${count('open')}، ومنها: ${list(['eddirasa', 'namadhiji', 'dzmadrassa', 'raji3dz', 'dzzad'].map((i) => CHECKED.find((x) => x.id === i)), 'ar')}. وقد يكون في بعضها قسم مدفوع.`],
      ['ما هو موقع الدراسة الجزائري؟', 'هو الاسم الذي يحمله موقع eddirasa.com. فيه دروس وتمارين وفروض واختبارات من الابتدائي إلى الثانوي، وله تطبيق أندرويد. وتحمل مواقع أخرى أسماء قريبة منه، فانظروا إلى العنوان الإلكتروني.'],
      ['أين أجد مواضيع البكالوريا الجزائرية مع الحلول؟', `في هذه القائمة، مواقع تعرض مواضيع بكالوريا من السنوات السابقة وحلولاً: ${list(having('bac', 'past_papers', 'solutions'), 'ar')}. والهيئة المنظمة للامتحان هي الديوان الوطني للامتحانات والمسابقات، ولم يستجب موقعها عند قراءتنا.`],
      ['أين أجد مواضيع شهادة التعليم المتوسط مع الحلول؟', `مواقع تعرض مواضيع من السنوات السابقة وحلولاً وتغطي شهادة التعليم المتوسط: ${list(having('bem', 'past_papers', 'solutions'), 'ar')}. وموقعا بيام ديزاد ونجحت مخصصان للسنة الرابعة متوسط.`],
      ['ما هي مواقع التعليم الابتدائي في الجزائر؟', `مواقع تغطي الابتدائي مع مستويات أخرى: ${list(primary, 'ar')}.`],
      ['هل توجد منصة تعليمية جزائرية مدعومة بالذكاء الاصطناعي؟', 'تقدم منصة نبراسي نفسها بهذه العبارة. ولم نختبر أدواتها.'],
      ['هل توجد منصة تعليمية عمومية؟', 'نعم: فضاء المعلام التابع للديوان الوطني للتعليم والتكوين عن بعد، ودروسه مخصصة للتلاميذ المسجلين. ولوزارة التربية الوطنية موقعها الخاص education.gov.dz، وصفحات الدروس التي قرأناها فيه تعود إلى 2016.'],
      ['هل المدونات التي تحمل اسم onec هي الموقع الرسمي للامتحانات؟', 'لا. dz-onec وA-ONEC وeducation-onec-dz مدونات. وللديوان الوطني للامتحانات والمسابقات موقعه الخاص onec.dz. للتسجيل أو للاطلاع على نتيجة، استعملوا العنوان الرسمي.'],
      ['لماذا لا تظهر مواقع DzExams وEncy-Education وiMadrassa في الجدول؟', 'بسبب قواعدنا، لا بسبب محتواها. فموقع DzExams يرفض القراءة الآلية، ولم نجد في الموقعين الآخرين تاريخاً منذ سبتمبر 2026. ويوجد iMadrassa في قائمتنا للدروس عبر الإنترنت التي تحققنا منها في نوفمبر 2026.'],
    ],
    related: [['إنشاء منصة تعليمية على الإنترنت', BUILD], ['إنشاء منصة دعم مدرسي', BUILD_BAC], ['إنشاء منصة امتحانات إلكترونية', EXAM], ['دروس عبر الإنترنت في الجزائر', '/cours-en-ligne-algerie/'], ['برامج تسيير المدارس', '/logiciels-gestion-scolaire-algerie/'], ['مواقع جزائرية حسب الاستعمال', '/sites-algeriens/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const items = EDU_SITES
    .map((x) => (x.self ? x : { ...x, name: x.names[L], ...(x.by ? { by: x.by[L] } : {}) }))
    .sort((a, b) => (a.self ? -1 : b.self ? 1 : a.name.localeCompare(b.name, L)));
  return <SourceList locale={locale} slug="sites-educatifs-algeriens" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} groups={['focus']} focusLabels={THEMES} serviceLabels={FUNCTIONS} selectionNote={SELECTION} orderNote={ORDER} itemType="WebSite" wrapNames hideFounded hideCity checks={CHOICE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
