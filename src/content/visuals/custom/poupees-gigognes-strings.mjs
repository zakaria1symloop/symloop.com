// Data, arithmetic and words of the figures of poupees-gigognes.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. Everything here is constructed, except two things: the 4.9 m of the tool figure (GPS.gov, read on 1 January 2027) and plain arithmetic.
// The figures, the sentences under them, the captions, the page and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const count = (L, f) => L.filter(f).length;

// ── 1. thirty-four windows, two people, four ways to write a window down ──
// the second person measures windows 1 to 14 and writes the height first by habit; the first person measures windows 15 to 34 and writes the width first
export const N1 = 34; export const SECONDE = 14; export const PAGE = 10; export const LAPSUS = 12;
export const CARRES = [3, 5, 8, 9, 14]; export const BASSES = [18, 25, 31];
export const FORMES = { haut: [1200, 1400], carre: [1200, 1200], bas: [1800, 600] };
export const FENETRES = span(1, N1).map((i) => ({ i, qui: i <= SECONDE ? 'seconde' : 'premiere', forme: CARRES.includes(i) ? 'carre' : BASSES.includes(i) ? 'bas' : 'haut' }));
export const NOTES = ['deux', 'phrase', 'cases', 'photo']; export const NOTE_DEF = 'deux';
// are the two numbers exchanged on the sheet? by habit, by habit once the sentence is out of sight (page 2), or by one slip of the hand on window 12
const inverse = (k, f) => ({ deux: f.qui === 'seconde', phrase: f.qui === 'seconde' && f.i > PAGE, cases: f.i === LAPSUS, photo: f.i === LAPSUS }[k]);
export const ecrit = (k, f) => { const [w, h] = FORMES[f.forme]; return inverse(k, f) ? [h, w] : [w, h]; };
// the question: this window is written wider than high, and its neighbours are higher than wide
export const question = (k, f) => { if (k !== 'photo') return false; const large = (g) => { const [w, h] = ecrit(k, g); return w > h; }; const haute = (g) => { const [w, h] = ecrit(k, g); return h > w; }; const V = FENETRES.filter((g) => Math.abs(g.i - f.i) === 1); return large(f) && V.every(haute); };
// a question is answered in front of the window: the workshop then receives the right numbers
export const couche = (k, f) => { const [w, h] = ecrit(k, f); const [a, b] = FORMES[f.forme]; return !question(k, f) && (w !== a || h !== b); };
export const note = (k) => { const Q = FENETRES.filter((f) => question(k, f)); return { couches: count(FENETRES, (f) => couche(k, f)), justes: count(FENETRES, (f) => !couche(k, f)), questions: Q.length, utiles: count(Q, (f) => inverse(k, f)), rien: count(Q, (f) => !inverse(k, f)) }; };

// ── 3. the same small error on both sides of a room ───────────────────────
export const PIECE = [6, 4]; export const BOITE = 1.44; export const COUPES = 0.1;
export const ER = { min: -4, max: 4, step: 1, def: 2 };
const net = (x) => Math.round(x * 1e6) / 1e6;
export const boites = (m2) => Math.ceil(net((m2 * (1 + COUPES)) / BOITE));
export const erreur = (e) => { const k = 1 + e / 100; const s = net(PIECE[0] * k * PIECE[1] * k); const juste = boites(PIECE[0] * PIECE[1]); return { l: net(PIECE[0] * k), w: net(PIECE[1] * k), surface: s, pct: net((k * k - 1) * 100), boites: boites(s), juste, ecart: boites(s) - juste }; };

// ── 2. five sizes, one error of position ──────────────────────────────────
export const POSITION = 4.9; // metres, GPS.gov: smartphones under open sky, read on 1 January 2027
export const TAILLES = { plaque: 0.08, fenetre: 1.4, piece: 6, facade: 18, terrain: 200 };
export const OBJETS = Object.keys(TAILLES); export const OBJ_DEF = 'piece';
// at least one whole length: "x times"; below that, a percentage; one decimal under 10
export const part = (k) => { const r = net(POSITION / TAILLES[k]); const d = (x) => Number(net(x) < 10 ? (Math.round(net(x * 10) + 1e-9) / 10).toFixed(1) : Math.round(x)); return r >= 1 ? { fois: d(r) } : { pct: d(r * 100) }; };

// ── 4. thirty-four other openings, up to five points on each width ────────
// widths in mm in the order in which the points are added: middle, top, bottom, upper quarter, lower quarter
export const JEU = 4; export const PO = { min: 1, max: 5, step: 1, def: 2 }; export const MODELE = 7;
export const LARGEURS = [[1608, 1608, 1615, 1616, 1609], [1607, 1610, 1608, 1612, 1605], [1606, 1601, 1606, 1601, 1603], [903, 909, 908, 904, 903], [1006, 1013, 1009, 1004, 1006], [907, 906, 903, 909, 901], [1208, 1206, 1200, 1201, 1203], [1209, 1207, 1211, 1212, 1212], [1410, 1403, 1402, 1404, 1403], [1405, 1411, 1405, 1411, 1404], [1407, 1403, 1408, 1406, 1403], [1213, 1213, 1215, 1208, 1213], [1014, 1006, 1009, 1005, 1006], [1411, 1411, 1407, 1414, 1410], [1403, 1409, 1403, 1408, 1403], [1008, 1002, 1006, 1002, 1007], [902, 906, 908, 909, 903], [1012, 1011, 1005, 1013, 1005], [1602, 1607, 1609, 1610, 1602], [1006, 1006, 1005, 1010, 1013], [905, 910, 909, 904, 906], [1412, 1411, 1407, 1408, 1408], [903, 903, 906, 909, 902], [1014, 1014, 1013, 1014, 1006], [1402, 1404, 1407, 1404, 1410], [1008, 1012, 1010, 1012, 1011], [1210, 1211, 1208, 1205, 1210], [908, 909, 906, 912, 906], [1213, 1206, 1214, 1214, 1205], [1609, 1616, 1607, 1608, 1616], [1209, 1211, 1211, 1214, 1207], [1210, 1201, 1204, 1207, 1201], [1211, 1215, 1209, 1213, 1215], [903, 903, 904, 907, 905]];
export const commande = (L, n) => Math.min(...L.slice(0, n)) - JEU; export const coince = (L, n) => commande(L, n) > Math.min(...L);
export const points = (n) => ({ coincent: count(LARGEURS, (L) => coince(L, n)), passent: count(LARGEURS, (L) => !coince(L, n)), mesures: LARGEURS.length * n });

