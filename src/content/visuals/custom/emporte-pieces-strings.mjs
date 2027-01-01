// Data, arithmetic and words of the figures of emporte-pieces.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French, English and
// Arabic. Everything here is constructed, except the arithmetic of the distance figure: in a free field, the level changes by 20 × log10 of the distance ratio.
// The figures, the sentences under them, the captions, the page and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const count = (L, f) => L.filter(f).length;

// ── the scene: ten words, four evenings, forty attempts ───────────────────
// for each word, the evenings on which « t » was said in place of « k »
export const SOIRS = [[1, 2, 3, 4], [1, 2, 3, 4], [1, 2, 3, 4], [1, 2, 3, 4], [1, 3, 4], [3, 4], [2, 3], [3], [], []];
export const MOTS = {
  fr: ['camion', 'canard', 'cochon', 'couteau', 'cadeau', 'coussin', 'collier', 'kiwi', 'casquette', 'cahier'],
  en: ['cup', 'car', 'cake', 'key', 'cow', 'cat', 'carrot', 'candle', 'kite', 'cookie'],
  ar: ['كلب', 'كتاب', 'كرسي', 'كرة', 'كعكة', 'كأس', 'كوخ', 'كنز', 'كبش', 'كيس'],
};
export const ENFANTS = 30; export const SECONDES = 6;
export const ESSAIS = SOIRS.flatMap((L, m) => span(1, 4).map((s) => ({ m, s, t: L.includes(s) })));
const FAUX = ESSAIS.filter((e) => e.t);
const minutes = (n) => (n * SECONDES) / 60;

// ── 1. four ways to handle the forty attempts ─────────────────────────────
export const QUI = ['appli', 'parent', 'tout', 'un']; export const QUI_DEF = 'appli';
// the parent hears two errors out of three: one wrong attempt in three is congratulated
export const entendu = (e) => FAUX.indexOf(e) % 3 !== 2;
export const bravo = (k, e) => ({ appli: true, parent: !e.t || !entendu(e), tout: false, un: false }[k]);
export const envoye = (k, e) => ({ appli: false, parent: false, tout: true, un: e.s === 1 }[k]);
export const qui = (k) => { const n = count(ESSAIS, (e) => envoye(k, e)); return { faux: count(FAUX, (e) => bravo(k, e)), ecoutes: n, minutes: minutes(n) * ENFANTS }; };

// ── 2. how many recordings are kept for each word ─────────────────────────
// the rule of the example: the first evening, then the last one, then the second, then the third
export const REGLE = [1, 4, 2, 3]; export const EC = { min: 1, max: 4, step: 1, def: 2 };
export const gardes = (n) => REGLE.slice(0, n);
export const touche = (L, n) => L.some((s) => gardes(n).includes(s));
export const ecoutes = (n) => ({ mots: count(SOIRS, (L) => touche(L, n)), sur: count(SOIRS, (L) => L.length > 0), ecoutes: SOIRS.length * n, minutes: minutes(SOIRS.length * n) * ENFANTS, enfant: minutes(SOIRS.length * n) });

// ── 3. a constructed catalogue of 240 words, five criteria ────────────────
// each word: sound, position (d = beginning, m = middle, f = end), syllables, language (a = the one chosen for the child), already practised (1) or not (0)
export const CATALOGUE = 'sd2a1 rd1b0 ld4a0 rf2a1 fd2c1 kd2a0 fd2d0 lf2a0 kd2a0 fd2a0 kd1a0 rm3b0 rd2b1 lm2a1 fd3a1 rd1a0 sd2a0 rd1a0 kd4b0 fm4a1 rm3a1 ld2d0 sm1a0 sd2b0 kd4a0 fm1b0 kd1a0 kf1a0 kd3a0 rd2d0 kd2a0 sm2a0 fd2c0 sd2a0 rf2d0 fd3b0 sf1a1 ld3a0 kf3a1 lm1d1 lf3a0 lm2d0 km3d0 fd2a0 ld2c1 rd1a0 fd4c0 rd1d0 sm3a0 km1a1 fm1c0 rf2b0 lm1a0 kd2d0 lm2a0 sm2a0 sm1d1 rm2b0 fd1a0 lf3a0 rd3a0 rm3c0 fd4a0 kf3a0 ff2a0 kd2c0 kd2d0 rd1c0 sf2a0 sm2b0 kd1a1 sd4b0 kf1a0 rd1a1 sf2a0 rm1a0 km2c0 kf1a0 km3b0 km2c1 kf1d0 km2a1 fm2a0 kd2a1 rd2b1 sf2a1 km2c1 sd3a0 km2a1 kd3c0 kf3a0 ld2a0 fm1a0 sm2b0 ld1c0 ld2a0 sm1a0 kd1b0 kf2d0 ld2a0 rm2a0 km2b0 rm1a0 sd2a0 rm2a0 fm1a0 fd2c0 fm2a0 lf4d0 sd3a0 sd1a0 rd3c0 rm1a1 rd3a1 kf4c0 rf2a0 sd1b0 fd1c0 km3b1 fm2b0 kd4c0 sm1a1 fd2d1 sm2b0 sd3a1 rm2d0 sd3a0 fm1b0 fd1d0 ld1a0 km3d1 kf3c0 rd2c0 km1b0 sd3b0 kd2a0 fm2b0 rd4a0 rd2b0 sd1a1 kd3c0 km4a0 ld2a0 sm1b0 fd4d0 lm3b1 sd3a1 sf3a0 sm2b0 sm3c0 ld2a0 rm4c0 rf2b0 lm3a1 kd3b1 km2a0 fd1c1 sd4c0 rd2a0 lm2a0 fm2c0 kd2a1 kf1a0 kd2a0 sd1a1 ld3a0 lf4a0 rd3a0 kd2c0 fd2a0 ld2b0 kf2b0 rf2c0 rf2b1 lm1a1 fd2c0 kd2c1 rd4b0 kd3b0 kf2d0 rd2a1 fm4b1 km2a0 ld2b0 rm2c0 rm1a0 km2c0 kd2a0 kd2c0 ld1b0 fd1a1 kd1a0 kf2a0 km2a0 ld2a0 sd4d0 km2a0 kd3b1 fd2a0 kf1d1 fm1a0 rd2b0 sd1c0 kf3a0 kd2c1 rf3a1 sf2d1 km2a1 lm3a1 fd1a0 sd3a0 lm1b0 rd1a0 ld3a1 fm2c0 lm3a0 rd1b1 kd2c0 kd2b0 rm2a0 rd1c1 rf4d0 sf2a0 sd2d0 sm1a1 sm3c0 rd2b0 lf2a1 rd2d0 sd2a0 km2b0 rf1d0 lf1a0 kd1d0 sd2a0 kf2a1 lm1a0 kd2a0 ld2c0 rd1a0'.split(' ').map((w, i) => ({ i, son: w[0], place: w[1], syl: Number(w[2]), langue: w[3], vu: w[4] === '1' }));
export const TESTS = { son: (w) => w.son === 'k', debut: (w) => w.place === 'd', syl: (w) => w.syl <= 2, langue: (w) => w.langue === 'a', neuf: (w) => !w.vu };
export const CRITERES = Object.keys(TESTS); export const CRIT_DEF = { son: true };
export const ETATS3 = span(0, 31).map((z) => Object.fromEntries(CRITERES.map((c, i) => [c, !!((z >> i) & 1)])));
export const rates = (w) => CRITERES.filter((c) => !TESTS[c](w));
export const criteres = (st) => { const L = CRITERES.filter((c) => st[c]); const reste = count(CATALOGUE, (w) => L.every((c) => TESTS[c](w))); return { L, n: L.length, reste, ecartes: CATALOGUE.length - reste }; };

