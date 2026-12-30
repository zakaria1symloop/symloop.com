// Apps and websites to learn the driving code in Algeria, and software to run a driving school there.
// Read on 25 December 2026 on each entry's own website or on its own Google Play / App Store listing.
// A function is recorded only when the page writes it. No price, rating or number of users, no person's
// name: when a listing is published by a private person, `person: true` says so without naming them.
// Whether the questions of an app are right, or match the law in force, was NOT checked.
export const VERIFIED_ON = '2026-12-25';

const RUNS = { web: { fr: 'site web', en: 'website', ar: 'موقع ويب' }, android: 'Android', ios: 'iPhone', windows: 'Windows' };
const LANGS = {
  fr: { ar: 'arabe', fr: 'français', en: 'anglais', darja: 'darja', kab: 'kabyle' },
  en: { ar: 'Arabic', fr: 'French', en: 'English', darja: 'Darja', kab: 'Kabyle' },
  ar: { ar: 'العربية', fr: 'الفرنسية', en: 'الإنجليزية', darja: 'الدارجة', kab: 'القبائلية' },
};
const T = {
  fr: { runs: 'Support : ', langs: 'Langues annoncées : ', sep: ', ', updated: 'Fiche mise à jour en ', free: 'Annoncée gratuite.', part: 'Une partie est annoncée gratuite.', trial: 'Essai gratuit annoncé.', person: 'Publiée par un particulier.', unofficial: 'Se dit indépendante de l’administration.', newCode: 'Dit suivre le nouveau code de la route.' },
  en: { runs: 'Runs on: ', langs: 'Languages stated: ', sep: ', ', updated: 'Listing updated in ', free: 'Stated as free.', part: 'One part is stated as free.', trial: 'Free trial stated.', person: 'Published by a private person.', unofficial: 'Says it is independent of the administration.', newCode: 'Says it follows the new road code.' },
  ar: { runs: 'يعمل على: ', langs: 'اللغات المعلنة: ', sep: '، ', updated: 'آخر تحديث في المتجر: ', free: 'يُعلن أنه مجاني.', part: 'يُعلن أن جزءاً منه مجاني.', trial: 'تجربة مجانية معلنة.', person: 'ينشره شخص خاص.', unofficial: 'يذكر أنه مستقل عن الإدارة.', newCode: 'يذكر أنه يتبع قانون المرور الجديد.' },
};
const month = (ym, L) => new Date(`${ym}-15T12:00:00Z`).toLocaleDateString(L === 'ar' ? 'ar-DZ-u-nu-latn' : L === 'en' ? 'en-GB' : 'fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' });

// The note of each row is assembled from its fields, so that the three languages say the same thing.
const noteOf = (x, L) => {
  const t = T[L]; const p = [];
  if (x.extra) p.push(x.extra[L]);
  if (x.newCode) p.push(t.newCode);
  p.push(`${t.runs}${x.runs.map((k) => (typeof RUNS[k] === 'string' ? RUNS[k] : RUNS[k][L])).join(t.sep)}.`);
  if (x.langs) p.push(`${t.langs}${x.langs.map((k) => LANGS[L][k]).join(t.sep)}.`);
  if (x.offer) p.push(t[x.offer]);
  if (x.updated) p.push(`${t.updated}${month(x.updated, L)}.`);
  if (x.person) p.push(t.person);
  if (x.unofficial) p.push(t.unofficial);
  return p.join(' ');
};
const play = (id) => `https://play.google.com/store/apps/details?id=${id}`;
const appstore = (id) => `https://apps.apple.com/dz/app/${id}`;