// ── 5. five passages, sixty-eight numbers on each ─────────────────────────
export const PASSAGES = ['devis', 'commande', 'atelier', 'etiquette', 'poseur']; export const PAS_DEF = { devis: true };
export const NOMBRES = N1 * 2; export const TAUX = 100;
export const ETATS5 = span(0, 31).map((z) => Object.fromEntries(PASSAGES.map((g, i) => [g, !!((z >> i) & 1)])));
// lieu: before the blind is made, a wrong number is made into a blind (seen at installation); after that, only its label is wrong (seen at unpacking)
export const passages = (st) => { const L = PASSAGES.filter((p) => st[p]); const tapes = (PASSAGES.length - L.length) * NOMBRES; return { n: L.length, L, tapes, attendu: net(tapes / TAUX), lieu: PASSAGES.slice(0, 3).some((p) => !st[p]) ? 'pose' : tapes ? 'deballage' : 'aucun' }; };
// to the nearest whole number, and "fewer than one" between 0 and 1
export const attendu = (st) => { const a = passages(st).attendu; return a === 0 ? 0 : a < 1 ? '<1' : Math.round(a); };

// ── words: shared tools ───────────────────────────────────────────────────
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the form of the noun that follows the last two digits
const cnt = (n, none, one, two, few, many, hund, w) => { const r = n % 100; return n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${r >= 3 && r <= 10 ? few : r >= 11 ? many : hund}`; };
export const sitaraAr = (n) => cnt(n, 'لا ستارة', 'ستارة واحدة', 'ستارتان', 'ستائر', 'ستارة', 'ستارة', arF);
export const suaalAr = (n) => cnt(n, 'لا سؤال', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', 'سؤال', arM);
export const qiyasAr = (n) => cnt(n, 'لا قياس', 'قياس واحد', 'قياسان', 'قياسات', 'قياساً', 'قياس', arM);
export const sunduqAr = (n) => cnt(n, 'لا صندوق', 'صندوق واحد', 'صندوقان', 'صناديق', 'صندوقاً', 'صندوق', arM);
export const raqmAr = (n) => cnt(n, 'لا رقم', 'رقم واحد', 'رقمان', 'أرقام', 'رقماً', 'رقم', arM);
export const nuqtaAr = (n) => cnt(n, 'لا نقطة', 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة', 'نقطة', arF);
export const marraAr = (n) => cnt(n, 'لا انتقال', 'انتقال واحد', 'انتقالان', 'انتقالات', 'انتقالاً', 'انتقال', arM);
const s = (n) => (Math.abs(n) > 1 ? 's' : ''); const es = (n) => (Math.abs(n) === 1 ? '' : 's');
// decimals: a comma in French, a point in English and Arabic
export const dec = (g, x, d = 2) => { const t = Math.abs(x).toFixed(d); return g === 'fr' ? t.replace('.', ',') : t; };
export const signe = (x) => (x > 0 ? '+' : x < 0 ? '\u2212' : '');
// French: a non-breaking space before : ; ? ! % and units, and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%×])/g, `${N}$1`).replace(/× /g, `×${N}`).replace(/« /g, `«${N}`).replace(/(\d) (m²|mm|cm|m)(?![a-zà-ÿ])/g, `$1${N}$2`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([q, v]) => [q, typo(v)])) : o);

// ── words: reader controls ────────────────────────────────────────────────
export const NN = {
  fr: { deux: 'Deux nombres nus', phrase: 'Une phrase en haut de la feuille', cases: 'Deux cases nommées et un dessin', photo: 'Cases, photo et question' },
  en: { deux: 'Two bare numbers', phrase: 'A sentence at the top of the sheet', cases: 'Two named boxes and a drawing', photo: 'Boxes, photo and a question' },
  ar: { deux: 'رقمان بلا اسم', phrase: 'جملة في أعلى ورقة القياس', cases: 'خانتان مسمّاتان ورسم', photo: 'خانتان وصورة وسؤال' },
};
const NF = {
  fr: { deux: 'Pour la fenêtre 12, la feuille dit seulement : 1400 × 1200.', phrase: 'La phrase est sur la page 1 ; la fenêtre 12 est sur la page 2.', cases: 'Il reste une inversion : la fenêtre 12, tapée dans les mauvaises cases.', photo: 'La fenêtre 12 est corrigée sur place.' },
  en: { deux: 'For window 12, the sheet only says: 1400 × 1200.', phrase: 'The sentence is on page 1; window 12 is on page 2.', cases: 'One swap is left: window 12, entered in the wrong boxes.', photo: 'Window 12 is corrected on site.' },
  ar: { deux: 'ورقة القياس لا تقول عن الفتحة 12 سوى: 1400 ثم 1200.', phrase: 'الجملة في الصفحة الأولى، والفتحة 12 في الصفحة الثانية.', cases: 'بقي خطأ واحد: الفتحة 12، كُتب رقماها في الخانتين الخطأ.', photo: 'صُحّحت الفتحة 12 في الموقع.' },
};
const noSay = (g) => (z) => { const q = note(z);
  if (g === 'fr') return `${NN.fr[z]}. Stores couchés : ${q.couches} sur ${N1}. Questions posées avant de quitter l’étage : ${q.questions}${q.questions ? `, dont ${q.utiles} utile et ${q.rien} pour rien` : ''}. ${NF.fr[z]} ${EX.fr}`;
  if (g === 'en') return `${NN.en[z]}. Blinds made sideways: ${q.couches} out of ${N1}. Questions asked before leaving the floor: ${q.questions}${q.questions ? `, ${q.utiles} useful and ${q.rien} for nothing` : ''}. ${NF.en[z]} ${EX.en}`;
  return `${NN.ar[z]}. الستائر المعكوسة من أصل ${N1}: ${sitaraAr(q.couches)}. الأسئلة المطروحة قبل مغادرة الطابق: ${suaalAr(q.questions)}${q.questions ? '، منها سؤال مفيد وثلاثة بلا فائدة' : ''}. ${NF.ar[z]} ${EX.ar}`; };
export const EN = {
  fr: (e) => (e ? `${signe(e)}${Math.abs(e)} %` : '0 %'), en: (e) => (e ? `${signe(e)}${Math.abs(e)}%` : '0%'), ar: (e) => (e ? `${e > 0 ? 'زيادة' : 'نقص'} ${Math.abs(e)}%` : 'بلا خطأ'),
};
export const ET = {
  fr: (e) => (e ? `Erreur de ${EN.fr(e)} sur chaque côté` : 'Les deux côtés sont justes'), en: (e) => (e ? `An error of ${EN.en(e)} on each side` : 'Both sides are right'), ar: (e) => (e ? `خطأ في كل ضلع: ${EN.ar(e)}` : 'الضلعان صحيحان'),
};
const erSay = (g) => (e) => { const q = erreur(e); const a = dec(g, q.surface); const p = dec(g, q.pct);
  if (g === 'fr') return `${ET.fr(e)}. Surface lue : ${a} m²${e ? ` au lieu de 24,00, soit ${signe(q.pct)}${p} %` : ''}. Boîtes commandées : ${q.boites} pour ${q.juste} nécessaires ; ${q.ecart > 0 ? `${q.ecart} en trop` : q.ecart < 0 ? `il en manque ${-q.ecart}` : 'le compte est bon'}. Exemple construit, avec 10 % de coupes.`;
  if (g === 'en') return `${ET.en(e)}. Area read: ${a} m²${e ? ` instead of 24.00, or ${signe(q.pct)}${p}%` : ''}. Boxes ordered: ${q.boites}, when ${q.juste} are needed; ${q.ecart > 0 ? `${q.ecart} too many` : q.ecart < 0 ? `${-q.ecart} missing` : 'the count is right'}. Constructed example, with 10% for cuts.`;
  return `${ET.ar(e)}. المساحة المقروءة بالمتر المربع: ${a}${e ? ` بدل 24.00، أي ${e > 0 ? 'بزيادة' : 'بنقص'} ${p}%` : ''}. الصناديق المطلوبة: ${q.boites}، واللازم ${q.juste}؛ ${q.ecart > 0 ? `الزائد: ${sunduqAr(q.ecart)}` : q.ecart < 0 ? `الناقص: ${sunduqAr(-q.ecart)}` : 'العدد صحيح'}. مثال مركّب، مع 10% للقصّ.`; };
export const ON = {
  fr: { plaque: 'Une plaque d’interrupteur', fenetre: 'Une fenêtre', piece: 'Une pièce', facade: 'Une façade', terrain: 'Un terrain' },
  en: { plaque: 'A switch plate', fenetre: 'A window', piece: 'A room', facade: 'A façade', terrain: 'A plot of land' },
  ar: { plaque: 'غطاء مفتاح الكهرباء', fenetre: 'فتحة', piece: 'غرفة', facade: 'واجهة', terrain: 'قطعة أرض' },
};
export const OL = {
  fr: { plaque: '8 cm', fenetre: '1,40 m', piece: '6 m', facade: '18 m', terrain: '200 m' },
  en: { plaque: '8 cm', fenetre: '1.40 m', piece: '6 m', facade: '18 m', terrain: '200 m' },
  ar: { plaque: '8 سنتيمترات', fenetre: '1.40 متر', piece: '6 أمتار', facade: '18 متراً', terrain: '200 متر' },
};
export const OO = {
  fr: { plaque: 'le mètre ruban', fenetre: 'le laser ou le mètre ruban', piece: 'le laser', facade: 'le laser, puis le plan', terrain: 'la position du téléphone, pour un ordre de grandeur' },
  en: { plaque: 'the tape', fenetre: 'the laser or the tape', piece: 'the laser', facade: 'the laser, then the plan', terrain: 'the phone’s location, for an order of magnitude' },
  ar: { plaque: 'شريط القياس', fenetre: 'الليزر أو شريط القياس', piece: 'الليزر', facade: 'الليزر ثم المخطط', terrain: 'موقع الهاتف، لتقدير عام' },
};
export const OP = {
  fr: (k) => { const q = part(k); return q.fois ? `${String(q.fois).replace('.', ',')} fois` : `${String(q.pct).replace('.', ',')} %`; }, en: (k) => { const q = part(k); return q.fois ? `${q.fois} times` : `${q.pct}%`; }, ar: (k) => { const q = part(k); return q.fois ? `${q.fois} مرة` : `${q.pct}%`; },
};
const OX = { fr: 'Une limite de terrain se confie à un géomètre professionnel. ', en: 'For a boundary, call a professional surveyor. ', ar: 'أما حدود الأرض فلمسّاح محترف. ' };
const obSay = (g) => (k) => { const q = part(k); const x = k === 'terrain' ? OX[g] : '';
  if (g === 'fr') return `${ON.fr[k]} : ${OL.fr[k]}. Outil proposé d’abord : ${OO.fr[k]}. À un seul bout, un écart de position de 4,9 m vaut ${OP.fr(k)} cette longueur. ${x}Tailles construites ; 4,9 m : GPS.gov, lu le 1er janvier 2027.`.replace('% cette', '% de cette');
  if (g === 'en') return `${ON.en[k]}: ${OL.en[k]}. Tool offered first: ${OO.en[k]}. At one end only, a location error of 4.9 m is ${q.fois ? `${OP.en(k)} this length` : `${OP.en(k)} of this length`}. ${x}Constructed sizes; 4.9 m: GPS.gov, read on 1 January 2027.`;
  return `${ON.ar[k]}: ${OL.ar[k]}. الأداة المقترحة أولاً: ${OO.ar[k]}. خطأ الموقع، أي 4.9 متر في طرف واحد فقط، يساوي ${q.fois ? `هذا الطول ${OP.ar(k)}` : `${OP.ar(k)} من هذا الطول`}. ${x}المقاسات مركّبة، وقيمة الخطأ من GPS.gov، قُرئت في الأول من جانفي 2027.`; };
export const PN = { fr: (n) => `${n} point${s(n)} par largeur`, en: (n) => `${n} point${es(n)} on each width`, ar: (n) => `${nuqtaAr(n)} في كل عرض` };
const poSay = (g) => (n) => { const q = points(n);
  if (g === 'fr') return `${PN.fr(n)}, soit ${q.mesures} mesures. Stores qui coincent : ${q.coincent} sur 34. Règle de l’exemple : la plus petite largeur mesurée, moins ${JEU} mm de jeu. ${EX.fr}`;
  if (g === 'en') return `${PN.en(n)}, or ${q.mesures} measurements. Blinds that jam: ${q.coincent} out of 34. Rule of the example: the smallest width measured, minus ${JEU} mm of clearance. ${EX.en}`;
  return `${PN.ar(n)}، أي ${qiyasAr(q.mesures)}. الستائر العالقة من أصل 34: ${sitaraAr(q.coincent)}. قاعدة المثال: أصغر عرض مقيس، ناقص أربعة مليمترات للخلوص. ${EX.ar}`; };
export const PA = {
  fr: { devis: 'Du chantier au devis', commande: 'Du devis à la commande', atelier: 'De la commande à l’atelier', etiquette: 'De l’atelier à l’étiquette', poseur: 'De l’étiquette au poseur' },
  en: { devis: 'Site to quote', commande: 'Quote to order', atelier: 'Order to workshop', etiquette: 'Workshop to label', poseur: 'Label to installer' },
  ar: { devis: 'من الموقع إلى عرض السعر', commande: 'من عرض السعر إلى أمر التصنيع', atelier: 'من أمر التصنيع إلى الورشة', etiquette: 'من الورشة إلى الملصق', poseur: 'من الملصق إلى عامل التركيب' },
};
const AT = {
  fr: (a) => (a === 0 ? 'aucun nombre faux dû à la frappe' : a === '<1' ? 'moins d’un nombre faux' : `environ ${a} nombre${s(a)} faux`),
  en: (a) => (a === 0 ? 'no wrong number from typing' : a === '<1' ? 'fewer than one wrong number' : `about ${a} wrong number${es(a)}`),
  ar: (a) => (a === 0 ? 'لا رقم خاطئ بسبب الكتابة' : a === '<1' ? 'أقل من رقم خاطئ واحد' : a === 1 ? 'نحو رقم خاطئ واحد' : a === 2 ? 'نحو رقمين خاطئين' : `نحو ${arM(a)} أرقام خاطئة`),
};
const LI = {
  fr: { pose: 'L’erreur se voit à la pose : le store est à refaire.', deballage: 'L’erreur se voit au déballage : le store est bon, son étiquette est fausse.', aucun: 'Ce chemin n’ajoute pas d’erreur de frappe ; un nombre faux au départ voyage quand même.' },
  en: { pose: 'The error is seen at installation: the blind must be made again.', deballage: 'The error is seen at unpacking: the blind is right, its label is wrong.', aucun: 'This path adds no typing error; a number that was wrong at the start still travels.' },
  ar: { pose: 'يظهر الخطأ عند التركيب: يجب صنع الستارة من جديد.', deballage: 'يظهر الخطأ عند فتح الطرد: الستارة صحيحة وملصقها خاطئ.', aucun: 'لا يضيف هذا المسار خطأ كتابة؛ لكن الرقم الخاطئ في البداية ينتقل كما هو.' },
};
const paSay = (g) => (st) => { const q = passages(st); const a = attendu(st); const L = q.L.map((x) => (g === 'ar' ? PA.ar[x] : PA[g][x].charAt(0).toLowerCase() + PA[g][x].slice(1)));
  if (g === 'fr') return `${q.n ? `Passages sans nouvelle frappe (${q.n} sur 5) : ${L.join(', ')}.` : 'Aucun passage relié (0 sur 5).'} Nombres retapés à la main : ${q.tapes}. Avec 1 erreur pour 100 nombres tapés : ${AT.fr(a)}. ${LI.fr[q.lieu]} ${EX.fr}`;
  if (g === 'en') return `${q.n ? `Passages with no retyping (${q.n} of 5): ${L.join(', ')}.` : 'No passage connected (0 of 5).'} Numbers retyped by hand: ${q.tapes}. With 1 error for every 100 numbers typed: ${AT.en(a)}. ${LI.en[q.lieu]} ${EX.en}`;
  return `${q.n ? `الانتقالات بلا إعادة كتابة: ${L.join('، ')}. عددها من أصل خمسة: ${marraAr(q.n)}.` : 'لا انتقال مربوط من الانتقالات الخمسة.'} الأرقام المعاد كتابتها باليد: ${raqmAr(q.tapes)}. بمعدل خطأ واحد في كل 100 رقم مكتوب: ${AT.ar(a)}. ${LI.ar[q.lieu]} ${EX.ar}`; };
const C = {
  fr: { notes: { label: 'La fenêtre est notée avec', options: NN.fr, say: noSay('fr') }, erreur: { label: 'Erreur sur chaque côté', format: EN.fr, say: erSay('fr') }, outils: { label: 'On mesure', options: ON.fr, say: obSay('fr') }, points: { label: 'Points mesurés par largeur', format: (n) => `${n}`, say: poSay('fr') }, frappe: { label: 'Le nombre voyage seul', options: PA.fr, say: paSay('fr') } },
  en: { notes: { label: 'The window is written with', options: NN.en, say: noSay('en') }, erreur: { label: 'Error on each side', format: EN.en, say: erSay('en') }, outils: { label: 'We measure', options: ON.en, say: obSay('en') }, points: { label: 'Points measured on each width', format: (n) => `${n}`, say: poSay('en') }, frappe: { label: 'The number travels by itself', options: PA.en, say: paSay('en') } },
  ar: { notes: { label: 'تُكتب الفتحة بـ', options: NN.ar, say: noSay('ar') }, erreur: { label: 'الخطأ في كل ضلع', format: EN.ar, say: erSay('ar') }, outils: { label: 'نقيس', options: ON.ar, say: obSay('ar') }, points: { label: 'عدد النقاط المقيسة في كل عرض', format: (n) => `${n}`, say: poSay('ar') }, frappe: { label: 'ينتقل الرقم وحده', options: PA.ar, say: paSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const E = erreur; const P = points;
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'de mesure'], titleSize: 86, subtitle: ['34 fenêtres bien mesurées.', 'Neuf stores couchés.'] },
    notes: { title: 'Lequel des deux est la largeur ?', header: '34 fenêtres, deux personnes, un laser chacune · exemple construit',
      alt: `Exemple construit, dessiné avec des poupées de bois tourné rangées dans 34 niches. Une niche est une fenêtre, une poupée est un store. La seconde personne a mesuré les fenêtres 1 à 14, dont 5 carrées, et écrit la hauteur en premier ; la première a mesuré les fenêtres 15 à 34 et écrit la largeur en premier. Poupée debout : store fait dans le bon sens. Poupée couchée en travers de la niche : store couché. Poupée ronde : fenêtre carrée, les deux sens se valent. Deux nombres nus : ${note('deux').couches} stores couchés. Une phrase en haut de la feuille : ${note('phrase').couches}, car elle n’est plus sous les yeux à la page 2. Deux cases nommées et un dessin : ${note('cases').couches}, un lapsus sur la fenêtre 12. Cases, photo et question : ${note('photo').couches} store couché et ${note('photo').questions} questions, dont ${note('photo').rien} pour rien.`,
      nom: NN.fr, fen: 'Fenêtre 12', sur: 'sur la feuille', larg: 'Largeur', haut: 'Hauteur', ordre: 'largeur × hauteur', dit: { deux: 'Quel nombre est la largeur ?', phrase: 'Page 2 : la phrase est restée page 1', cases: 'Les deux nombres ont changé de case', photo: 'Plus large que haute ? Corrigé' }, p1: 'Page 1', p2: 'Page 2', reste: ['Page 2 de sa feuille :', 'fenêtres 11 à 14'], seconde: 'Seconde personne : fenêtres 1 à 14', premiere: 'Première personne : fenêtres 15 à 34', box: [['Stores', 'couchés'], ['Stores', 'bien faits'], ['Questions', 'sur place']], key: ['bon sens', 'couché', 'fenêtre carrée', 'question posée'], foot: 'Formes accentuées pour que le sens se voie.' },
    erreur: { l: 'fr', title: 'Une petite erreur, deux fois', header: 'Une pièce de 6,00 m sur 4,00 m à carreler · exemple construit',
      alt: `Exemple construit. Une grande poupée de bois grandit ou rétrécit à côté de son vrai contour, tracé au crayon ; le sol de la pièce fait de même, et des boîtes de carreaux s’empilent. La pièce fait 24 m². Avec 2 % de trop sur chaque côté, la surface lue est de ${dec('fr', E(2).surface)} m², soit 4,04 % de trop, et ${E(2).boites} boîtes sont commandées au lieu de ${E(0).juste}. Avec 4 % de trop : ${dec('fr', E(4).surface)} m² et ${E(4).boites} boîtes. Avec 4 % de moins : ${dec('fr', E(-4).surface)} m² et ${E(-4).boites} boîtes, il en manque ${-E(-4).ecart}. Boîtes de 1,44 m², avec 10 % de coupes.`,
      nom: ET.fr, cotes: (l, w) => `Côtés lus : ${l} m et ${w} m`, bo: 'Boîtes commandées', box: [['Surface lue,', 'en m²'], ['Écart sur', 'la surface'], ['Boîtes', 'commandées'], ['Boîtes en trop', 'ou en moins']], key: ['vrai contour', 'boîte commandée', 'boîte qui manque', 'boîte en trop'], foot: 'Écarts dessinés trois fois plus grands.' },
    outils: { title: 'Quel outil pour quelle taille ?', header: 'Le même écart de 4,9 m, face à cinq longueurs · tailles construites',
      alt: `Cinq longueurs construites, une poupée pour chacune, à côté d’une règle de 4,9 m redessinée à la même échelle. 4,9 m est l’écart typique de la position d’un téléphone à ciel ouvert selon GPS.gov, lu le 1er janvier 2027. Une plaque d’interrupteur de 8 cm : la règle fait ${OP.fr('plaque')} la poupée ; outil : le mètre ruban. Une fenêtre de 1,40 m : ${OP.fr('fenetre')} ; laser ou mètre ruban. Une pièce de 6 m : ${OP.fr('piece')} ; laser. Une façade de 18 m : ${OP.fr('facade')} ; laser, puis plan. Un terrain de 200 m : ${OP.fr('terrain')} ; la position, pour un ordre de grandeur, et un géomètre professionnel pour une limite.`,
      nom: (k) => `${ON.fr[k]} : ${OL.fr[k]}`, outil: 'Outil proposé d’abord', lignes: { plaque: ['Mètre ruban'], fenetre: ['Laser ou', 'mètre ruban'], piece: ['Laser'], facade: ['Laser,', 'puis le plan'], terrain: ['Position, pour un', 'ordre de grandeur'] }, regle: '4,9 m', box: [['Longueur', 'à mesurer'], ['4,9 m d’écart', 'à un bout, soit']], val: OL.fr, part: OP.fr, key: ['la longueur à mesurer', 'la règle : 4,9 m'], foot: '4,9 m : GPS.gov, lu le 1er janvier 2027.' },
    points: { title: 'Combien de points par largeur ?', header: '34 autres ouvertures, jamais tout à fait droites · exemple construit',
      alt: `Exemple construit. Une grande niche aux bords ondulés, avec un trait de crayon à chaque point mesuré, puis 34 petites niches. Le store est commandé à la plus petite largeur mesurée, moins ${JEU} mm de jeu. Poupée debout dans sa niche : le store passe. Poupée arrêtée à mi-hauteur, un copeau sur le côté : il coince. Un point par largeur : ${P(1).coincent} stores coincent, ${P(1).mesures} mesures. Deux points : ${P(2).coincent}, ${P(2).mesures} mesures. Trois points : ${P(3).coincent}, ${P(3).mesures} mesures. Quatre points : ${P(4).coincent}, ${P(4).mesures} mesures. Cinq points : ${P(5).coincent}, ${P(5).mesures} mesures.`,
      nom: PN.fr, ouv: `Ouverture ${MODELE}, en mm`, rang: ['Milieu', 'Haut', 'Bas', 'Quart haut', 'Quart bas'], non: 'non mesuré', calc: 'La plus petite, moins le jeu', va: 'Ce store passe', co: 'Ce store coince', box: [['Stores qui', 'coincent'], ['Stores qui', 'passent'], ['Mesures', 'à prendre']], key: ['il passe', 'il coince'], foot: 'Le trait de crayon : un point mesuré.' },
    frappe: { title: 'Qui retape le nombre ?', header: '34 fenêtres, 68 nombres, cinq passages · exemple construit',
      alt: `Exemple construit. Cinq grandes poupées en rang, une par passage : du chantier au devis, du devis à la commande, de la commande à l’atelier, de l’atelier à l’étiquette, de l’étiquette au poseur. Poupée ouverte avec une petite poupée à l’intérieur : le nombre voyage seul. Poupée fermée, étiquette et crayon : une personne retape 68 nombres. Aucun passage relié : 340 nombres retapés, environ 3 faux avec une erreur pour 100. Un seul : 272. Deux : 204. Trois : 136. Quatre : 68, moins d’un faux. Les cinq : 0. Une erreur tapée avant la fabrication se voit à la pose ; après, au déballage.`,
      cols: { devis: ['Chantier', 'au devis'], commande: ['Devis à la', 'commande'], atelier: ['Commande', 'à l’atelier'], etiquette: ['Atelier à', 'l’étiquette'], poseur: ['Étiquette', 'au poseur'] }, tape: 'retapés', lieu: { pose: 'À la pose', deballage: 'Au déballage', aucun: 'Pas de frappe' }, box: [['Nombres', 'retapés'], ['Nombres faux', 'à prévoir'], ['L’erreur de', 'frappe se voit']], key: ['le nombre voyage seul', 'une personne le retape'], foot: 'Une erreur pour 100 nombres tapés, arrondie.' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Measuring', 'app'], titleSize: 100, subtitle: ['34 windows measured right.', 'Nine blinds made sideways.'] },
    notes: { title: 'Which of the two is the width?', header: '34 windows, two people, a laser each · constructed example',
      alt: `Constructed example, drawn with turned wooden dolls in 34 niches. A niche is a window, a doll is a blind. The second person measured windows 1 to 14, 5 of them square, and writes the height first; the first person measured windows 15 to 34 and writes the width first. A doll standing: a blind made the right way. A doll lying across its niche: a blind made sideways. A round doll: a square window, where both directions are the same. Two bare numbers: ${note('deux').couches} blinds sideways. A sentence at the top of the sheet: ${note('phrase').couches}, because it is out of sight on page 2. Two named boxes and a drawing: ${note('cases').couches}, a slip on window 12. Boxes, photo and a question: ${note('photo').couches} blinds sideways and ${note('photo').questions} questions, ${note('photo').rien} of them for nothing.`,
      nom: NN.en, fen: 'Window 12', sur: 'on the sheet', larg: 'Width', haut: 'Height', ordre: 'width × height', dit: { deux: 'Which number is the width?', phrase: 'Page 2: the sentence stayed on page 1', cases: 'The two numbers swapped boxes', photo: 'Wider than high? Corrected' }, p1: 'Page 1', p2: 'Page 2', reste: ['Page 2 of the sheet:', 'windows 11 to 14'], seconde: 'Second person: windows 1 to 14', premiere: 'First person: windows 15 to 34', box: [['Blinds made', 'sideways'], ['Blinds made', 'right'], ['Questions', 'on site']], key: ['right way', 'sideways', 'square window', 'question asked'], foot: 'Shapes exaggerated to make the direction visible.' },
    erreur: { l: 'en', title: 'One small error, twice', header: 'A room of 6.00 m by 4.00 m to be tiled · constructed example',
      alt: `Constructed example. A large wooden doll grows or shrinks beside its true outline, drawn in pencil; the floor of the room does the same, and boxes of tiles pile up. The room is 24 m². With 2% too much on each side, the area read is ${dec('en', E(2).surface)} m², or 4.04% too much, and ${E(2).boites} boxes are ordered instead of ${E(0).juste}. With 4% too much: ${dec('en', E(4).surface)} m² and ${E(4).boites} boxes. With 4% too little: ${dec('en', E(-4).surface)} m² and ${E(-4).boites} boxes, ${-E(-4).ecart} missing. Boxes of 1.44 m², with 10% for cuts.`,
      nom: ET.en, cotes: (l, w) => `Sides read: ${l} m and ${w} m`, bo: 'Boxes ordered', box: [['Area read,', 'in m²'], ['Error on', 'the area'], ['Boxes', 'ordered'], ['Extra boxes', 'or missing']], key: ['true outline', 'box ordered', 'box missing', 'extra box'], foot: 'Differences drawn three times larger.' },
    outils: { title: 'Which tool for which size?', header: 'The same 4.9 m error, against five lengths · constructed sizes',
      alt: `Five constructed lengths, a doll for each, beside a 4.9 m ruler redrawn at the same scale. 4.9 m is the typical error radius of a smartphone under open sky according to GPS.gov, read on 1 January 2027. A switch plate of 8 cm: the ruler is ${OP.en('plaque')} the doll; tool: the tape. A window of 1.40 m: ${OP.en('fenetre')}; laser or tape. A room of 6 m: ${OP.en('piece')}; laser. A façade of 18 m: ${OP.en('facade')}; laser, then the plan. A plot of 200 m: ${OP.en('terrain')}; the phone’s location for an order of magnitude, and a professional surveyor for a boundary.`,
      nom: (k) => `${ON.en[k]}: ${OL.en[k]}`, outil: 'Tool offered first', lignes: { plaque: ['Tape'], fenetre: ['Laser', 'or tape'], piece: ['Laser'], facade: ['Laser,', 'then the plan'], terrain: ['Location, for an', 'order of magnitude'] }, regle: '4.9 m', box: [['Length', 'to measure'], ['A 4.9 m error at', 'one end is']], val: OL.en, part: OP.en, key: ['the length to measure', 'the ruler: 4.9 m'], foot: '4.9 m: GPS.gov, read on 1 January 2027.' },
    points: { title: 'How many points on each width?', header: '34 other openings, never perfectly straight · constructed example',
      alt: `Constructed example. A large niche with wavy sides and a pencil mark at each point measured, then 34 small niches. The blind is ordered at the smallest width measured, minus ${JEU} mm of clearance. A doll standing in its niche: the blind fits. A doll stopped halfway with a wood shaving at its side: it jams. One point on each width: ${P(1).coincent} blinds jam, ${P(1).mesures} measurements. Two points: ${P(2).coincent}, ${P(2).mesures} measurements. Three points: ${P(3).coincent}, ${P(3).mesures} measurements. Four points: ${P(4).coincent}, ${P(4).mesures} measurements. Five points: ${P(5).coincent}, ${P(5).mesures} measurements.`,
      nom: PN.en, ouv: `Opening ${MODELE}, in mm`, rang: ['Middle', 'Top', 'Bottom', 'Upper quarter', 'Lower quarter'], non: 'not measured', calc: 'The smallest, minus the clearance', va: 'This blind fits', co: 'This blind jams', box: [['Blinds', 'that jam'], ['Blinds', 'that fit'], ['Measurements', 'to take']], key: ['it fits', 'it jams'], foot: 'The pencil mark: a point that was measured.' },
    frappe: { title: 'Who retypes the number?', header: '34 windows, 68 numbers, five passages · constructed example',
      alt: `Constructed example. Five large dolls in a row, one for each passage: site to quote, quote to order, order to workshop, workshop to label, label to installer. An open doll with a small doll inside: the number travels by itself. A closed doll, a label and a pencil: a person retypes 68 numbers. No passage connected: 340 numbers retyped, about 3 of them wrong at one error in 100. One: 272. Two: 204. Three: 136. Four: 68, fewer than one wrong. All five: 0. An error typed before the blind is made is seen at installation; after that, at unpacking.`,
      cols: { devis: ['Site to', 'quote'], commande: ['Quote to', 'order'], atelier: ['Order to', 'workshop'], etiquette: ['Workshop', 'to label'], poseur: ['Label to', 'installer'] }, tape: 'retyped', lieu: { pose: 'Installation', deballage: 'Unpacking', aucun: 'No typing' }, box: [['Numbers', 'retyped'], ['Wrong numbers', 'to expect'], ['A typing error', 'is seen at']], key: ['the number travels by itself', 'a person retypes it'], foot: 'One error for every 100 numbers typed, rounded.' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق', 'القياس'], titleSize: 108, subtitle: ['34 فتحة قيست بشكل صحيح.', 'وتسع ستائر معكوسة.'] },
    notes: { title: 'أيّ الرقمين هو العرض؟', header: '34 فتحة، وشخصان، وجهاز ليزر لكل واحد · مثال مركّب',
      alt: `مثال مركّب مرسوم بدمى خشبية مخروطة في 34 كوّة. الكوّة فتحة، والدمية ستارة. قاس الشخص الثاني الفتحات من 1 إلى 14، منها خمس مربعة، وهو يكتب الارتفاع أولاً؛ وقاس الشخص الأول الفتحات من 15 إلى 34، وهو يكتب العرض أولاً. دمية واقفة: ستارة في الاتجاه الصحيح. دمية ممدّدة على جنبها داخل الكوّة: ستارة معكوسة. دمية مستديرة: فتحة مربعة، يتساوى فيها الاتجاهان. رقمان بلا اسم: ${sitaraAr(note('deux').couches)} معكوسة. جملة في أعلى ورقة القياس: ${sitaraAr(note('phrase').couches)}، لأنها ليست أمام العين في الصفحة الثانية. خانتان مسمّاتان ورسم: ${sitaraAr(note('cases').couches)}، بسبب سهو في الفتحة 12. خانتان وصورة وسؤال: ${sitaraAr(note('photo').couches)} معكوسة، و${suaalAr(note('photo').questions)} منها ثلاثة بلا فائدة.`,
      nom: NN.ar, fen: 'الفتحة 12', sur: 'على ورقة القياس', larg: 'العرض', haut: 'الارتفاع', ordre: 'العرض × الارتفاع', dit: { deux: 'أيّ الرقمين هو العرض؟', phrase: 'الصفحة 2: بقيت الجملة في الصفحة 1', cases: 'تبادل الرقمان خانتيهما', photo: 'العرض أكبر من الارتفاع؟ صُحّح' }, p1: 'الصفحة 1', p2: 'الصفحة 2', reste: ['الصفحة 2 من ورقته:', 'الفتحات من 11 إلى 14'], seconde: 'الشخص الثاني: الفتحات من 1 إلى 14', premiere: 'الشخص الأول: الفتحات من 15 إلى 34', box: [['ستائر', 'معكوسة'], ['ستائر', 'صحيحة'], ['أسئلة', 'في الموقع']], key: ['الاتجاه الصحيح', 'معكوسة', 'فتحة مربعة', 'سؤال مطروح'], foot: 'بولغ في الأشكال ليظهر الاتجاه.' },
    erreur: { l: 'ar', title: 'خطأ صغير يتكرر مرتين', header: 'غرفة طولها 6.00 أمتار وعرضها 4.00 أمتار، للتبليط · مثال مركّب',
      alt: `مثال مركّب. دمية خشبية كبيرة تكبر أو تصغر بجانب محيطها الحقيقي بخط متقطع بقلم الرصاص، وكذلك أرضية الغرفة، وصناديق البلاط تتكدّس. مساحة الغرفة 24 متراً مربعاً. بزيادة 2% في كل ضلع، تصبح المساحة المقروءة ${dec('ar', E(2).surface)}، أي بزيادة 4.04%، ويُطلب ${sunduqAr(E(2).boites)} بدل ${E(0).juste}. بزيادة 4%: ${dec('ar', E(4).surface)} و${sunduqAr(E(4).boites)}. بنقص 4%: ${dec('ar', E(-4).surface)} و${sunduqAr(E(-4).boites)}، فينقص صندوقان. الصندوق يغطي 1.44 متر مربع، مع 10% للقصّ.`,
      nom: ET.ar, cotes: (l, w) => `الضلعان المقروءان: ${l} م و${w} م`, bo: 'الصناديق المطلوبة', box: [['المساحة المقروءة', 'بالمتر المربع'], ['الخطأ في', 'المساحة'], ['الصناديق', 'المطلوبة'], ['صناديق زائدة', 'أو ناقصة']], key: ['المحيط الحقيقي', 'صندوق مطلوب', 'صندوق ناقص', 'صندوق زائد'], foot: 'رُسمت الفروق أكبر بثلاث مرات.' },
    outils: { title: 'أي أداة لأي مقاس؟', header: 'الخطأ نفسه، 4.9 متر، أمام خمسة أطوال · مقاسات مركّبة',
      alt: `خمسة أطوال مركّبة، لكل طول دمية، بجانب مسطرة طولها 4.9 متر يُعاد رسمها بالمقياس نفسه. و4.9 متر هو نصف قطر الخطأ المعتاد لهاتف تحت سماء مكشوفة حسب GPS.gov، قُرئ في الأول من جانفي 2027. غطاء مفتاح الكهرباء، 8 سنتيمترات: المسطرة ${OP.ar('plaque')} طول الدمية، والأداة شريط القياس. فتحة 1.40 متر: ${OP.ar('fenetre')}، والأداة الليزر أو شريط القياس. غرفة 6 أمتار: ${OP.ar('piece')}، والأداة الليزر. واجهة 18 متراً: ${OP.ar('facade')}، والأداة الليزر ثم المخطط. قطعة أرض 200 متر: ${OP.ar('terrain')}، والأداة موقع الهاتف لتقدير عام، ومسّاح محترف للحدود.`,
      nom: (k) => `${ON.ar[k]}: ${OL.ar[k]}`, outil: 'الأداة المقترحة أولاً', lignes: { plaque: ['شريط القياس'], fenetre: ['الليزر أو', 'شريط القياس'], piece: ['الليزر'], facade: ['الليزر', 'ثم المخطط'], terrain: ['موقع الهاتف،', 'لتقدير عام'] }, regle: '4.9 م', box: [['الطول', 'المطلوب قياسه'], ['خطأ 4.9 متر في', 'طرف واحد يساوي']], val: OL.ar, part: OP.ar, key: ['الطول المطلوب قياسه', 'المسطرة: 4.9 متر'], foot: 'المصدر: GPS.gov، قُرئ في الأول من جانفي 2027.' },
    points: { title: 'كم نقطة في كل عرض؟', header: '34 فتحة أخرى، ليست مستقيمة تماماً · مثال مركّب',
      alt: `مثال مركّب. كوّة كبيرة متموّجة الجانبين، فيها علامة قلم رصاص عند كل نقطة مقيسة، ثم 34 كوّة صغيرة. تُطلب الستارة حسب أصغر عرض مقيس، ناقص أربعة مليمترات للخلوص. دمية واقفة في كوّتها: الستارة تدخل. دمية متوقفة في منتصف الارتفاع وبجانبها نشارة خشب: الستارة عالقة. نقطة واحدة في كل عرض: ${sitaraAr(P(1).coincent)} عالقة و${qiyasAr(P(1).mesures)}. نقطتان: ${sitaraAr(P(2).coincent)} و${qiyasAr(P(2).mesures)}. ثلاث نقاط: ${sitaraAr(P(3).coincent)} و${qiyasAr(P(3).mesures)}. أربع نقاط: ${sitaraAr(P(4).coincent)} و${qiyasAr(P(4).mesures)}. خمس نقاط: ${sitaraAr(P(5).coincent)} و${qiyasAr(P(5).mesures)}.`,
      nom: PN.ar, ouv: `الفتحة ${MODELE}، بالمليمتر`, rang: ['الوسط', 'الأعلى', 'الأسفل', 'الربع العلوي', 'الربع السفلي'], non: 'غير مقيس', calc: 'الأصغر ناقص الخلوص', va: 'هذه الستارة تدخل', co: 'هذه الستارة عالقة', box: [['ستائر', 'عالقة'], ['ستائر', 'تدخل'], ['قياسات', 'يجب أخذها']], key: ['تدخل', 'عالقة'], foot: 'علامة القلم: نقطة مقيسة.' },
    frappe: { title: 'من يعيد كتابة الرقم؟', header: '34 فتحة، و68 رقماً، وخمسة انتقالات · مثال مركّب',
      alt: `مثال مركّب. خمس دمى كبيرة في صف، واحدة لكل انتقال: من الموقع إلى عرض السعر، ومن عرض السعر إلى أمر التصنيع، ومن أمر التصنيع إلى الورشة، ومن الورشة إلى الملصق، ومن الملصق إلى عامل التركيب. دمية مفتوحة في داخلها دمية صغيرة: ينتقل الرقم وحده. دمية مغلقة وملصق وقلم: يعيد شخص كتابة 68 رقماً. بلا أي انتقال مربوط: 340 رقماً معاداً، منها نحو ثلاثة خاطئة بمعدل خطأ في كل 100. انتقال واحد: 272. انتقالان: 204. ثلاثة: 136. أربعة: 68، وأقل من رقم خاطئ واحد. الخمسة كلها: لا شيء. الخطأ المكتوب قبل التصنيع يظهر عند التركيب، وبعده عند فتح الطرد.`,
      cols: { devis: ['الموقع إلى', 'عرض السعر'], commande: ['عرض السعر', 'إلى أمر', 'التصنيع'], atelier: ['أمر التصنيع', 'إلى الورشة'], etiquette: ['الورشة', 'إلى الملصق'], poseur: ['الملصق إلى', 'عامل التركيب'] }, tape: 'معادة', lieu: { pose: 'عند التركيب', deballage: 'عند فتح الطرد', aucun: 'بلا كتابة' }, box: [['أرقام معاد', 'كتابتها'], ['أرقام خاطئة', 'متوقعة'], ['يظهر خطأ', 'الكتابة']], key: ['ينتقل الرقم وحده', 'يعيد شخص كتابته'], foot: 'خطأ واحد في كل 100 رقم مكتوب، بعد التقريب.' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };

// ── numbers listed in the captions ────────────────────────────────────────
const join = (L) => L.join(' · '); const col = (g) => (g === 'fr' ? ' :' : ':');
export const listNotes = (g) => join(NOTES.map((k) => `${NN[g][k]}${col(g)} ${note(k).couches}/${note(k).questions}`));
export const listErreur = (g) => join(span(ER.min, ER.max).map((e) => `${EN[g](e)}${col(g)} ${dec(g, erreur(e).surface)}/${erreur(e).boites}`));
export const listOutils = (g) => join(OBJETS.map((k) => `${OL[g][k]}${col(g)} ${OP[g](k)}`));
export const listPoints = (g) => join(span(PO.min, PO.max).map((n) => `${g === 'ar' ? nuqtaAr(n) : n}${col(g)} ${points(n).coincent}/${points(n).mesures}`));
export const listFrappe = (g) => join(span(0, 5).map((n) => `${g === 'ar' ? marraAr(n) : n}${col(g)} ${(5 - n) * NOMBRES}`));