// ── 4. the distance between the mouth and the telephone ───────────────────
export const DI = { min: 10, max: 80, step: 10, def: 40 }; export const REF = 20; export const VOIX = 60; export const PIECE = 48; export const TROP = 15; export const ECART = 6;
const r1 = (x) => Math.round(x * 10 + 1e-9) / 10 + 0;
export const distance = (d) => { const c = r1(-20 * Math.log10(d / REF)); const ecart = r1(VOIX + c - PIECE); return { c, voix: r1(VOIX + c), ecart, mot: d < TROP ? 'pres' : ecart >= ECART ? 'bon' : 'loin' }; };

// ── 5. four circuits of the voice ─────────────────────────────────────────
export const CIRCUITS = ['groupe', 'service', 'serveur', 'telephone']; export const CIR_DEF = 'groupe';
// lieux: the places where the recording exists one hour after the evening; gens: the people who can listen to it; demander: the places where somebody must be asked to delete it
export const CARTE = {
  groupe: { lieux: ['tel1', 'tel2', 'telg', 'telo', 'tels', 'serm'], gens: ['parent1', 'ortho', 'parent2', 'mamie', 'secret'], demander: ['tel1', 'tel2', 'telg', 'telo', 'tels', 'serm'] },
  service: { lieux: ['serv', 'sera', 'sauv'], gens: ['parent', 'ortho', 'admin', 'tiers'], demander: ['serv', 'sera', 'sauv'] },
  serveur: { lieux: ['sera', 'sauv'], gens: ['parent', 'ortho', 'admin'], demander: ['sera', 'sauv'] },
  telephone: { lieux: ['telf'], gens: ['parent', 'ortho'], demander: [] },
};
export const circuit = (k) => ({ lieux: CARTE[k].lieux.length, gens: CARTE[k].gens.length, demandes: CARTE[k].demander.length });

