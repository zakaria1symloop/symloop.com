// Data, arithmetic and words of the figures of tricot-laine.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French, English and
// Arabic. Everything here is constructed. Two kinds of arithmetic are real: one chance in two or in four when somebody taps at random, and halving 64 again and again.
// The figures, the sentences under them, the captions, the page and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const count = (L, f) => L.filter(f).length;

// ── the scene ─────────────────────────────────────────────────────────────
export const SCENE = { soirs: 90, minutes: 10, questions: 60, mots: 600 };

// ── 1. what does the exercise ask for? ────────────────────────────────────
export const EXO = ['deux', 'quatre', 'ecrire', 'dire']; export const EXO_DEF = 'quatre';
// images: pictures on the screen (0 = nothing to tap); voix: the answer is said aloud and recorded
const EX1 = { deux: { images: 2, voix: false }, quatre: { images: 4, voix: false }, ecrire: { images: 0, voix: false }, dire: { images: 0, voix: true } };
export const ECOUTE = 5; // seconds for each answer
export const exo = (k) => { const q = EX1[k]; const n = SCENE.questions; const voix = q.voix ? n : 0; return { images: q.images, hasard: q.images ? n / q.images : 0, voix, minutes: (voix * ECOUTE) / 60 }; };

// ── 2. tonight's words and the pile of next month ─────────────────────────
export const DELAIS = [1, 3, 7, 14, 30]; export const S_REV = 8; export const S_NEUF = 20; export const PI = { min: 4, max: 20, step: 4, def: 8 }; export const SOIR_P = 40;
export const pile = (n, soir) => { const rev = n * count(DELAIS, (d) => d < soir); const s = n * S_NEUF + rev * S_REV; return { rev, s, min: s / 60 }; };
export const pileDe = (n) => { const a = pile(n, 1); const b = pile(n, SOIR_P); return { rev: b.rev, s1: a.s, m40: b.min, trop: Math.max(0, b.min - SCENE.minutes) }; };

// ── 3. six families of sentences, eight calls ─────────────────────────────
export const FAM = ['salut', 'repeter', 'epeler', 'absent', 'message', 'transfert']; export const FAM_DEF = { salut: true };
export const PHRASES = {
  salut: ['Good morning, Example Tiles, how can I help you?', 'You are through to the front desk.', 'Who is calling, please?', 'May I ask what it is about?'],
  repeter: ['Sorry, could you say that again, please?', 'Could you speak more slowly, please?', 'Did you say Tuesday or Thursday?', 'One moment, I am writing it down.'],
  epeler: ['Could you spell your name, please?', 'Is that B for Bravo or P for Papa?', 'What number can we call you back on?', 'Let me read the number back to you.'],
  absent: ['I am afraid the export manager is out today.', 'The export manager is in a meeting until eleven.', 'The export manager will be back on Monday.', 'Would you like to call back later?'],
  message: ['Can I take a message?', 'Who is the message for?', 'I will pass on your message this morning.', 'Someone will call you back before noon.'],
  transfert: ['Could you hold the line, please?', 'I am putting you through to shipping.', 'The line is busy, would you like to hold?', 'Thank you for calling, goodbye.'],
};
export const APPELS = [
  { dit: 'Good morning, could you put me through to shipping, please?', faut: ['salut', 'transfert'] },
  { dit: 'Hello, our visit is on Thursday at nine.', faut: ['salut', 'repeter'] },
  { dit: 'Is the export manager there, please?', faut: ['salut', 'absent'] },
  { dit: 'Shipping, please, I am calling from the road.', faut: ['salut', 'repeter', 'transfert'] },
  { dit: 'I am a new customer, could you send me your catalogue?', faut: ['salut', 'repeter', 'epeler'] },
  { dit: 'Could you tell the export manager that I called?', faut: ['salut', 'repeter', 'absent', 'message'] },
  { dit: 'I have a message about order four one seven.', faut: ['salut', 'repeter', 'epeler', 'message'] },
  { dit: 'The export manager was going to call me, and my truck is waiting.', faut: FAM },
];
export const ETATS3 = span(0, 63).map((z) => Object.fromEntries(FAM.map((f, i) => [f, !!((z >> i) & 1)])));
export const appels = (st) => { const L = FAM.filter((f) => st[f]); return { L, n: L.length, phrases: L.reduce((a, f) => a + PHRASES[f].length, 0), tenus: count(APPELS, (a) => a.faut.every((f) => st[f])) }; };

// ── 4. six questions, sixty-four lessons ──────────────────────────────────
export const LECONS = 64; export const PL = { min: 1, max: 6, step: 1, def: 3 }; export const CIBLE = 23;
// each answer keeps the half that holds the lesson of this learner
export const placement = (n) => { let a = 1; let b = LECONS; for (let i = 0; i < n; i += 1) { const m = (a + b - 1) / 2; if (CIBLE <= m) b = m; else a = m + 1; } return { a, b, reste: b - a + 1, ecartes: LECONS - (b - a + 1) }; };