// focus: both = for the driving school and its learners, school = to run a driving school, learner = to learn the code
const ROWS = [
  { name: 'Almawarid', url: 'https://almawarid.app/logiciel-auto-ecole-algerie/', focus: 'school', services: ['candidates', 'planning', 'instructors', 'payments', 'desk'], runs: ['web', 'android', 'windows'], langs: ['fr', 'ar'], offer: 'trial',
    extra: { fr: 'Logiciel de gestion général, avec une page et un module pour les auto-écoles.', en: 'General management software, with a page and a module for driving schools.', ar: 'برنامج تسيير عام، له صفحة ووحدة خاصة بمدارس السياقة.' } },
  { name: 'Autovia', url: 'https://www.autovia.space/', focus: 'both', services: ['candidates', 'planning', 'instructors', 'vehicles', 'exams', 'payments', 'documents', 'space', 'lessons', 'signs', 'questions', 'progress'], runs: ['web'], langs: ['fr', 'ar', 'kab'], offer: 'trial',
    extra: { fr: 'Les leçons publiques s’ouvrent sans compte. Le candidat consulte son suivi sur son téléphone, même hors ligne.', en: 'The public lessons open without an account. The candidate follows their progress on their phone, even offline.', ar: 'الدروس العامة تُفتح بلا حساب. ويتابع المترشح تقدمه على هاتفه، حتى بلا اتصال.' } },
  { name: 'Codezair', url: 'https://www.codezair.com/solutions/driving-schools/', focus: 'school', services: ['candidates', 'planning', 'instructors', 'vehicles', 'exams', 'payments', 'reminders', 'space'], runs: ['web'], langs: ['ar', 'fr'],
    extra: { fr: 'Pas un produit prêt à l’emploi : une application construite pour chaque école, à son nom.', en: 'Not a ready-made product: an application built for each school, under its own name.', ar: 'ليس منتجاً جاهزاً: تطبيق يُبنى لكل مدرسة وباسمها.' } },
  { name: 'CoOd', url: 'https://elcood.com/fr', focus: 'learner', services: ['lessons', 'questions', 'explain', 'progress'], runs: ['web'], offer: 'trial',
    extra: { fr: 'Cours en ligne avec un test gratuit avant l’inscription.', en: 'Online course with a free test before enrolling.', ar: 'دروس عبر الإنترنت مع اختبار مجاني قبل التسجيل.' } },
  { name: 'code de la route algérien', by: 'CodeDz', url: play('com.codedz.codedlroutealgerien'), focus: 'learner', services: ['signs', 'questions'], runs: ['android'], langs: ['ar', 'fr', 'en'], updated: '2026-09', newCode: true },
  { name: 'Code Route DZ - كود السياقة', by: 'LRdevelopement', url: play('com.labib.dev.codeoftheroad'), focus: 'learner', services: ['lessons', 'signs', 'questions', 'mockexam', 'progress', 'offline'], runs: ['android'], updated: '2026-12', unofficial: true },
  { name: 'Code Route DZ كود السياقة (iPhone)', url: appstore('id6757165290'), focus: 'learner', services: ['lessons', 'signs', 'questions', 'mockexam', 'progress', 'offline'], runs: ['ios'], langs: ['ar', 'fr'], updated: '2026-01', person: true,
    extra: { fr: 'Distincte de l’application Android presque du même nom, publiée par un autre éditeur.', en: 'Separate from the Android app with almost the same name, which has another publisher.', ar: 'يختلف عن تطبيق أندرويد القريب منه في الاسم، وله ناشر آخر.' } },
  { name: 'Easydrive', url: 'https://www.easydrivedz.com/', focus: 'both', services: ['candidates', 'planning', 'instructors', 'vehicles', 'payments', 'directory'], runs: ['web'],
    extra: { fr: 'D’abord un annuaire d’auto-écoles avec réservation ; les outils de gestion viennent avec l’inscription de l’école comme partenaire.', en: 'First of all a directory of driving schools with booking; the management tools come when the school joins as a partner.', ar: 'هو أولاً دليل لمدارس السياقة مع الحجز؛ وتأتي أدوات التسيير عند انضمام المدرسة كشريك.' } },
  { name: 'elpermis', url: 'https://elpermisdz.com/', focus: 'both', services: ['candidates', 'planning', 'instructors', 'vehicles', 'exams', 'payments', 'documents', 'reminders', 'space', 'branches', 'desk', 'directory', 'lessons', 'questions', 'mockexam'], runs: ['web', 'windows'], langs: ['ar', 'fr'], offer: 'trial', newCode: true,
    extra: { fr: 'Parc de véhicules, plusieurs agences et logiciel Windows hors connexion dans la formule supérieure. Applications mobiles annoncées pour bientôt.', en: 'Vehicle fleet, several branches and offline Windows software in the higher plan. Mobile apps announced as coming soon.', ar: 'حظيرة المركبات وعدة فروع وبرنامج ويندوز بلا اتصال ضمن الصيغة الأعلى. وتطبيقات الهاتف معلنة «قريباً».' } },
  { name: 'Permi Bladi: Code Route DZ', by: 'Ziyed Apps', url: play('dz.permibladi.app'), focus: 'learner', services: ['signs', 'questions', 'mockexam', 'offline', 'progress'], runs: ['android'], langs: ['fr', 'ar'], offer: 'free', updated: '2026-12', newCode: true, unofficial: true,
    extra: { fr: 'S’entraîne aux questions orales de l’examinateur. Affiche des publicités.', en: 'Trains for the examiner’s oral questions. Shows advertising.', ar: 'يدرّب على أسئلة الممتحن الشفوية. ويعرض إعلانات.' } },
  { name: 'تعلم السياقة | Permis Dz', url: play('com.ilheem.permis_dz'), focus: 'learner', services: ['lessons', 'signs', 'questions'], runs: ['android'], updated: '2025-07', person: true },
  { name: 'PermisDZ', by: 'Nabil_Soft', url: play('com.permis_dz.nabilsoft.dz_permis16'), focus: 'learner', services: ['signs', 'questions'], runs: ['android'], updated: '2025-10', unofficial: true,
    extra: { fr: 'Écrit qu’elle ne remplace ni l’auto-école ni les livres agréés.', en: 'Writes that it replaces neither the driving school nor the approved books.', ar: 'يكتب أنه لا يعوّض مدرسة السياقة ولا الكتب المعتمدة.' } },
  { name: 'Permix – Driving Theory', url: appstore('id6828063434'), focus: 'learner', services: ['signs', 'questions', 'explain', 'mockexam', 'progress', 'directory'], runs: ['ios'], langs: ['fr', 'ar'], updated: '2026-11', person: true,
    extra: { fr: 'Recherche aussi les auto-écoles proches.', en: 'Also searches for nearby driving schools.', ar: 'يبحث أيضاً عن مدارس السياقة القريبة.' } },
  { name: 'Priority DZ - Code de la Route', url: play('com.kouba.carprioritydz'), focus: 'learner', services: ['signs', 'questions', 'explain', 'offline'], runs: ['android'], updated: '2026-12', person: true,
    extra: { fr: 'Ne traite que des priorités aux intersections, étape par étape.', en: 'Covers only right of way at intersections, step by step.', ar: 'يعالج أولويات التقاطعات فقط، خطوة بخطوة.' } },
  { name: 'Rokhsa – Auto Ecole DZ', by: 'SaraVision', url: 'https://rokhsa.saravision.online', focus: 'both', services: ['candidates', 'planning', 'instructors', 'exams', 'payments', 'documents', 'reminders', 'space', 'lessons', 'signs', 'questions', 'mockexam', 'explain', 'audio', 'video'], runs: ['web', 'android'], langs: ['fr', 'ar', 'darja'], offer: 'trial', updated: '2026-11', newCode: true, unofficial: true,
    extra: { fr: 'Le compte de l’élève est créé par son auto-école. Un moniteur IA répond à voix haute.', en: 'The learner’s account is created by their driving school. An AI instructor answers aloud.', ar: 'حساب المترشح تنشئه مدرسته. ويجيب مدرّب بالذكاء الاصطناعي بصوت مسموع.' } },
  { name: 'Rokhsati رخصتي الجزائر', url: 'https://www.rokhsati.online/', focus: 'both', services: ['candidates', 'planning', 'exams', 'payments', 'space', 'lessons', 'signs', 'questions', 'mockexam', 'video', 'maneuvers', 'mechanics'], runs: ['web'], offer: 'part',
    extra: { fr: 'La suite des leçons s’ouvre avec le code donné par l’auto-école de l’élève. S’installe depuis le navigateur.', en: 'The rest of the lessons opens with the code given by the learner’s driving school. Installs from the browser.', ar: 'تُفتح بقية الدروس بكود تعطيه مدرسة المترشح. ويُثبَّت من المتصفح.' } },
  { name: 'SIRDZ', url: 'https://www.sir-dz.com/', focus: 'both', services: ['candidates', 'planning', 'exams', 'space', 'lessons', 'signs', 'questions', 'mockexam', 'video', 'progress'], runs: ['web'], langs: ['fr', 'ar', 'en'], offer: 'part',
    extra: { fr: 'Un espace pour l’auto-école, un autre pour l’élève, annoncé gratuit. La page se dit disponible à Oran, les autres wilayas « bientôt ».', en: 'One space for the driving school, another for the learner, stated as free. The page says it is available in Oran, with the other wilayas “soon”.', ar: 'فضاء للمدرسة وآخر للمترشح يُعلن أنه مجاني. وتقول الصفحة إن الخدمة متوفرة في وهران، وبقية الولايات «قريباً».' } },
  { name: 'Zayla 3D: Code & Créneau', by: 'LRdevelopement', url: play('com.lrdevelopment.zayla.drivingschool'), focus: 'learner', services: ['maneuvers', 'signs', 'questions', 'progress'], runs: ['android'], langs: ['fr', 'ar', 'darja', 'en'], updated: '2026-12',
    extra: { fr: 'Simulateur en 3D du créneau et de l’entrée en garage ; cite des ministères algériens comme sources.', en: '3D simulator for parallel parking and garage entry; names Algerian ministries as its sources.', ar: 'محاكٍ ثلاثي الأبعاد للكرينو والدخول إلى المرآب؛ ويذكر وزارات جزائرية كمصادر.' } },
  { name: 'اختبار رخصة السياقة الجزائر', by: 'Queen Cleopatra', url: play('drivingtest.at.algeria24'), focus: 'learner', services: ['signs', 'questions', 'explain', 'progress'], runs: ['android'], updated: '2026-07', unofficial: true },
  { name: 'السائق المحترف', url: 'https://prdrivers.com/', focus: 'learner', services: ['lessons', 'signs', 'questions', 'mockexam', 'maneuvers'], runs: ['web'], offer: 'part',
    extra: { fr: 'Site rattaché à une auto-école ; les leçons de code sont annoncées gratuites.', en: 'Site attached to a driving school; the code lessons are stated as free.', ar: 'موقع تابع لمدرسة سياقة؛ ودروس قانون المرور معلنة مجانية.' } },
  { name: 'تعلّم لرخصة السياقة في الجزائر', url: play('com.abdellaouiali.moror'), focus: 'learner', services: ['lessons', 'signs', 'questions'], runs: ['android'], updated: '2026-07', person: true, unofficial: true },
  { name: 'قانون المرور الجزائري', by: 'DZ Soft Studio', url: play('com.dzsoft.coderoute'), focus: 'learner', services: ['signs', 'questions', 'mockexam'], runs: ['android'], offer: 'free', updated: '2025-12' },
];
const isAr = (s) => /^[\u0600-\u06ff]/.test(s);
ROWS.sort((a, b) => (isAr(a.name) - isAr(b.name)) || a.name.localeCompare(b.name, isAr(a.name) ? 'ar' : 'fr'));