// ── words: shared tools ───────────────────────────────────────────────────
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the form of the noun that follows the last two digits
const cnt = (n, none, one, two, few, many, hund, w) => { const r = n % 100; return n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${r >= 3 && r <= 10 ? few : r >= 11 ? many : hund}`; };
export const muhawalaAr = (n) => cnt(n, 'لا محاولة', 'محاولة واحدة', 'محاولتان', 'محاولات', 'محاولة', 'محاولة', arF);
export const tasjilAr = (n) => cnt(n, 'لا تسجيل', 'تسجيل واحد', 'تسجيلان', 'تسجيلات', 'تسجيلاً', 'تسجيل', arM);
export const daqiqaAr = (n) => cnt(n, 'لا دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', 'دقيقة', arF);
export const kalimaAr = (n) => cnt(n, 'لا كلمة', 'كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة', 'كلمة', arF);
export const miyarAr = (n) => cnt(n, 'لا معيار', 'معيار واحد', 'معياران', 'معايير', 'معياراً', 'معيار', arM);
export const makanAr = (n) => cnt(n, 'لا مكان', 'مكان واحد', 'مكانان', 'أماكن', 'مكاناً', 'مكان', arM);
export const shakhsAr = (n) => cnt(n, 'لا أحد', 'شخص واحد', 'شخصان', 'أشخاص', 'شخصاً', 'شخص', arM);
export const talabAr = (n) => cnt(n, 'لا طلب', 'طلب واحد', 'طلبان', 'طلبات', 'طلباً', 'طلب', arM);
const s = (n) => (Math.abs(n) > 1 ? 's' : ''); const es = (n) => (Math.abs(n) === 1 ? '' : 's');
// decimals: a comma in French, a point in English and Arabic
export const dec = (g, x, d = 1) => { const t = Math.abs(x).toFixed(d); return g === 'fr' ? t.replace('.', ',') : t; };
export const signe = (x) => (x > 0 ? '+' : x < 0 ? '\u2212' : '');
// French: a non-breaking space before : ; ? ! % and units, and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (dB|cm)(?![a-zà-ÿ])/g, `$1${N}$2`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([q, v]) => [q, typo(v)])) : o);

// ── words: reader controls ────────────────────────────────────────────────
export const QN = {
  fr: { appli: 'L’application transcrit et félicite', parent: 'Le parent juge', tout: 'Tout part chez l’orthophoniste', un: '« C’est enregistré », et un enregistrement par mot' },
  en: { appli: 'The app transcribes and congratulates', parent: 'The parent judges', tout: 'Everything goes to the speech therapist', un: '“It is recorded”, and one recording per word' },
  ar: { appli: 'يكتب التطبيق الكلمة ويهنّئ', parent: 'الولي يحكم', tout: 'يُرسل كل شيء إلى أخصائي الأرطوفونيا', un: '«تم التسجيل»، وتسجيل واحد لكل كلمة' },
};
const QT = {
  fr: { appli: 'Elle écrit le mot attendu à chaque essai.', parent: 'Dans l’exemple, le parent entend deux erreurs sur trois.', tout: 'Rien n’échappe, à condition de trouver ce temps chaque semaine.', un: 'Une règle choisit l’enregistrement du premier soir.' },
  en: { appli: 'It writes the expected word at every attempt.', parent: 'In the example, the parent hears two errors out of three.', tout: 'Nothing is missed, as long as this time is found every week.', un: 'A rule picks the recording of the first evening.' },
  ar: { appli: 'يكتب الكلمة المنتظرة في كل محاولة.', parent: 'في المثال، يسمع الولي خطأين من كل ثلاثة أخطاء.', tout: 'لا يفوت شيء، بشرط إيجاد هذا الوقت كل أسبوع.', un: 'تختار قاعدة مكتوبة تسجيل المساء الأول.' },
};
const quSay = (g) => (k) => { const q = qui(k); const n = FAUX.length;
  if (g === 'fr') return `${QN.fr[k]}. Essais avec « t » félicités : ${q.faux} sur ${n}. Enregistrements à écouter : ${q.ecoutes} par enfant. Écoute par semaine pour ${ENFANTS} enfants : ${q.minutes} minute${s(q.minutes)}. ${QT.fr[k]} ${EX.fr}`;
  if (g === 'en') return `${QN.en[k]}. Attempts with “t” congratulated: ${q.faux} out of ${n}. Recordings to listen to: ${q.ecoutes} per child. Listening per week for ${ENFANTS} children: ${q.minutes} minute${es(q.minutes)}. ${QT.en[k]} ${EX.en}`;
  return `${QN.ar[k]}. المحاولات التي نُطق فيها «ت» ونالت تهنئة، من أصل ${n}: ${muhawalaAr(q.faux)}. التسجيلات التي يجب الاستماع إليها لكل طفل: ${tasjilAr(q.ecoutes)}. الاستماع في الأسبوع لـ${ENFANTS} طفلاً: ${daqiqaAr(q.minutes)}. ${QT.ar[k]} ${EX.ar}`; };
export const EN = { fr: (n) => `${n} enregistrement${s(n)} gardé${s(n)} par mot`, en: (n) => `${n} recording${es(n)} kept per word`, ar: (n) => `${n === 2 ? 'تسجيلان محفوظان' : n === 1 ? 'تسجيل واحد محفوظ' : `${tasjilAr(n)} محفوظة`} لكل كلمة` };
const ER = {
  fr: { 1: 'le premier soir', 2: 'le premier et le dernier soir', 3: 'le premier, le deuxième et le dernier soir', 4: 'les quatre soirs' },
  en: { 1: 'the first evening', 2: 'the first and the last evening', 3: 'the first, the second and the last evening', 4: 'all four evenings' },
  ar: { 1: 'المساء الأول', 2: 'المساء الأول والأخير', 3: 'المساء الأول والثاني والأخير', 4: 'الأمسيات الأربع' },
};
const ecSay = (g) => (n) => { const q = ecoutes(n); const r = q.sur - q.mots;
  if (g === 'fr') return `${EN.fr(n)} : ${ER.fr[n]}. Mots où l’erreur est entendue : ${q.mots} sur ${q.sur}${r ? ` ; ${r} échappe${r > 1 ? 'nt' : ''}` : ' ; aucun n’échappe'}. Écoute : ${q.enfant} minute${s(q.enfant)} par enfant, ${q.minutes} minutes pour ${ENFANTS} enfants. ${EX.fr}`;
  if (g === 'en') return `${EN.en(n)}: ${ER.en[n]}. Words in which the error is heard: ${q.mots} out of ${q.sur}; ${r ? `${r} missed` : 'none missed'}. Listening: ${q.enfant} minute${es(q.enfant)} per child, ${q.minutes} minutes for ${ENFANTS} children. ${EX.en}`;
  return `${EN.ar(n)}: ${ER.ar[n]}. الكلمات التي سُمع فيها الخطأ، من أصل ${kalimaAr(q.sur)}: ${kalimaAr(q.mots)}؛ وما فات: ${r ? kalimaAr(r) : 'لا شيء'}. الاستماع: ${daqiqaAr(q.enfant)} لكل طفل، و${q.minutes} دقيقة لـ${ENFANTS} طفلاً. ${EX.ar}`; };
export const CN = {
  fr: { son: 'Le son « k »', debut: 'Au début du mot', syl: 'Deux syllabes au plus', langue: 'La langue de la maison', neuf: 'Pas encore travaillé' },
  en: { son: 'The sound “k”', debut: 'At the start of the word', syl: 'Two syllables at most', langue: 'The language spoken at home', neuf: 'Not practised yet' },
  ar: { son: 'الصوت «ك»', debut: 'في أول الكلمة', syl: 'مقطعان على الأكثر', langue: 'لغة البيت', neuf: 'لم يُتدرّب عليها بعد' },
};
const crSay = (g) => (st) => { const q = criteres(st); const all = CATALOGUE.length; const L = q.L.map((c) => CN[g][c]); const bas = (t) => t[0].toLowerCase() + t.slice(1);
  if (g === 'fr') return `Critères cochés : ${q.n} sur ${CRITERES.length}${q.n ? ` (${L.map(bas).join(', ')})` : ''}. Mots restants : ${q.reste} sur ${all}. ${q.n === 5 ? 'C’est la liste de la scène. ' : ''}Catalogue construit.`;
  if (g === 'en') return `Criteria ticked: ${q.n} out of ${CRITERES.length}${q.n ? ` (${L.map(bas).join(', ')})` : ''}. Words left: ${q.reste} out of ${all}. ${q.n === 5 ? 'This is the list of the scene. ' : ''}Constructed catalogue.`;
  return `المعايير المختارة من أصل خمسة: ${miyarAr(q.n)}${q.n ? ` (${L.join('، ')})` : ''}. الكلمات الباقية من أصل ${all}: ${kalimaAr(q.reste)}. ${q.n === 5 ? 'هذه قائمة المشهد. ' : ''}قائمة كلمات في مثال مركّب.`; };
export const DM = {
  fr: { pres: 'Trop près : éloignez un peu le téléphone.', bon: 'C’est bon. À vous.', loin: 'Rapprochez le téléphone.' },
  en: { pres: 'Too close: move the phone back a little.', bon: 'That is good. Your turn.', loin: 'Move the phone closer.' },
  ar: { pres: 'قريب جداً: أبعِد الهاتف قليلاً.', bon: 'المسافة مناسبة. تفضّل.', loin: 'قرّب الهاتف.' },
};
const diSay = (g) => (d) => { const q = distance(d); const c = `${signe(q.c)}${dec(g, q.c)}`;
  if (g === 'fr') return `Téléphone à ${d} cm. Niveau de la voix : ${dec(g, q.voix)} dB${d === REF ? ', la référence' : `, soit ${c} dB par rapport à ${REF} cm`}. Pièce avec une télévision : ${PIECE} dB. Écart : ${dec(g, q.ecart)} dB. Le parent lit : « ${DM.fr[q.mot]} » Niveaux construits ; calcul en champ libre.`;
  if (g === 'en') return `Phone at ${d} cm. Level of the voice: ${dec(g, q.voix)} dB${d === REF ? ', the reference' : `, or ${c} dB compared with ${REF} cm`}. Room with a television: ${PIECE} dB. Gap: ${dec(g, q.ecart)} dB. The parent reads: “${DM.en[q.mot]}” Constructed levels; free-field calculation.`;
  return `الهاتف على بعد ${d} سم. مستوى الصوت: ${dec(g, q.voix)} ديسيبل${d === REF ? '، وهو المرجع' : `، أي ${q.c > 0 ? 'بزيادة' : 'بنقص'} ${dec(g, q.c)} ديسيبل مقارنة بـ${REF} سم`}. غرفة فيها تلفاز: ${PIECE} ديسيبل. الفارق: ${dec(g, q.ecart)} ديسيبل. يقرأ الولي: «${DM.ar[q.mot]}» المستويات في مثال مركّب، والحساب في مجال حر.`; };
export const BN = {
  fr: { groupe: 'Un groupe de messagerie', service: 'Un service de transcription et le serveur', serveur: 'Le serveur de l’application seulement', telephone: 'Le téléphone de la famille seulement' },
  en: { groupe: 'A messaging group', service: 'A transcription service and the server', serveur: 'The application’s server only', telephone: 'The family’s phone only' },
  ar: { groupe: 'مجموعة في تطبيق مراسلة', service: 'خدمة تحويل الصوت إلى نص مع الخادم', serveur: 'خادم التطبيق فقط', telephone: 'هاتف العائلة فقط' },
};
const ciSay = (g) => (k) => { const q = circuit(k);
  if (g === 'fr') return `${BN.fr[k]}. L’enregistrement existe dans ${q.lieux} endroit${s(q.lieux)} ; ${q.gens} personnes peuvent l’écouter ; ${q.demandes} suppression${s(q.demandes)} à demander. Carte construite, à refaire avec les réponses écrites de vos fournisseurs.`;
  if (g === 'en') return `${BN.en[k]}. The recording exists in ${q.lieux} place${es(q.lieux)}; ${q.gens} people can listen to it; ${q.demandes} deletion${es(q.demandes)} to ask for. Constructed map, to be redrawn with the written answers of your suppliers.`;
  return `${BN.ar[k]}. الأماكن التي يوجد فيها التسجيل: ${makanAr(q.lieux)}. من يستطيع الاستماع إليه: ${shakhsAr(q.gens)}. طلبات الحذف اللازمة: ${talabAr(q.demandes)}. خريطة في مثال مركّب، تُرسم من جديد بعد أجوبة مكتوبة من المورّدين.`; };
const C = {
  fr: { bravo: { label: 'Qui dit « bravo » ?', options: QN.fr, say: quSay('fr') }, ecoutes: { label: 'Enregistrements gardés par mot', format: (n) => `${n}`, say: ecSay('fr') }, criteres: { label: 'On garde les mots avec', options: CN.fr, say: crSay('fr') }, distance: { label: 'Distance du téléphone', format: (d) => `${d} cm`, say: diSay('fr') }, bocaux: { label: 'La voix passe par', options: BN.fr, say: ciSay('fr') } },
  en: { bravo: { label: 'Who says “well done”?', options: QN.en, say: quSay('en') }, ecoutes: { label: 'Recordings kept per word', format: (n) => `${n}`, say: ecSay('en') }, criteres: { label: 'Keep the words with', options: CN.en, say: crSay('en') }, distance: { label: 'Distance of the phone', format: (d) => `${d} cm`, say: diSay('en') }, bocaux: { label: 'The voice goes through', options: BN.en, say: ciSay('en') } },
  ar: { bravo: { label: 'من يقول «أحسنت»؟', options: QN.ar, say: quSay('ar') }, ecoutes: { label: 'عدد التسجيلات المحفوظة لكل كلمة', format: (n) => `${n}`, say: ecSay('ar') }, criteres: { label: 'نحتفظ بالكلمات حسب', options: CN.ar, say: crSay('ar') }, distance: { label: 'بُعد الهاتف', format: (d) => `${d} سم`, say: diSay('ar') }, bocaux: { label: 'يمر الصوت عبر', options: BN.ar, say: ciSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const Q = qui; const K = ecoutes; const R = (...L) => criteres(Object.fromEntries(L.map((c) => [c, true]))).reste; const V = distance; const Z = circuit;
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'd’orthophonie'], titleSize: 76, subtitle: ['« Bravo ! », 40 fois sur 40.', 'L’enfant disait « tamion ».'] },
    bravo: { title: 'Qui dit « bravo » ?', header: '10 mots, 4 soirs, 40 essais · exemple construit',
      alt: `Exemple construit, dessiné en biscuits sur la table d’un pâtissier. Quarante biscuits : dix mots en colonnes, quatre soirs en rangées. Une étoile entière est un essai où le son « k » est dit ; une étoile à laquelle il manque une pointe est un essai où l’enfant dit « t ». Il y en a ${FAUX.length}. L’application transcrit et félicite : l’emporte-pièce est posé sur chaque biscuit et cache la pointe absente, ${Q('appli').faux} essais avec « t » reçoivent un fanion « bravo », 0 minute d’écoute. Le parent juge : ${Q('parent').faux} sont félicités, 0 minute. Tout part chez l’orthophoniste : ${Q('tout').faux} félicité, 40 biscuits sur la grille, ${Q('tout').minutes} minutes par semaine pour ${ENFANTS} enfants. Un enregistrement par mot : ${Q('un').faux} félicité, 10 biscuits sur la grille, ${Q('un').minutes} minutes.`,
      nom: QN.fr, dit: 'L’enfant dit : « tamion »', l2: { appli: 'L’application écrit : « camion »', parent: 'Le parent entend 2 erreurs sur 3', tout: 'L’écran dit : « C’est enregistré »', un: 'L’écran dit : « C’est enregistré »' }, l3: { appli: 'et elle dit : « Bravo ! »', parent: 'et il dit bravo aux autres', tout: '40 enregistrements à écouter', un: '10 enregistrements à écouter' }, soir: (n) => `Soir ${n}`, box: [['Essais avec « t »', 'félicités'], ['À écouter', 'par enfant'], ['Minutes pour', '30 enfants']], key: ['« k » est dit', '« t » est dit', '« bravo »', 'mot attendu réécrit', 'à écouter'], foot: 'Une colonne est un mot, une rangée est un soir.' },
    ecoutes: { title: 'Combien d’enregistrements garder ?', header: '10 mots, 4 soirs, une règle écrite · exemple construit',
      alt: `Exemple construit. Dix mots, et pour chacun quatre places, une par soir. Les enregistrements gardés sont des biscuits posés sur une petite grille ; les autres ne sont qu’un contour en pointillé. Une étoile sans sa pointe du haut est un essai où « t » est dit. L’erreur existe dans ${K(4).sur} mots. Un enregistrement par mot, le premier soir : erreur entendue dans ${K(1).mots} mots, ${K(1).minutes} minutes pour ${ENFANTS} enfants. Deux, le premier et le dernier soir : ${K(2).mots} mots, ${K(2).minutes} minutes. Trois : ${K(3).mots} mots, ${K(3).minutes} minutes. Quatre : ${K(4).mots} mots, ${K(4).minutes} minutes. Un ruban marque les mots où l’erreur est entendue.`,
      nom: EN.fr, soir: 'Soir', mots: MOTS.fr, box: [['Mots où l’erreur', 'est entendue'], ['Minutes', 'par enfant'], ['Minutes pour', '30 enfants']], key: ['gardé, « k »', 'gardé, « t »', 'non gardé', 'erreur entendue'], foot: 'L’erreur est présente dans 8 des 10 mots.' },
    criteres: { title: 'Un exercice n’est pas un mot', header: 'Un catalogue de 240 mots avec image · exemple construit',
      alt: `Exemple construit. Une grande plaque de four porte 240 petits biscuits, un par mot du catalogue. Les étoiles sont les mots du son « k » ; les lunes, feuilles, poissons et gouttes sont ceux d’autres sons. Chaque critère coché retire des biscuits, dont il ne reste que le contour. Le son « k » : ${R('son')} mots restent. Avec le début du mot : ${R('son', 'debut')}. Avec deux syllabes au plus : ${R('son', 'debut', 'syl')}. Avec la langue de la maison : ${R('son', 'debut', 'syl', 'langue')}. Avec les mots pas encore travaillés : ${R(...CRITERES)}, la liste de la scène.`,
      nom: (n) => `Critères cochés : ${n} sur 5`, cols: { son: ['Son', '« k »'], debut: ['Au début', 'du mot'], syl: ['2 syllabes', 'au plus'], langue: ['Langue de', 'la maison'], neuf: ['Pas encore', 'travaillé'] }, box: [['Mots', 'restants'], ['Mots', 'écartés'], ['Critères', 'cochés']], key: ['mot du son « k »', 'autres sons', 'mot écarté'], foot: 'La plaque porte les 240 mots, dans le désordre.' },
    distance: { l: 'fr', title: 'À quelle distance est le téléphone ?', header: 'Calcul en champ libre, sans murs · niveaux construits',
      alt: `Une règle de bois graduée de 0 à 80 cm. À zéro, un biscuit en étoile figure la voix ; l’emporte-pièce de cuivre figure le téléphone, et un nuage de farine grandit entre les deux. Le niveau baisse de 6 dB quand la distance double : c’est un calcul réel, en champ libre. Les niveaux sont construits : voix à 60 dB à 20 cm, pièce avec une télévision à ${PIECE} dB. À 10 cm : ${dec('fr', V(10).voix)} dB, écart ${dec('fr', V(10).ecart)}, « trop près ». À 20 cm : ${dec('fr', V(20).voix)} dB, écart ${dec('fr', V(20).ecart)}. À 40 cm : ${dec('fr', V(40).voix)} dB, écart ${dec('fr', V(40).ecart)}, « c’est bon ». À 80 cm : ${dec('fr', V(80).voix)} dB, écart ${dec('fr', V(80).ecart)}, « rapprochez le téléphone ».`,
      nom: (d) => `Téléphone à ${d} cm`, v: 'Voix', p: 'Pièce', u: 'dB', lit: 'Le parent lit', phrase: { pres: ['Trop près : éloignez', 'un peu le téléphone.'], bon: ['C’est bon.', 'À vous.'], loin: ['Rapprochez', 'le téléphone.'] }, box: [['Par rapport', 'à 20 cm, en dB'], ['Voix reçue,', 'en dB'], ['Écart avec la', 'pièce, en dB']], foot: 'Dans une pièce, les murs renvoient le son : baisse plus faible.' },
    bocaux: { title: 'Où est la voix, une heure après ?', header: 'Un enregistrement, quatre circuits · carte construite',
      alt: `Carte construite, dessinée avec des bocaux, des cuillères et des rubans. Un bocal est un endroit où l’enregistrement existe une heure après la séance du soir ; une cuillère de bois est une personne qui peut l’écouter ; un ruban noué au bocal est une suppression à demander. Un groupe de messagerie : ${Z('groupe').lieux} endroits, ${Z('groupe').gens} personnes, ${Z('groupe').demandes} suppressions. Un service de transcription et le serveur : ${Z('service').lieux} endroits, ${Z('service').gens} personnes, ${Z('service').demandes} suppressions. Le serveur de l’application seulement : ${Z('serveur').lieux} endroits, ${Z('serveur').gens} personnes, ${Z('serveur').demandes} suppressions. Le téléphone de la famille seulement : ${Z('telephone').lieux} endroit, ${Z('telephone').gens} personnes, aucune suppression à demander.`,
      nom: BN.fr, ou: 'Où l’enregistrement existe', gens: 'Qui peut l’écouter',
      lieu: { tel1: ['Téléphone du', 'premier parent'], tel2: ['Téléphone du', 'second parent'], telg: ['Téléphone de', 'la grand-mère'], telo: ['Téléphone de', 'l’orthophoniste'], tels: ['Téléphone du', 'secrétariat'], serm: ['Serveurs de', 'la messagerie'], serv: ['Service de', 'transcription'], sera: ['Serveur de', 'l’application'], sauv: ['Sauvegarde', 'du serveur'], telf: ['Téléphone de', 'la famille'] },
      qui: { parent1: ['Premier', 'parent'], parent2: ['Second', 'parent'], mamie: ['Grand-mère'], ortho: ['Orthophoniste'], secret: ['Secrétariat'], parent: ['Parent'], admin: ['Gestion du', 'serveur'], tiers: ['Personnel', 'du service'] }, box: [['Endroits où se', 'trouve la voix'], ['Personnes qui', 'peuvent écouter'], ['Suppressions', 'à demander']], key: ['endroit', 'personne', 'suppression à demander'], foot: 'La sauvegarde d’un téléphone peut ajouter un endroit.' },
  },
  en: {
    cover: { eyebrow: '2027 guide · Algeria', title: ['Speech', 'therapy app'], titleSize: 92, subtitle: ['“Well done!”, 40 out of 40.', 'The child was saying “tup”.'] },
    bravo: { title: 'Who says “well done”?', header: '10 words, 4 evenings, 40 attempts · constructed example',
      alt: `Constructed example, drawn with biscuits on a baker’s table. Forty biscuits: ten words in columns, four evenings in rows. A whole star is an attempt in which the sound “k” is said; a star with one point missing is an attempt in which the child says “t”. There are ${FAUX.length} of them. The app transcribes and congratulates: the cutter is pressed on every biscuit and hides the missing point, ${Q('appli').faux} attempts with “t” get a “well done” flag, 0 minutes of listening. The parent judges: ${Q('parent').faux} are congratulated, 0 minutes. Everything goes to the speech therapist: ${Q('tout').faux} congratulated, 40 biscuits on the rack, ${Q('tout').minutes} minutes a week for ${ENFANTS} children. One recording per word: ${Q('un').faux} congratulated, 10 biscuits on the rack, ${Q('un').minutes} minutes.`,
      nom: QN.en, dit: 'The child says: “tup”', l2: { appli: 'The app writes: “cup”', parent: 'The parent hears 2 errors out of 3', tout: 'The screen says: “It is recorded”', un: 'The screen says: “It is recorded”' }, l3: { appli: 'and it says: “Well done!”', parent: 'and praises the other attempts', tout: '40 recordings to listen to', un: '10 recordings to listen to' }, soir: (n) => `Evening ${n}`, box: [['Attempts with “t”', 'congratulated'], ['To listen to,', 'per child'], ['Minutes for', '30 children']], key: ['“k” is said', '“t” is said', '“well done”', 'expected word rewritten', 'to listen to'], foot: 'A column is a word, a row is an evening.' },
    ecoutes: { title: 'How many recordings should be kept?', header: '10 words, 4 evenings, one written rule · constructed example',
      alt: `Constructed example. Ten words, and four places for each, one per evening. The recordings kept are biscuits on a small rack; the others are only a dashed outline. A star without its top point is an attempt in which “t” is said. The error exists in ${K(4).sur} words. One recording per word, the first evening: error heard in ${K(1).mots} words, ${K(1).minutes} minutes for ${ENFANTS} children. Two, the first and the last evening: ${K(2).mots} words, ${K(2).minutes} minutes. Three: ${K(3).mots} words, ${K(3).minutes} minutes. Four: ${K(4).mots} words, ${K(4).minutes} minutes. A ribbon marks the words in which the error is heard.`,
      nom: EN.en, soir: 'Evening', mots: MOTS.en, box: [['Words in which', 'the error is heard'], ['Minutes', 'per child'], ['Minutes for', '30 children']], key: ['kept, “k”', 'kept, “t”', 'not kept', 'error heard'], foot: 'The error is present in 8 of the 10 words.' },
    criteres: { title: 'An exercise is not a word', header: 'A catalogue of 240 words with a picture · constructed example',
      alt: `Constructed example. A large baking sheet holds 240 small biscuits, one for each word of the catalogue. The stars are the words of the sound “k”; the moons, leaves, fish and drops belong to other sounds. Each criterion ticked removes biscuits, and only their outline is left. The sound “k”: ${R('son')} words left. With the start of the word: ${R('son', 'debut')}. With two syllables at most: ${R('son', 'debut', 'syl')}. With the language spoken at home: ${R('son', 'debut', 'syl', 'langue')}. With the words not practised yet: ${R(...CRITERES)}, the list of the scene.`,
      nom: (n) => `Criteria ticked: ${n} out of 5`, cols: { son: ['Sound', '“k”'], debut: ['Start of', 'the word'], syl: ['2 syllables', 'at most'], langue: ['Home', 'language'], neuf: ['Not yet', 'practised'] }, box: [['Words', 'left'], ['Words', 'left out'], ['Criteria', 'ticked']], key: ['word with “k”', 'other sounds', 'word left out'], foot: 'The sheet holds all 240 words, in no particular order.' },
    distance: { l: 'en', title: 'How far away is the phone?', header: 'Free-field calculation, no walls · constructed levels',
      alt: `A wooden ruler marked from 0 to 80 cm. At zero, a star biscuit stands for the voice; the copper cutter stands for the phone, and a cloud of flour grows between them. The level falls by 6 dB each time the distance doubles: this is a real calculation, in a free field. The levels are constructed: a voice of 60 dB at 20 cm, a room with a television at ${PIECE} dB. At 10 cm: ${dec('en', V(10).voix)} dB, gap ${dec('en', V(10).ecart)}, “too close”. At 20 cm: ${dec('en', V(20).voix)} dB, gap ${dec('en', V(20).ecart)}. At 40 cm: ${dec('en', V(40).voix)} dB, gap ${dec('en', V(40).ecart)}, “that is good”. At 80 cm: ${dec('en', V(80).voix)} dB, gap ${dec('en', V(80).ecart)}, “move the phone closer”.`,
      nom: (d) => `Phone at ${d} cm`, v: 'Voice', p: 'Room', u: 'dB', lit: 'The parent reads', phrase: { pres: ['Too close: move the', 'phone back a little.'], bon: ['That is good.', 'Your turn.'], loin: ['Move the phone', 'closer.'] }, box: [['Compared with', '20 cm, in dB'], ['Voice received,', 'in dB'], ['Gap with the', 'room, in dB']], foot: 'In a real room, the walls send sound back: the drop is smaller.' },
    bocaux: { title: 'Where is the voice, one hour later?', header: 'One recording, four circuits · constructed map',
      alt: `Constructed map, drawn with jars, spoons and ribbons. A jar is a place where the recording exists one hour after the evening session; a wooden spoon is a person who can listen to it; a ribbon tied to a jar is a deletion to ask for. A messaging group: ${Z('groupe').lieux} places, ${Z('groupe').gens} people, ${Z('groupe').demandes} deletions. A transcription service and the server: ${Z('service').lieux} places, ${Z('service').gens} people, ${Z('service').demandes} deletions. The application’s server only: ${Z('serveur').lieux} places, ${Z('serveur').gens} people, ${Z('serveur').demandes} deletions. The family’s phone only: ${Z('telephone').lieux} place, ${Z('telephone').gens} people, no deletion to ask for.`,
      nom: BN.en, ou: 'Where the recording exists', gens: 'Who can listen to it',
      lieu: { tel1: ['First parent’s', 'phone'], tel2: ['Second parent’s', 'phone'], telg: ['Grandmother’s', 'phone'], telo: ['Speech therapist’s', 'phone'], tels: ['Front desk’s', 'phone'], serm: ['Messaging', 'servers'], serv: ['Transcription', 'service'], sera: ['Application', 'server'], sauv: ['Backup of', 'the server'], telf: ['The family’s', 'phone'] },
      qui: { parent1: ['First', 'parent'], parent2: ['Second', 'parent'], mamie: ['Grandmother'], ortho: ['Speech', 'therapist'], secret: ['Front', 'desk'], parent: ['Parent'], admin: ['Server', 'management'], tiers: ['Staff of', 'the service'] }, box: [['Places where', 'it exists'], ['People who', 'can listen'], ['Deletions', 'to ask for']], key: ['place', 'person', 'deletion to ask for'], foot: 'A phone’s automatic backup can add one more place.' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق', 'تخاطب'], titleSize: 112, subtitle: ['«أحسنت!» 40 مرة من أصل 40.', 'وكان الطفل يقول «تلب».'] },
    bravo: { title: 'من يقول «أحسنت»؟', header: '10 كلمات، وأربع أمسيات، و40 محاولة · مثال مركّب',
      alt: `مثال مركّب مرسوم ببسكويت على طاولة خبّاز. أربعون قطعة: عشر كلمات في الأعمدة، وأربع أمسيات في الصفوف. النجمة الكاملة محاولة نُطق فيها الصوت «ك»، والنجمة التي ينقصها رأس محاولة قال فيها الطفل «ت»، وعددها ${FAUX.length}. يكتب التطبيق الكلمة ويهنّئ: توضع القطّاعة على كل قطعة فتخفي الرأس الناقص، وتنال ${muhawalaAr(Q('appli').faux)} نُطق فيها «ت» راية «أحسنت»، بلا أي دقيقة استماع. الولي يحكم: ${muhawalaAr(Q('parent').faux)} تنال التهنئة. يُرسل كل شيء إلى أخصائي الأرطوفونيا: لا تهنئة خاطئة، و40 قطعة على الشبكة، و${daqiqaAr(Q('tout').minutes)} في الأسبوع لـ${ENFANTS} طفلاً. تسجيل واحد لكل كلمة: لا تهنئة خاطئة، و10 قطع على الشبكة، و${daqiqaAr(Q('un').minutes)}.`,
      nom: QN.ar, dit: 'يقول الطفل: «تلب»', l2: { appli: 'يكتب التطبيق: «كلب»', parent: 'يسمع الولي خطأين من كل ثلاثة', tout: 'تقول الشاشة: «تم التسجيل»', un: 'تقول الشاشة: «تم التسجيل»' }, l3: { appli: 'ثم يقول: «أحسنت!»', parent: 'ويهنّئ على بقية المحاولات', tout: '40 تسجيلاً للاستماع', un: '10 تسجيلات للاستماع' }, soir: (n) => `المساء ${n}`, box: [['محاولات فيها «ت»', 'نالت تهنئة'], ['تسجيلات للاستماع', 'لكل طفل'], ['دقائق الاستماع', 'لـ30 طفلاً']], key: ['نُطق «ك»', 'نُطق «ت»', '«أحسنت»', 'أُعيدت كتابة الكلمة المنتظرة', 'للاستماع'], foot: 'العمود كلمة، والصف مساء.' },
    ecoutes: { title: 'كم تسجيلاً يجب حفظه؟', header: '10 كلمات، وأربع أمسيات، وقاعدة مكتوبة · مثال مركّب',
      alt: `مثال مركّب. عشر كلمات، ولكل كلمة أربعة أماكن، مكان لكل مساء. التسجيلات المحفوظة قطع بسكويت على شبكة صغيرة، وما عداها محيط بخط متقطع. النجمة التي ينقصها رأسها الأعلى محاولة نُطق فيها «ت». الخطأ موجود في ${kalimaAr(K(4).sur)}. تسجيل واحد لكل كلمة، من المساء الأول: سُمع الخطأ في ${kalimaAr(K(1).mots)}، و${daqiqaAr(K(1).minutes)} لـ${ENFANTS} طفلاً. تسجيلان، من المساء الأول والأخير: ${kalimaAr(K(2).mots)}، و${daqiqaAr(K(2).minutes)}. ثلاثة تسجيلات: ${kalimaAr(K(3).mots)}، و${daqiqaAr(K(3).minutes)}. أربعة تسجيلات: ${kalimaAr(K(4).mots)}، و${daqiqaAr(K(4).minutes)}. الشريط يشير إلى الكلمات التي سُمع فيها الخطأ.`,
      nom: EN.ar, soir: 'المساء', mots: MOTS.ar, box: [['كلمات سُمع', 'فيها الخطأ'], ['دقائق', 'لكل طفل'], ['دقائق الاستماع', 'لـ30 طفلاً']], key: ['محفوظ، «ك»', 'محفوظ، «ت»', 'غير محفوظ', 'سُمع الخطأ'], foot: 'الخطأ موجود في ثماني كلمات من أصل عشر.' },
    criteres: { title: 'التمرين ليس كلمة', header: 'قائمة من 240 كلمة مع صورها · مثال مركّب',
      alt: `مثال مركّب. صينية فرن كبيرة عليها 240 قطعة بسكويت صغيرة، قطعة لكل كلمة. النجوم كلمات الصوت «ك»، والأهلّة والأوراق والأسماك والقطرات كلمات أصوات أخرى. كل معيار مختار يزيل قطعاً لا يبقى منها إلا محيطها. الصوت «ك»: تبقى ${kalimaAr(R('son'))}. ومع أول الكلمة: ${kalimaAr(R('son', 'debut'))}. ومع مقطعين على الأكثر: ${kalimaAr(R('son', 'debut', 'syl'))}. ومع لغة البيت: ${kalimaAr(R('son', 'debut', 'syl', 'langue'))}. ومع الكلمات التي لم يُتدرّب عليها بعد: ${kalimaAr(R(...CRITERES))}، وهي قائمة المشهد.`,
      nom: (n) => (n === 0 ? 'لا معيار مختار من أصل خمسة' : `${n === 1 ? 'معيار واحد مختار' : n === 2 ? 'معياران مختاران' : `${miyarAr(n)} مختارة`} من أصل خمسة`), cols: { son: ['الصوت', '«ك»'], debut: ['في أول', 'الكلمة'], syl: ['مقطعان', 'على الأكثر'], langue: ['لغة', 'البيت'], neuf: ['لم يُتدرّب', 'عليها بعد'] }, box: [['الكلمات', 'الباقية'], ['الكلمات', 'المستبعدة'], ['المعايير', 'المختارة']], key: ['كلمة فيها الصوت «ك»', 'أصوات أخرى', 'كلمة مستبعدة'], foot: 'على الصينية 240 كلمة بلا ترتيب.' },
    distance: { l: 'ar', title: 'كم يبعد الهاتف؟', header: 'حساب في مجال حر، بلا جدران · مستويات مركّبة',
      alt: `مسطرة خشبية مدرّجة من صفر إلى 80 سنتيمتراً. عند الصفر قطعة بسكويت على شكل نجمة تمثّل الصوت، والقطّاعة النحاسية تمثّل الهاتف، وبينهما سحابة طحين تكبر. ينخفض المستوى ستة ديسيبل كلما تضاعفت المسافة: هذا حساب حقيقي في مجال حر. أما المستويات فمركّبة: صوت بمستوى 60 ديسيبل على بعد 20 سم، وغرفة فيها تلفاز بمستوى ${PIECE} ديسيبل. على بعد 10 سم: ${dec('ar', V(10).voix)} ديسيبل، والفارق ${dec('ar', V(10).ecart)}، والجملة «قريب جداً». على بعد 20 سم: ${dec('ar', V(20).voix)}، والفارق ${dec('ar', V(20).ecart)}. على بعد 40 سم: ${dec('ar', V(40).voix)}، والفارق ${dec('ar', V(40).ecart)}، والجملة «المسافة مناسبة». على بعد 80 سم: ${dec('ar', V(80).voix)}، والفارق ${dec('ar', V(80).ecart)}، والجملة «قرّب الهاتف».`,
      nom: (d) => `الهاتف على بعد ${d} سم`, v: 'الصوت', p: 'الغرفة', u: 'ديسيبل', lit: 'يقرأ الولي', phrase: { pres: ['قريب جداً:', 'أبعِد الهاتف قليلاً.'], bon: ['المسافة مناسبة.', 'تفضّل.'], loin: ['قرّب', 'الهاتف.'] }, box: [['مقارنة بـ20 سم،', 'بالديسيبل'], ['الصوت الواصل،', 'بالديسيبل'], ['الفارق مع الغرفة،', 'بالديسيبل']], foot: 'في غرفة حقيقية تعيد الجدران الصوت، فيكون الانخفاض أصغر.' },
    bocaux: { title: 'أين يوجد الصوت بعد ساعة؟', header: 'تسجيل واحد، وأربعة مسارات · خريطة مركّبة',
      alt: `خريطة مركّبة مرسومة ببرطمانات وملاعق وأشرطة. البرطمان مكان يوجد فيه التسجيل بعد ساعة من تمرين المساء، والملعقة الخشبية شخص يستطيع الاستماع إليه، والشريط المربوط بالبرطمان حذف يجب طلبه. مجموعة في تطبيق مراسلة: ${makanAr(Z('groupe').lieux)}، و${shakhsAr(Z('groupe').gens)}، و${talabAr(Z('groupe').demandes)}. خدمة تحويل الصوت إلى نص مع الخادم: ${makanAr(Z('service').lieux)}، و${shakhsAr(Z('service').gens)}، و${talabAr(Z('service').demandes)}. خادم التطبيق فقط: ${makanAr(Z('serveur').lieux)}، و${shakhsAr(Z('serveur').gens)}، و${talabAr(Z('serveur').demandes)}. هاتف العائلة فقط: ${makanAr(Z('telephone').lieux)}، و${shakhsAr(Z('telephone').gens)}، و${talabAr(Z('telephone').demandes)}.`,
      nom: BN.ar, ou: 'أين يوجد التسجيل', gens: 'من يستطيع الاستماع إليه',
      lieu: { tel1: ['هاتف', 'الولي الأول'], tel2: ['هاتف', 'الولي الثاني'], telg: ['هاتف', 'الجدة'], telo: ['هاتف أخصائي', 'الأرطوفونيا'], tels: ['هاتف', 'استقبال العيادة'], serm: ['خوادم', 'تطبيق المراسلة'], serv: ['خدمة تحويل', 'الصوت إلى نص'], sera: ['خادم', 'التطبيق'], sauv: ['النسخة الاحتياطية', 'للخادم'], telf: ['هاتف', 'العائلة'] },
      qui: { parent1: ['الولي', 'الأول'], parent2: ['الولي', 'الثاني'], mamie: ['الجدة'], ortho: ['أخصائي', 'الأرطوفونيا'], secret: ['استقبال', 'العيادة'], parent: ['الولي'], admin: ['إدارة', 'الخادم'], tiers: ['موظفو', 'الخدمة'] }, box: [['أماكن يوجد', 'فيها التسجيل'], ['أشخاص يستطيعون', 'الاستماع'], ['طلبات', 'الحذف']], key: ['مكان', 'شخص', 'حذف يجب طلبه'], foot: 'النسخ الاحتياطي التلقائي للهاتف قد يضيف مكاناً آخر.' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };

// ── numbers listed in the captions ────────────────────────────────────────
const join = (L) => L.join(' · '); const col = (g) => (g === 'fr' ? ' :' : ':');
export const listBravo = (g) => join(QUI.map((k) => `${QN[g][k]}${col(g)} ${qui(k).faux}/${qui(k).minutes}`));
export const listEcoutes = (g) => join(span(EC.min, EC.max).map((n) => `${g === 'ar' ? tasjilAr(n) : n}${col(g)} ${ecoutes(n).mots}/${ecoutes(n).minutes}`));
export const listCriteres = () => join(span(0, 5).map((n) => criteres(Object.fromEntries(CRITERES.slice(0, n).map((c) => [c, true]))).reste));
export const listDistance = (g) => join(span(DI.min, DI.max, DI.step).map((d) => `${d} ${g === 'ar' ? 'سم' : 'cm'}${col(g)} ${dec(g, distance(d).voix)}/${dec(g, distance(d).ecart)}`));
export const listBocaux = (g) => join(CIRCUITS.map((k) => { const q = circuit(k); return `${BN[g][k]}${col(g)} ${q.lieux}/${q.gens}/${q.demandes}`; }));