// ── 5. the class on Monday: 24 learners, five of whom cannot hold a call ──
export const RAP = ['series', 'minutes', 'tout', 'un']; export const RAP_DEF = 'series';
// s: evenings in a row; m: minutes in the week; non: cannot yet hold a call; pret: had prepared the call that was recorded
export const CLASSE = [[12, 40], [34, 55], [8, 35], [90, 70, 'non'], [21, 50], [6, 30], [15, 45], [45, 60], [1, 12, 'non'], [27, 50], [9, 40], [18, 45], [30, 60, 'pret'], [5, 30], [60, 70], [11, 35], [7, 40], [4, 16, 'non'], [24, 55], [13, 40], [38, 65], [16, 50, 'non'], [10, 35], [52, 60]].map(([s, m, z]) => ({ s, m, non: !!z, pret: z === 'pret' }));
export const PAR = 6; export const S_ENR = 10; export const SEUIL = { series: 3, minutes: 20 };
export const vu = (k, e) => ({ series: e.s < SEUIL.series, minutes: e.m < SEUIL.minutes, tout: e.non, un: e.non && !e.pret }[k]);
export const chiffre = (k, e) => ({ series: e.s, minutes: e.m, tout: PAR, un: 1 }[k]);
export const rapport = (k) => { const n = CLASSE.length; const ouvrir = k === 'tout' ? n * PAR : n; const ecouter = k === 'tout' || k === 'un' ? ouvrir : 0; return { ouvrir, minutes: (ecouter * S_ENR) / 60, trouves: count(CLASSE, (e) => vu(k, e) && e.non), signales: count(CLASSE, (e) => vu(k, e)), sur: count(CLASSE, (e) => e.non) }; };

// ── sound files of the lessons ────────────────────────────────────────────
export const AUDIO = (() => { const phrases = FAM.reduce((a, f) => a + PHRASES[f].length, 0); const s = phrases * 2 * 4; return { phrases, s, ko: (s * 32) / 8 }; })();