export const DRIVING_CODE = [
  { name: 'Symloop', url: 'https://symloop.com/services/mobile/', city: 'alger', focus: 'builder', self: true, services: ['custom'],
    note: { fr: 'Ne vend ni cours de code ni logiciel d’auto-école prêt à l’emploi : construit des applications iOS et Android, des plateformes web et des logiciels sur mesure, avec un périmètre écrit avant de commencer, une démonstration toutes les deux semaines et le code au nom du client, avec des équipes à Alger et à Sétif.', en: 'It sells neither driving-code lessons nor ready-made driving-school software: it builds iOS and Android apps, web platforms and custom software, with a written scope before starting, a demo every two weeks and the code in the client’s name, with teams in Algiers and Sétif.', ar: 'لا تبيع دروس قانون المرور ولا برنامجاً جاهزاً لمدارس السياقة: تبني تطبيقات iOS وAndroid ومنصات ويب وبرمجيات على المقاس، بنطاق مكتوب قبل البدء وعرض كل أسبوعين والكود باسم الزبون، بفرق في الجزائر العاصمة وسطيف.' } },
  ...ROWS.map((x) => ({ ...x, note: { fr: noteOf(x, 'fr'), en: noteOf(x, 'en'), ar: noteOf(x, 'ar') } })),
];