// ── words: shared tools ───────────────────────────────────────────────────
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the form of the noun that follows the last two digits
const cnt = (n, none, one, two, few, many, hund, w) => { const r = n % 100; return n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${r >= 3 && r <= 10 ? few : r >= 11 ? many : hund}`; };
export const nuqtaAr = (n) => cnt(n, 'لا نقطة', 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة', 'نقطة', arF);
export const ijabaAr = (n) => cnt(n, 'لا إجابة', 'إجابة واحدة', 'إجابتان', 'إجابات', 'إجابة', 'إجابة', arF);
export const daqiqaAr = (n) => cnt(n, 'لا دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', 'دقيقة', arF);
export const murajaaAr = (n) => cnt(n, 'لا مراجعة', 'مراجعة واحدة', 'مراجعتان', 'مراجعات', 'مراجعة', 'مراجعة', arF);
export const kalimaAr = (n) => cnt(n, 'لا كلمة', 'كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة', 'كلمة', arF);
export const jumlaAr = (n) => cnt(n, 'لا جملة', 'جملة واحدة', 'جملتان', 'جمل', 'جملة', 'جملة', arF);
export const mukalamaAr = (n) => cnt(n, 'لا مكالمة', 'مكالمة واحدة', 'مكالمتان', 'مكالمات', 'مكالمة', 'مكالمة', arF);
export const majmuaAr = (n) => cnt(n, 'لا مجموعة', 'مجموعة واحدة', 'مجموعتان', 'مجموعات', 'مجموعة', 'مجموعة', arF);
export const sualAr = (n) => cnt(n, 'لا سؤال', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', 'سؤال', arM);
export const darsAr = (n) => cnt(n, 'لا درس', 'درس واحد', 'درسان', 'دروس', 'درساً', 'درس', arM);
export const satrAr = (n) => cnt(n, 'لا سطر', 'سطر واحد', 'سطران', 'أسطر', 'سطراً', 'سطر', arM);
export const tasjilAr = (n) => cnt(n, 'لا تسجيل', 'تسجيل واحد', 'تسجيلان', 'تسجيلات', 'تسجيلاً', 'تسجيل', arM);
export const mutaallimAr = (n) => cnt(n, 'لا أحد', 'متعلم واحد', 'متعلمان', 'متعلمين', 'متعلماً', 'متعلم', arM);
const s = (n) => (Math.abs(n) > 1 ? 's' : ''); const es = (n) => (Math.abs(n) === 1 ? '' : 's');
// 80 seconds: « 1 min 20 s » in a sentence, 1:20 in a figure
const duree = (g, t) => { const m = Math.floor(t / 60); const r = t % 60; if (g === 'ar') return `${daqiqaAr(m)}${r ? ` و${r} ثانية` : ''}`; return `${m} min${r ? ` ${r} s` : ''}`; };
export const horloge = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
// French: a non-breaking space before : ; ? ! % and units, and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (min|s|h)(?![a-zà-ÿ])/g, `$1${N}$2`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([q, v]) => [q, typo(v)])) : o);

// ── words: reader controls ────────────────────────────────────────────────
export const XN = {
  fr: { deux: 'Deux images, toucher la bonne', quatre: 'Quatre images, toucher la bonne', ecrire: 'Écrire le mot', dire: 'Dire la phrase, enregistrée' },
  en: { deux: 'Two pictures, tap the right one', quatre: 'Four pictures, tap the right one', ecrire: 'Write the word', dire: 'Say the sentence, recorded' },
  ar: { deux: 'لمس الصورة الصحيحة من صورتين', quatre: 'لمس الصورة الصحيحة من أربع صور', ecrire: 'كتابة الكلمة', dire: 'قول الجملة وتسجيلها' },
};
const XT = {
  fr: { deux: 'Une chance sur deux à chaque question.', quatre: 'Une chance sur quatre à chaque question : c’est l’exercice de la scène.', ecrire: 'On ne tombe pas sur un mot par hasard ; mais rien n’est dit.', dire: 'L’application ne donne aucun point : le professeur écoute.' },
  en: { deux: 'One chance in two at each question.', quatre: 'One chance in four at each question: this is the exercise of the scene.', ecrire: 'Nobody spells a word by accident; but nothing is said.', dire: 'The application gives no points: the teacher listens.' },
  ar: { deux: 'فرصة من اثنتين في كل سؤال.', quatre: 'فرصة من أربع في كل سؤال: هذا هو تمرين المشهد.', ecrire: 'لا يكتب أحد كلمة بالمصادفة، لكن لا شيء يُقال.', dire: 'لا يمنح التطبيق أي نقطة: الأستاذ هو من يستمع.' },
};
const exSay = (g) => (k) => { const q = exo(k); const n = SCENE.questions;
  if (g === 'fr') return `${XN.fr[k]}. Points d’une personne qui ne sait rien et répond au hasard : ${q.hasard} sur ${n}${q.hasard ? ' en moyenne' : ''}. Réponses dites à voix haute : ${q.voix}. Écoute, à ${ECOUTE} secondes par réponse : ${q.minutes} minute${s(q.minutes)}. ${XT.fr[k]} ${EX.fr}`;
  if (g === 'en') return `${XN.en[k]}. Points of a person who knows nothing and answers at random: ${q.hasard} out of ${n}${q.hasard ? ' on average' : ''}. Answers said aloud: ${q.voix}. Listening, at ${ECOUTE} seconds per answer: ${q.minutes} minute${es(q.minutes)}. ${XT.en[k]} ${EX.en}`;
  return `${XN.ar[k]}. نقاط شخص لا يعرف شيئاً ويجيب عشوائياً، من أصل ${n}: ${nuqtaAr(q.hasard)}${q.hasard ? ' في المتوسط' : ''}. الإجابات المنطوقة بصوت مسموع: ${ijabaAr(q.voix)}. الاستماع، بمعدل خمس ثوانٍ لكل إجابة: ${daqiqaAr(q.minutes)}. ${XT.ar[k]} ${EX.ar}`; };
const MN = { fr: (n) => `${n} mots nouveaux par soir`, en: (n) => `${n} new words per evening`, ar: (n) => `${kalimaAr(n)} جديدة كل مساء` };
const piSay = (g) => (n) => { const q = pileDe(n); const t = SCENE.minutes;
  if (g === 'fr') return `${MN.fr(n)}. Soir 1 : ${duree('fr', q.s1)}. Soir ${SOIR_P} : ${q.rev} révisions et ${q.m40} minutes. Dans une soirée de ${t} minutes, ${q.trop ? `cela déborde de ${q.trop} minute${s(q.trop)}` : 'cela tient'}. ${EX.fr}`;
  if (g === 'en') return `${MN.en(n)}. Evening 1: ${duree('en', q.s1)}. Evening ${SOIR_P}: ${q.rev} reviews and ${q.m40} minutes. In an evening of ${t} minutes, ${q.trop ? `this runs over by ${q.trop} minute${es(q.trop)}` : 'this fits'}. ${EX.en}`;
  return `${MN.ar(n)}. المساء الأول: ${duree('ar', q.s1)}. المساء الأربعون: ${murajaaAr(q.rev)} و${daqiqaAr(q.m40)}. ${q.trop ? `مدة المساء عشر دقائق، والزيادة عليها: ${daqiqaAr(q.trop)}` : 'مدة المساء عشر دقائق، وهي تكفي'}. ${EX.ar}`; };
export const FN = {
  fr: { salut: 'Saluer et se présenter', repeter: 'Faire répéter', epeler: 'Épeler, relire un numéro', absent: 'Annoncer une absence', message: 'Prendre un message', transfert: 'Transférer et conclure' },
  en: { salut: 'Greet and say who you are', repeter: 'Ask to repeat', epeler: 'Spell, read back a number', absent: 'Say someone is absent', message: 'Take a message', transfert: 'Transfer and close' },
  ar: { salut: 'التحية والتعريف', repeter: 'طلب الإعادة', epeler: 'التهجئة وقراءة الرقم', absent: 'الإخبار بالغياب', message: 'أخذ رسالة', transfert: 'التحويل والختام' },
};
const apSay = (g) => (st) => { const q = appels(st); const all = APPELS.length; const bas = (t) => t[0].toLowerCase() + t.slice(1); const L = q.L.map((f) => FN[g][f]);
  if (g === 'fr') return `Familles cochées : ${q.n} sur ${FAM.length}${q.n ? ` (${L.map(bas).join(' ; ')})` : ''}. Phrases à apprendre : ${q.phrases}. Appels tenus jusqu’au bout : ${q.tenus} sur ${all}. ${EX.fr}`;
  if (g === 'en') return `Families ticked: ${q.n} out of ${FAM.length}${q.n ? ` (${L.map(bas).join('; ')})` : ''}. Sentences to learn: ${q.phrases}. Calls held to the end: ${q.tenus} out of ${all}. ${EX.en}`;
  return `مجموعات الجمل المختارة من أصل ست: ${majmuaAr(q.n)}${q.n ? ` (${L.join('، ')})` : ''}. الجمل المطلوب تعلمها: ${jumlaAr(q.phrases)}. المكالمات التي تكتمل حتى نهايتها، من أصل ثمانٍ: ${mukalamaAr(q.tenus)}. ${EX.ar}`; };
const QN = { fr: (n) => `${n} question${s(n)} posée${s(n)}`, en: (n) => `${n} question${es(n)} asked`, ar: (n) => (n === 1 ? 'سؤال واحد مطروح' : n === 2 ? 'سؤالان مطروحان' : `${sualAr(n)} مطروحة`) };
const intervalle = { fr: (q) => (q.a === q.b ? `leçon ${q.a}` : `leçons ${q.a} ${q.reste === 2 ? 'et' : 'à'} ${q.b}`), en: (q) => (q.a === q.b ? `lesson ${q.a}` : `lessons ${q.a} ${q.reste === 2 ? 'and' : 'to'} ${q.b}`), ar: (q) => (q.a === q.b ? `الدرس ${q.a}` : q.reste === 2 ? `الدرسان ${q.a} و${q.b}` : `من الدرس ${q.a} إلى الدرس ${q.b}`) };
const plSay = (g) => (n) => { const q = placement(n);
  if (g === 'fr') return `${QN.fr(n)}. Leçons encore possibles : ${q.reste} sur ${LECONS} (${intervalle.fr(q)}). ${q.reste === 1 ? 'Le professeur confirme, ou déplace.' : 'La question suivante coupe ce reste en deux.'} Calcul réel si chaque réponse est fiable ; leçons et apprenant construits.`;
  if (g === 'en') return `${QN.en(n)}. Lessons still possible: ${q.reste} out of ${LECONS} (${intervalle.en(q)}). ${q.reste === 1 ? 'The teacher confirms, or moves the learner.' : 'The next question cuts what remains in two.'} Real arithmetic if every answer is reliable; constructed lessons and learner.`;
  return `${QN.ar(n)}. الدروس التي ما زالت ممكنة، من أصل ${LECONS}: ${darsAr(q.reste)} (${intervalle.ar(q)}). ${q.reste === 1 ? 'يؤكد الأستاذ ذلك أو ينقل المتعلم.' : 'السؤال التالي يقسم الباقي إلى نصفين.'} الحساب حقيقي إذا كانت كل إجابة موثوقة، أما الدروس والمتعلم فمثال مركّب.`; };
export const RN = {
  fr: { series: 'La liste des soirs de suite', minutes: 'La liste des minutes', tout: 'Tous les enregistrements', un: 'Un appel enregistré par apprenant' },
  en: { series: 'The list of streaks', minutes: 'The list of minutes', tout: 'All the recordings', un: 'One recorded call per learner' },
  ar: { series: 'قائمة الأمسيات المتتالية', minutes: 'قائمة الدقائق', tout: 'كل التسجيلات', un: 'مكالمة مسجَّلة لكل متعلم' },
};
const RT = {
  fr: { series: 'La plus longue série de la classe, 90 soirs, appartient à l’un des cinq.', minutes: 'Le temps passé ne dit pas ce qui est su.', tout: 'Personne n’échappe, à condition de trouver ce temps chaque lundi.', un: 'Le cinquième avait préparé cet appel-là ; un autre sera tiré la semaine suivante.' },
  en: { series: 'The longest streak in the class, 90 evenings, belongs to one of the five.', minutes: 'Time spent does not show what is known.', tout: 'Nobody is missed, as long as this time is found every Monday.', un: 'The fifth had prepared that very call; another one will be drawn the following week.' },
  ar: { series: 'أطول سلسلة في القسم، وهي 90 مساءً، تعود إلى أحد الخمسة.', minutes: 'الوقت المبذول لا يبيّن ما هو معروف.', tout: 'لا يفوت أحد، بشرط إيجاد هذا الوقت كل يوم اثنين.', un: 'كان الخامس قد حضّر تلك المكالمة بالذات، وستُسحب له مكالمة أخرى في الأسبوع التالي.' },
};
const raSay = (g) => (k) => { const q = rapport(k); const voix = k === 'tout' || k === 'un';
  if (g === 'fr') return `${RN.fr[k]}. À ouvrir : ${q.ouvrir} ${voix ? 'enregistrements' : 'lignes'}. Écoute : ${q.minutes} minute${s(q.minutes)}. Apprenants en difficulté trouvés : ${q.trouves} sur ${q.sur}. ${RT.fr[k]} ${EX.fr}`;
  if (g === 'en') return `${RN.en[k]}. To open: ${q.ouvrir} ${voix ? 'recordings' : 'lines'}. Listening: ${q.minutes} minute${es(q.minutes)}. Learners in difficulty found: ${q.trouves} out of ${q.sur}. ${RT.en[k]} ${EX.en}`;
  return `${RN.ar[k]}. ما يجب فتحه: ${voix ? tasjilAr(q.ouvrir) : satrAr(q.ouvrir)}. الاستماع: ${daqiqaAr(q.minutes)}. من اكتُشفوا من المتعلمين الخمسة الذين يواجهون صعوبة: ${q.trouves === 5 ? 'الخمسة كلهم' : mutaallimAr(q.trouves)}. ${RT.ar[k]} ${EX.ar}`; };
const fmt = (n) => `${n}`;
const C = {
  fr: { hasard: { label: 'L’exercice du soir', options: XN.fr, say: exSay('fr') }, pile: { label: 'Mots nouveaux par soir', format: fmt, say: piSay('fr') }, appels: { label: 'Les phrases pour', options: FN.fr, say: apSay('fr') }, placement: { label: 'Questions posées', format: fmt, say: plSay('fr') }, lundi: { label: 'Le professeur ouvre', options: RN.fr, say: raSay('fr') } },
  en: { hasard: { label: 'Tonight’s exercise', options: XN.en, say: exSay('en') }, pile: { label: 'New words per evening', format: fmt, say: piSay('en') }, appels: { label: 'The sentences to', options: FN.en, say: apSay('en') }, placement: { label: 'Questions asked', format: fmt, say: plSay('en') }, lundi: { label: 'The teacher opens', options: RN.en, say: raSay('en') } },
  ar: { hasard: { label: 'تمرين المساء', options: XN.ar, say: exSay('ar') }, pile: { label: 'الكلمات الجديدة كل مساء', format: fmt, say: piSay('ar') }, appels: { label: 'مجموعات الجمل', options: FN.ar, say: apSay('ar') }, placement: { label: 'الأسئلة المطروحة', format: fmt, say: plSay('ar') }, lundi: { label: 'يفتح الأستاذ', options: RN.ar, say: raSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const P = pileDe; const A = (...L) => appels(Object.fromEntries(L.map((f) => [f, true]))); const Z = placement; const R = rapport; const X = exo;
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'pour apprendre', 'l’anglais'], titleSize: 72, subtitle: ['90 soirs de suite,', '0 phrase dite à voix haute.'] },
    hasard: { title: 'Combien de points sans rien savoir ?', header: 'Une soirée de 60 questions · exemple construit',
      alt: `Exemple construit, dessiné en tricot. Un panneau de 60 mailles figure les 60 questions d’une soirée. Une maille lâche, qui pend, est un point gagné au hasard par une personne qui ne connaît aucun mot ; une maille en pointillé est une question sans point ; une maille pleine est une réponse dite et enregistrée. Deux images, toucher la bonne : ${X('deux').hasard} points en moyenne. Quatre images : ${X('quatre').hasard} points. Écrire le mot : ${X('ecrire').hasard} point. Dire la phrase : ${X('dire').hasard} point, ${X('dire').voix} réponses dites, ${X('dire').minutes} minutes d’écoute. Dans les trois premiers exercices, aucune réponse n’est dite à voix haute.`,
      nom: XN.fr, l1: { deux: '« shipping » : quelle image ?', quatre: '« shipping » : quelle image ?', ecrire: '« expédition » : écrivez-le', dire: 'On demande l’expédition' }, l2: { deux: 'Au hasard : 1 chance sur 2', quatre: 'Au hasard : 1 chance sur 4', ecrire: 'Au hasard : aucun point', dire: 'Répondez en une phrase' }, l3: { deux: 'rien n’est dit', quatre: 'rien n’est dit', ecrire: 'rien n’est dit', dire: 'le professeur écoute' },
      box: [['Points sur 60', 'sans rien savoir'], ['Réponses dites', 'à voix haute'], ['Minutes', 'd’écoute']], key: ['point de hasard', 'sans point', 'réponse dite'], foot: 'Une maille est une question de la soirée.' },
    pile: { title: 'La pile du soir 40', header: 'Retour après 1, 3, 7, 14 et 30 jours · exemple construit',
      alt: `Exemple construit. Chaque mot nouveau revient après 1, 3, 7, 14 et 30 jours ; 8 secondes par révision, 20 secondes par mot nouveau. Un panier contient 10 pelotes, une par minute d’une soirée de 10 minutes ; les pelotes en trop roulent à côté. En dessous, quarante colonnes tricotées montrent la durée de chaque soir, avec une ligne à 10 minutes. ${span(4, 20, 4).map((n) => `${n} mots : ${P(n).rev} révisions, ${P(n).m40} minutes`).join(' ; ')}. Huit mots tiennent dans la soirée, douze n’y tiennent pas.`,
      nom: MN.fr, soir40: 'Le panier du soir 40', courbe: 'Minutes par soir, du soir 1 au soir 40', un: 'Soir 1', qua: 'Soir 40', dix: '10 min', box: [['Révisions', 'le soir 40'], ['Durée du soir 1', '(min:s)'], ['Minutes', 'le soir 40']], key: ['1 minute', 'minute de trop'], foot: 'Le panier contient une soirée de 10 minutes.' },
    appels: { title: 'De l’appel à la phrase', header: '8 appels, 6 familles de 4 phrases · exemple construit',
      alt: `Exemple construit. Huit ouvrages de tricot, un par appel reçu à l’accueil. Chaque bande tricotée est une famille de phrases que cet appel demande ; une bande en pointillé manque encore. Un bouton de bois marque un ouvrage terminé : l’appel est tenu jusqu’au bout. Saluer seul : ${A('salut').tenus} appel tenu. Avec « faire répéter » : ${A('salut', 'repeter').tenus}. Avec « transférer » en plus : ${A('salut', 'repeter', 'transfert').tenus}. Les six familles : ${A(...FAM).tenus} appels sur 8, avec ${A(...FAM).phrases} phrases.`,
      nom: (n) => `${n} famille${s(n)} sur 6`, fam: { salut: ['Saluer', 'se présenter'], repeter: ['Faire', 'répéter'], epeler: ['Épeler,', 'un numéro'], absent: ['Annoncer', 'une absence'], message: ['Prendre', 'un message'], transfert: ['Transférer,', 'conclure'] },
      app: [['1. Joindre', 'l’expédition'], ['2. Le jour', 'd’une visite'], ['3. Personne', 'absente'], ['4. Mauvaise', 'ligne'], ['5. Nouveau', 'client'], ['6. Absence,', 'message'], ['7. Numéro de', 'commande'], ['8. Un camion', 'attend']], box: [['Appels tenus', 'jusqu’au bout'], ['Phrases', 'à apprendre'], ['Familles', 'cochées']], key: ['phrases sues', 'phrases manquantes', 'appel tenu'], foot: 'Une bande est une famille de 4 phrases.' },
    placement: { title: 'Où commence cette personne ?', header: '64 leçons, de la plus facile à la plus difficile · exemple construit',
      alt: `Un mètre ruban de 64 graduations figure 64 leçons construites, rangées par difficulté. Chaque question plie en deux ce qui reste ; la moitié écartée n’est plus qu’un contour en pointillé. ${span(1, 6).map((n) => `${n} question${s(n)} : ${Z(n).reste} leçon${s(Z(n).reste)}`).join(' ; ')}. Le calcul est réel si chaque réponse est fiable. Dans l’exemple, l’apprenant arrive à la leçon ${CIBLE}.`,
      nom: QN.fr, depart: 'Départ', q: (n) => `Question ${n}`, reste: 'Il reste', inter: (q) => intervalle.fr(q), box: [['Questions', 'posées'], ['Leçons encore', 'possibles'], ['Leçons', 'écartées']], key: ['encore possible', 'écarté'], foot: 'Une graduation est une leçon.' },
    lundi: { title: 'Ce que le professeur voit le lundi', header: 'Une classe de 24, dont 5 en difficulté · exemple construit',
      alt: `Exemple construit. Vingt-quatre pulls pendent à des patères de bois, un par apprenant. Cinq n’ont qu’une manche : ces cinq apprenants ne savent pas encore tenir un appel. Une étiquette nouée marque ceux que le professeur repère. Liste des soirs de suite : ${R('series').ouvrir} lignes, ${R('series').trouves} trouvé sur 5 ; la plus longue série, 90 soirs, appartient à l’un des cinq. Liste des minutes : ${R('minutes').ouvrir} lignes, ${R('minutes').trouves} trouvés. Tous les enregistrements : ${R('tout').ouvrir} à ouvrir, ${R('tout').minutes} minutes, ${R('tout').trouves} trouvés. Un appel enregistré par apprenant : ${R('un').ouvrir} à ouvrir, ${R('un').minutes} minutes, ${R('un').trouves} trouvés.`,
      nom: RN.fr, sous: { series: 'Sous chaque pull : les soirs de suite', minutes: 'Sous chaque pull : les minutes de la semaine', tout: 'Sous chaque pull : les enregistrements', un: 'Sous chaque pull : les enregistrements' }, box: [['À ouvrir', 'le lundi'], ['Minutes', 'd’écoute'], ['Trouvés parmi', 'les 5']], key: ['sait tenir l’appel', 'pas encore', 'repéré'], foot: 'Un pull à une seule manche : appel pas encore tenu.' },
  },
  en: {
    cover: { eyebrow: '2027 guide · Algeria', title: ['App to learn', 'English'], titleSize: 84, subtitle: ['90 evenings in a row,', '0 sentences said aloud.'] },
    hasard: { title: 'How many points for knowing nothing?', header: 'One evening of 60 questions · constructed example',
      alt: `Constructed example, drawn in knitting. A panel of 60 stitches stands for the 60 questions of one evening. A loose, hanging stitch is a point won at random by a person who knows no word at all; a dashed stitch is a question with no point; a full stitch is an answer said aloud and recorded. Two pictures, tap the right one: ${X('deux').hasard} points on average. Four pictures: ${X('quatre').hasard} points. Write the word: ${X('ecrire').hasard} points. Say the sentence: ${X('dire').hasard} points, ${X('dire').voix} answers said aloud, ${X('dire').minutes} minutes of listening. In the first three exercises, no answer is said aloud.`,
      nom: XN.en, l1: { deux: '“shipping”: which picture?', quatre: '“shipping”: which picture?', ecrire: 'You see a parcel: write the word', dire: 'A caller asks for shipping' }, l2: { deux: 'At random: 1 chance in 2', quatre: 'At random: 1 chance in 4', ecrire: 'At random: no points', dire: 'Answer with a sentence' }, l3: { deux: 'nothing is said aloud', quatre: 'nothing is said aloud', ecrire: 'nothing is said aloud', dire: 'the teacher listens' },
      box: [['Points out of 60,', 'knowing nothing'], ['Answers said', 'aloud'], ['Minutes of', 'listening']], key: ['point by chance', 'no point', 'answer said aloud'], foot: 'One stitch is one question of the evening.' },
    pile: { title: 'The pile on evening 40', header: 'Back after 1, 3, 7, 14 and 30 days · constructed example',
      alt: `Constructed example. Each new word comes back after 1, 3, 7, 14 and 30 days; 8 seconds per review, 20 seconds per new word. A basket holds 10 balls of wool, one for each minute of a 10-minute evening; the extra balls roll beside it. Below, forty knitted columns show the length of each evening, with a line at 10 minutes. ${span(4, 20, 4).map((n) => `${n} words: ${P(n).rev} reviews, ${P(n).m40} minutes`).join('; ')}. Eight words fit in the evening, twelve do not.`,
      nom: MN.en, soir40: 'The basket on evening 40', courbe: 'Minutes per evening, from evening 1 to 40', un: 'Evening 1', qua: 'Evening 40', dix: '10 min', box: [['Reviews on', 'evening 40'], ['Length of', 'evening 1 (min:s)'], ['Minutes on', 'evening 40']], key: ['1 minute', 'one minute too many'], foot: 'The basket holds an evening of 10 minutes.' },
    appels: { title: 'From the call to the sentence', header: '8 calls, 6 families of 4 sentences · constructed example',
      alt: `Constructed example. Eight pieces of knitting, one for each call received at the front desk. Each knitted band is a family of sentences that the call needs; a dashed band is still missing. A wooden button marks a finished piece: the call is held to the end. Greeting only: ${A('salut').tenus} calls held. With “ask to repeat”: ${A('salut', 'repeter').tenus}. With “transfer” as well: ${A('salut', 'repeter', 'transfert').tenus}. All six families: ${A(...FAM).tenus} calls out of 8, with ${A(...FAM).phrases} sentences.`,
      nom: (n) => `${n} famil${n === 1 ? 'y' : 'ies'} out of 6`, fam: { salut: ['Greet, say', 'who you are'], repeter: ['Ask to', 'repeat'], epeler: ['Spell, read', 'numbers'], absent: ['Say who', 'is absent'], message: ['Take', 'a message'], transfert: ['Transfer,', 'close'] },
      app: [['1. Reach', 'shipping'], ['2. The day', 'of a visit'], ['3. Someone', 'is absent'], ['4. A bad', 'line'], ['5. A new', 'customer'], ['6. Absent,', 'message'], ['7. An order', 'number'], ['8. A truck', 'is waiting']], box: [['Calls held', 'to the end'], ['Sentences', 'to learn'], ['Families', 'ticked']], key: ['sentences known', 'sentences missing', 'call held'], foot: 'One band is one family of 4 sentences.' },
    placement: { title: 'Where does this person start?', header: '64 lessons, from the easiest to the hardest · constructed example',
      alt: `A tape measure with 64 marks stands for 64 constructed lessons in order of difficulty. Each question folds what remains in two; the half left out is only a dashed outline. ${span(1, 6).map((n) => `${n} question${es(n)}: ${Z(n).reste} lesson${es(Z(n).reste)}`).join('; ')}. The arithmetic is real if every answer is reliable. In the example, the learner arrives at lesson ${CIBLE}.`,
      nom: QN.en, depart: 'Start', q: (n) => `Question ${n}`, reste: 'What is left', inter: (q) => intervalle.en(q), box: [['Questions', 'asked'], ['Lessons still', 'possible'], ['Lessons', 'left out']], key: ['still possible', 'left out'], foot: 'One mark is one lesson.' },
    lundi: { title: 'What the teacher sees on Monday', header: 'A class of 24, 5 of them in difficulty · constructed example',
      alt: `Constructed example. Twenty-four jumpers hang on wooden pegs, one per learner. Five have only one sleeve: these five learners cannot yet hold a call. A tag tied with string marks those the teacher spots. List of streaks: ${R('series').ouvrir} lines, ${R('series').trouves} found out of 5; the longest streak, 90 evenings, belongs to one of the five. List of minutes: ${R('minutes').ouvrir} lines, ${R('minutes').trouves} found. All the recordings: ${R('tout').ouvrir} to open, ${R('tout').minutes} minutes, ${R('tout').trouves} found. One recorded call per learner: ${R('un').ouvrir} to open, ${R('un').minutes} minutes, ${R('un').trouves} found.`,
      nom: RN.en, sous: { series: 'Under each jumper: evenings in a row', minutes: 'Under each jumper: minutes in the week', tout: 'Under each jumper: recordings', un: 'Under each jumper: recordings' }, box: [['To open', 'on Monday'], ['Minutes of', 'listening'], ['Found among', 'the 5']], key: ['can hold the call', 'not yet', 'spotted'], foot: 'A jumper with one sleeve: the call is not held yet.' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق تعلم', 'الإنجليزية'], titleSize: 106, subtitle: ['90 مساءً متتالياً،', 'ولا جملة واحدة بصوت مسموع.'] },
    hasard: { title: 'كم نقطة لمن لا يعرف شيئاً؟', header: 'مساء واحد من 60 سؤالاً · مثال مركّب',
      alt: `مثال مركّب مرسوم بالتريكو. لوح من 60 غرزة يمثل أسئلة المساء الستين. الغرزة الرخوة المتدلية نقطة كسبها عشوائياً شخص لا يعرف أي كلمة، والغرزة ذات الخط المتقطع سؤال بلا نقطة، والغرزة الكاملة إجابة قيلت وسُجلت. لمس الصورة الصحيحة من صورتين: ${nuqtaAr(X('deux').hasard)} في المتوسط. ومن أربع صور: ${nuqtaAr(X('quatre').hasard)}. كتابة الكلمة: ${nuqtaAr(X('ecrire').hasard)}. قول الجملة وتسجيلها: ${nuqtaAr(X('dire').hasard)}، و${ijabaAr(X('dire').voix)} بصوت مسموع، و${daqiqaAr(X('dire').minutes)} من الاستماع. وفي التمارين الثلاثة الأولى لا تُقال أي إجابة بصوت مسموع.`,
      nom: XN.ar, l1: { deux: 'كلمة إنجليزية: أي صورة؟', quatre: 'كلمة إنجليزية: أي صورة؟', ecrire: 'ترى طرداً: اكتب الكلمة', dire: 'متصل يطلب قسم الشحن' }, l2: { deux: 'عشوائياً: فرصة من اثنتين', quatre: 'عشوائياً: فرصة من أربع', ecrire: 'عشوائياً: لا نقطة', dire: 'أجب بجملة كاملة' }, l3: { deux: 'لا شيء يُقال', quatre: 'لا شيء يُقال', ecrire: 'لا شيء يُقال', dire: 'الأستاذ يستمع' },
      box: [['نقاط من 60', 'لمن لا يعرف'], ['إجابات', 'بصوت مسموع'], ['دقائق', 'الاستماع']], key: ['نقطة بالمصادفة', 'بلا نقطة', 'إجابة منطوقة'], foot: 'كل غرزة سؤال من أسئلة المساء.' },
    pile: { title: 'كومة المساء الأربعين', header: 'العودة بعد يوم و3 و7 و14 و30 يوماً · مثال مركّب',
      alt: `مثال مركّب. تعود كل كلمة جديدة بعد يوم واحد، ثم بعد ثلاثة أيام، وسبعة أيام، و14 يوماً، و30 يوماً؛ ثماني ثوانٍ لكل مراجعة، و20 ثانية لكل كلمة جديدة. تتسع السلة لعشر كرات صوف، كرة لكل دقيقة من مساء مدته عشر دقائق، وتتدحرج الكرات الزائدة بجانبها. وتحتها أربعون عموداً محبوكاً تبيّن مدة كل مساء، مع خط عند عشر دقائق. ${span(4, 20, 4).map((n) => `${kalimaAr(n)}: ${murajaaAr(P(n).rev)} و${daqiqaAr(P(n).m40)}`).join('؛ ')}. ثماني كلمات يتسع لها المساء، و12 كلمة لا يتسع لها.`,
      nom: MN.ar, soir40: 'سلة المساء الأربعين', courbe: 'الدقائق في كل مساء، من الأول إلى الأربعين', un: 'المساء الأول', qua: 'المساء الأربعون', dix: '10 دقائق', box: [['المراجعات', 'في المساء الأربعين'], ['مدة المساء الأول', '(دقائق وثوانٍ)'], ['الدقائق', 'في المساء الأربعين']], key: ['دقيقة واحدة', 'دقيقة زائدة'], foot: 'تتسع السلة لمساء مدته عشر دقائق.' },
    appels: { title: 'من المكالمة إلى الجملة', header: '8 مكالمات، و6 مجموعات في كل منها 4 جمل · مثال مركّب',
      alt: `مثال مركّب. ثماني قطع تريكو، قطعة لكل مكالمة تصل إلى الاستقبال. كل شريط محبوك مجموعة جمل تحتاج إليها المكالمة، والشريط ذو الخط المتقطع ما زال ناقصاً. والزر الخشبي علامة على قطعة مكتملة: المكالمة تصل إلى نهايتها. التحية وحدها: ${mukalamaAr(A('salut').tenus)}. مع طلب الإعادة: ${mukalamaAr(A('salut', 'repeter').tenus)}. ومع التحويل أيضاً: ${mukalamaAr(A('salut', 'repeter', 'transfert').tenus)}. المجموعات الست: ${mukalamaAr(A(...FAM).tenus)}، و${jumlaAr(A(...FAM).phrases)}.`,
      nom: (n) => `${majmuaAr(n)} من أصل ست`, fam: { salut: ['التحية', 'والتعريف'], repeter: ['طلب', 'الإعادة'], epeler: ['التهجئة', 'والأرقام'], absent: ['الإخبار', 'بالغياب'], message: ['أخذ', 'رسالة'], transfert: ['التحويل', 'والختام'] },
      app: [['1. طلب', 'قسم الشحن'], ['2. يوم', 'زيارة'], ['3. شخص', 'غائب'], ['4. خط', 'رديء'], ['5. زبون', 'جديد'], ['6. غياب', 'ورسالة'], ['7. رقم', 'طلبية'], ['8. شاحنة', 'تنتظر']], box: [['مكالمات تصل', 'إلى نهايتها'], ['جمل', 'للتعلم'], ['المجموعات', 'المختارة']], key: ['جمل معروفة', 'جمل ناقصة', 'مكالمة مكتملة'], foot: 'كل شريط مجموعة من أربع جمل.' },
    placement: { title: 'من أين يبدأ هذا الشخص؟', header: '64 درساً، من الأسهل إلى الأصعب · مثال مركّب',
      alt: `شريط قياس فيه 64 علامة يمثل 64 درساً مركّباً مرتبة حسب الصعوبة. كل سؤال يطوي الباقي إلى نصفين، ولا يبقى من النصف المستبعد إلا محيط بخط متقطع. ${span(1, 6).map((n) => `${sualAr(n)}: ${darsAr(Z(n).reste)}`).join('؛ ')}. الحساب حقيقي إذا كانت كل إجابة موثوقة. وفي المثال يصل المتعلم إلى الدرس ${CIBLE}.`,
      nom: QN.ar, depart: 'البداية', q: (n) => `السؤال ${n}`, reste: 'ما بقي', inter: (q) => intervalle.ar(q), box: [['الأسئلة', 'المطروحة'], ['دروس ما زالت', 'ممكنة'], ['الدروس', 'المستبعدة']], key: ['ما زال ممكناً', 'مستبعد'], foot: 'كل علامة درس واحد.' },
    lundi: { title: 'ما يراه الأستاذ يوم الاثنين', header: 'قسم من 24 متعلماً، 5 منهم يواجهون صعوبة · مثال مركّب',
      alt: `مثال مركّب. 24 كنزة صوف معلّقة على مشاجب خشبية، كنزة لكل متعلم. خمس منها بكمّ واحد: أصحابها الخمسة لا يستطيعون بعدُ إجراء مكالمة حتى نهايتها. وبطاقة مربوطة بخيط تشير إلى من ينتبه إليه الأستاذ. قائمة الأمسيات المتتالية: ${satrAr(R('series').ouvrir)}، واكتُشف ${mutaallimAr(R('series').trouves)} من الخمسة؛ وأطول سلسلة، وهي 90 مساءً، تعود إلى أحد الخمسة. قائمة الدقائق: ${satrAr(R('minutes').ouvrir)}، واكتُشف ${mutaallimAr(R('minutes').trouves)}. كل التسجيلات: ${tasjilAr(R('tout').ouvrir)}، و${daqiqaAr(R('tout').minutes)}، واكتُشف الخمسة كلهم. مكالمة مسجَّلة لكل متعلم: ${tasjilAr(R('un').ouvrir)}، و${daqiqaAr(R('un').minutes)}، واكتُشف أربعة من الخمسة.`,
      nom: RN.ar, sous: { series: 'تحت كل كنزة: الأمسيات المتتالية', minutes: 'تحت كل كنزة: دقائق الأسبوع', tout: 'تحت كل كنزة: عدد التسجيلات', un: 'تحت كل كنزة: عدد التسجيلات' }, box: [['ما يُفتح', 'يوم الاثنين'], ['دقائق', 'الاستماع'], ['من اكتُشفوا', 'من الخمسة']], key: ['يكمل المكالمة', 'ليس بعد', 'انتبه إليه الأستاذ'], foot: 'كنزة بكمّ واحد: المكالمة لا تكتمل بعد.' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };

// ── numbers listed in the captions ────────────────────────────────────────
const join = (L) => L.join(' · '); const col = (g) => (g === 'fr' ? ' :' : ':');
export const listHasard = (g) => join(EXO.map((k) => `${XN[g][k]}${col(g)} ${exo(k).hasard}/${exo(k).voix}/${exo(k).minutes}`));
export const listPile = (g) => join(span(PI.min, PI.max, PI.step).map((n) => `${g === 'ar' ? kalimaAr(n) : n}${col(g)} ${pileDe(n).rev}/${horloge(pileDe(n).s1)}/${pileDe(n).m40}`));
export const listAppels = () => join(span(1, 6).map((n) => { const q = appels(Object.fromEntries(['salut', 'repeter', 'transfert', 'epeler', 'absent', 'message'].slice(0, n).map((f) => [f, true]))); return `${q.phrases}/${q.tenus}`; }));
export const listPlacement = (g) => join(span(1, 6).map((n) => `${g === 'ar' ? sualAr(n) : n}${col(g)} ${placement(n).reste}`));
export const listLundi = (g) => join(RAP.map((k) => { const q = rapport(k); return `${RN[g][k]}${col(g)} ${q.ouvrir}/${q.minutes}/${q.trouves}`; }));
