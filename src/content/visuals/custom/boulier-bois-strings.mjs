// Data, arithmetic and words of the figures of boulier-bois.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The tile shop, the four rooms, the boxes, the 10 % added for cuts, the intervals assumed for a missing
// answer, the twenty past jobs, the nine facts and the eight questions at the counter are constructed examples: nothing here is a measure
// or advice, and no product is described.
// The figures, the sentences under them, the captions and the check script all use the functions below. Areas are whole square
// centimetres, so that no decimal number is ever rounded by accident.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// Arabic: small counts in words, then the right form of the noun
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${one.split(' ')[0]}`);
export const olbAr = (n) => cnt(n, 'لا علبة', 'علبة واحدة', 'علبتان', 'علب', 'علبة', arF);
export const suaAr = (n) => cnt(n, 'لا سؤال', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', arM);
export const warAr = (n) => cnt(n, 'لا ورشة', 'ورشة واحدة', 'ورشتان', 'ورشات', 'ورشة', arF);
export const amrAr = (n) => cnt(n, 'لا شيء', 'أمر واحد', 'أمران', 'أمور', 'أمراً', arM);
export const maaAr = (n) => cnt(n, 'لا معلومة', 'معلومة واحدة', 'معلومتان', 'معلومات', 'معلومة', arF);
const low = (l, w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1));
const list = (l, L) => L.map((w) => low(l, w)).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
const sum = (L) => L.reduce((a, b) => a + b, 0);
// whole square centimetres to square metres, two decimals at most, comma in French
export const m2 = (l, cm) => { const v = String(Math.round(cm / 100) / 100); return l === 'fr' ? v.replace('.', ',') : v; };
const up = (n, d) => Math.floor((n + d - 1) / d);

// ── the shop's rule ───────────────────────────────────────────────────────
export const PIECES = [[410, 320], [360, 310], [520, 390], [240, 180]]; // centimetres
export const AIRES = PIECES.map(([a, b]) => a * b); // 131200, 111600, 202800, 43200
export const TOTAL = sum(AIRES); // 488800
export const CARTON = 14400; export const CARTON2 = 12600; // 8 tiles of 30 × 60 cm a box, then 7
export const COUPE = 10; // per cent added for cuts
export const parPiece = (carton = CARTON, plus = COUPE) => AIRES.map((a) => up(a * (100 + plus), carton * 100));
export const BESOIN = (TOTAL * (100 + COUPE)) / 100; // 537680

// ── 1. seven questions, one range ─────────────────────────────────────────
export const QU = ['mesures', 'pieces', 'format', 'pose', 'plinthe', 'reprise', 'couleur']; export const QU_DEF = {};
// what is assumed while a question has not been asked
export const SUPPOSE = { aire: [440000, 540000], pieces: [3, 5], format: [12800, 14400], pose: [10, 15], plinthe: [0, 9] };
const VRAI = { pieces: 4, format: 14400, pose: 10, plinthe: 0 };
export const questions = (s) => {
  const val = (k) => (s[k] ? [VRAI[k]] : SUPPOSE[k]); const R = [];
  val('format').forEach((c) => val('pose').forEach((p) => val('plinthe').forEach((t) => {
    if (s.mesures) R.push(sum(parPiece(c, p + t)));
    // rooms not measured: n rooms add between 0 and n - 1 boxes to the rounded total
    else SUPPOSE.aire.forEach((a) => val('pieces').forEach((n) => { const b = up(a * (100 + p + t), c * 100); R.push(b, b + n - 1); }));
  })));
  const min = Math.min(...R); const max = Math.max(...R); return { on: QU.filter((k) => !!s[k]), min, max, ecart: max - min };
};
export const QN = {
  fr: { mesures: 'Mesures des pièces', pieces: 'Nombre de pièces', format: 'Taille du carreau', pose: 'Pose droite ou en biais', plinthe: 'Plinthe assortie', reprise: 'Reprise des cartons', couleur: 'Couleur' },
  en: { mesures: 'Size of each room', pieces: 'Number of rooms', format: 'Tile size', pose: 'Straight or diagonal', plinthe: 'Matching skirting', reprise: 'Unopened boxes back', couleur: 'Colour' },
  ar: { mesures: 'قياسات كل غرفة', pieces: 'عدد الغرف', format: 'قياس البلاطة', pose: 'تركيب مستقيم أو مائل', plinthe: 'وزرة من البلاط نفسه', reprise: 'إرجاع العلب المغلقة', couleur: 'اللون' },
};
const quSay = (l) => (s) => { const q = questions(s); const n = q.on.length; const W = q.on.map((k) => QN[l][k]); const one = q.min === q.max;
  if (l === 'fr') return `${n} ${s2(l, n, 'question posée', 'questions posées')} sur 7${n ? ` : ${list(l, W)}` : ', le visiteur a seulement tapé « 49 m² »'}. ${one ? `Résultat : ${q.min} cartons, sans écart.` : `Fourchette : de ${q.min} à ${q.max} cartons, soit ${q.ecart} ${s2(l, q.ecart, 'carton', 'cartons')} d’écart.`} ${s.reprise ? 'Phrase affichée : « les cartons non ouverts sont repris ». ' : ''}${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'question', 'questions')} asked out of 7${n ? `: ${list(l, W)}` : ', the visitor has only typed “49 m²”'}. ${one ? `Result: ${q.min} boxes, no gap.` : `Range: from ${q.min} to ${q.max} boxes, a gap of ${q.ecart} ${s2(l, q.ecart, 'box', 'boxes')}.`} ${s.reprise ? 'Sentence shown: “unopened boxes are taken back”. ' : ''}${EX.en}`;
  return `الأسئلة المطروحة من أصل سبعة: ${n ? `${suaAr(n)} (${list(l, W)})` : 'لا سؤال، فالزائر كتب «49 م²» فقط'}. ${one ? `النتيجة: ${q.min} علبة، دون فارق.` : `المجال: من ${q.min} إلى ${q.max} علبة، والفارق ${olbAr(q.ecart)}.`} ${s.reprise ? 'الجملة المعروضة: «تُسترجع العلب المغلقة». ' : ''}${EX.ar}`; };

// ── 2. how wide must the range be? twenty past jobs ───────────────────────
// [estimate, boxes really used]; the last three have a cause that no width repairs
export const CHANTIERS = [[40, 40], [25, 25], [32, 32], [18, 18], [44, 42], [50, 52], [40, 42], [20, 21], [60, 63], [33, 36], [44, 40], [52, 57], [30, 33], [28, 32], [35, 40], [45, 54], [21, 26], [26, 34], [48, 63], [36, 48]];
export const HORS = { 17: 'angles', 18: 'piece', 19: 'mesure' };
export const LA = { min: 0, max: 25, step: 5, def: 10 };
export const ecart = ([e, u]) => (100 * (u - e)) / e;
export const largeur = (h) => { const L = CHANTIERS.map(([e, u], i) => ({ i, e, u, dans: Math.abs(u - e) * 100 <= h * e })); const dans = L.filter((x) => x.dans).length; const est = sum(parPiece()); return { h, L, dans, dehors: L.length - dans, bas: Math.floor((est * (100 - h)) / 100), haut: up(est * (100 + h), 100) }; };
const laSay = (l) => (h) => { const q = largeur(h); const T = CHANTIERS.length;
  if (l === 'fr') return `Écart accepté : ${h} % de chaque côté. Pour 40 cartons calculés, la page affiche ${h ? `de ${q.bas} à ${q.haut}` : '40, sans fourchette'}. Sur ${T} anciens chantiers rejoués, ${q.dans} ${s2(l, q.dans, 'tombe', 'tombent')} dans la fourchette et ${q.dehors} en dehors. ${EX.fr}`;
  if (l === 'en') return `Margin accepted: ${h}% on each side. For 40 boxes calculated, the page shows ${h ? `from ${q.bas} to ${q.haut}` : '40, without a range'}. Out of ${T} past jobs replayed, ${q.dans} ${s2(l, q.dans, 'falls', 'fall')} inside the range and ${q.dehors} outside. ${EX.en}`;
  return `الهامش المقبول: ${h}% من كل جهة. مقابل 40 علبة محسوبة، تعرض الصفحة ${h ? `من ${q.bas} إلى ${q.haut}` : '40 دون مجال'}. من بين ${T} ورشة سابقة أُعيد حسابها، داخل المجال: ${warAr(q.dans)}، وخارجه: ${warAr(q.dehors)}. ${EX.ar}`; };

// ── 3. three places to round ──────────────────────────────────────────────
export const AR = ['proche', 'total', 'piece']; export const AR_DEF = 'proche';
export const arrondi = (k) => {
  const need = parPiece(); const n = k === 'piece' ? sum(need) : k === 'total' ? up(BESOIN, CARTON) : Math.round(BESOIN / CARTON);
  // the boxes are handed out room after room until none is left
  let left = n; const pieces = need.map((b) => { const got = Math.min(b, left); left -= got; return { need: b, got, manque: b - got }; });
  const couvre = n * CARTON; return { k, n, pieces, couvre, reste: couvre - BESOIN, manque: sum(pieces.map((p) => p.manque)) };
};
export const AN = {
  fr: { proche: 'Au plus proche, sur le total', total: 'Au-dessus, sur le total', piece: 'Au-dessus, pièce par pièce' },
  en: { proche: 'To the nearest, on the total', total: 'Up, on the total', piece: 'Up, room by room' },
  ar: { proche: 'إلى الأقرب، على المجموع', total: 'إلى الأعلى، على المجموع', piece: 'إلى الأعلى، غرفة بغرفة' },
};
const arSay = (l) => (k) => { const q = arrondi(k); const c = m2(l, q.couvre); const r = m2(l, Math.abs(q.reste)); const b = m2(l, BESOIN); const court = q.reste < 0;
  if (l === 'fr') return `${AN.fr[k]} : ${q.n} cartons, qui couvrent ${c} m² pour ${b} m² nécessaires : ${court ? `il manque ${r} m²` : `il reste ${r} m²`}. En servant les pièces l’une après l’autre, ${q.manque ? `il manque ${q.manque} cartons à la quatrième` : 'il ne manque aucun carton'}. ${EX.fr}`;
  if (l === 'en') return `${AN.en[k]}: ${q.n} boxes, which cover ${c} m² for ${b} m² needed: ${court ? `${r} m² short` : `${r} m² left over`}. Serving the rooms one after the other, ${q.manque ? `the fourth is ${q.manque} boxes short` : 'no box is missing'}. ${EX.en}`;
  return `${AN.ar[k]}: ${q.n} علبة تغطي ${c} م²، والمطلوب ${b} م²: ${court ? `ينقص ${r} م²` : `يبقى ${r} م²`}. وعند توزيع العلب على الغرف واحدة بعد أخرى، ${q.manque ? `ينقص الغرفةَ الرابعة ${olbAr(q.manque)}` : 'لا تنقص أي علبة'}. ${EX.ar}`; };

// ── 4. when is the telephone number asked for? ────────────────────────────
export const TE = ['avant', 'apres', 'jamais']; export const TE_DEF = 'avant';
export const VU = ['resultat', 'hypotheses', 'absent', 'suite', 'corriger'];
export const RECU = ['moyen', 'prenom', 'mesures', 'pose', 'carreau', 'plinthe', 'resultat', 'regle', 'demande'];
export const telephone = (k) => ({ k,
  vu: k === 'avant' ? [] : k === 'apres' ? VU : VU.filter((x) => x !== 'suite'),
  recu: k === 'avant' ? ['moyen', 'prenom'] : k === 'apres' ? RECU : RECU.filter((x) => x !== 'prenom' && x !== 'demande') });
export const TN = {
  fr: { avant: 'Avant le résultat', apres: 'Après, si la personne le veut', jamais: 'Jamais, un bouton « envoyer »' },
  en: { avant: 'Before the result', apres: 'After it, if the person wants to', jamais: 'Never, a “send” button' },
  ar: { avant: 'قبل النتيجة', apres: 'بعدها، إن أراد الزائر', jamais: 'لا يُطلب، بل زر «إرسال»' },
};
export const VN = {
  fr: { resultat: 'Le résultat', hypotheses: 'Ce qui a été supposé', absent: 'Ce qui n’est pas compté', suite: 'Ce qui se passe ensuite', corriger: 'Corriger une réponse' },
  en: { resultat: 'The result', hypotheses: 'What was assumed', absent: 'What is not counted', suite: 'What happens next', corriger: 'How to correct an answer' },
  ar: { resultat: 'النتيجة', hypotheses: 'ما افترضته الحاسبة', absent: 'ما لم يُحسب', suite: 'ما الذي يحدث بعد ذلك', corriger: 'كيف يصحّح إجابة' },
};
export const RN = {
  fr: { moyen: 'Un moyen de répondre', prenom: 'Le prénom', mesures: 'Les mesures des pièces', pose: 'La pose, droite ou en biais', carreau: 'La taille du carreau', plinthe: 'La plinthe, oui ou non', resultat: 'Le résultat affiché', regle: 'La règle et la date', demande: 'Ce que la personne demande' },
  en: { moyen: 'A way to reply', prenom: 'The first name', mesures: 'The size of each room', pose: 'Straight or diagonal laying', carreau: 'The tile size', plinthe: 'The skirting, yes or no', resultat: 'The result shown', regle: 'The rule and the date', demande: 'What the person is asking' },
  ar: { moyen: 'وسيلة للرد', prenom: 'الاسم', mesures: 'قياسات الغرف', pose: 'التركيب، مستقيم أو مائل', carreau: 'قياس البلاطة', plinthe: 'الوزرة، نعم أو لا', resultat: 'النتيجة المعروضة', regle: 'القاعدة والتاريخ', demande: 'ما يطلبه الزائر' },
};
const teSay = (l) => (k) => { const q = telephone(k); const v = q.vu.length; const r = q.recu.length;
  if (l === 'fr') return `Numéro demandé : ${low(l, TN.fr[k])}. Au moment de décider, le visiteur a vu ${v} ${s2(l, v, 'élément', 'éléments')} sur ${VU.length}. Si la demande part, l’équipe de vente reçoit ${r} informations sur ${RECU.length}. ${EX.fr}`;
  if (l === 'en') return `Number asked for: ${low(l, TN.en[k])}. When they decide, the visitor has seen ${v} ${s2(l, v, 'item', 'items')} out of ${VU.length}. If the request is sent, the salesperson receives ${r} facts out of ${RECU.length}. ${EX.en}`;
  return `رقم الهاتف: ${TN.ar[k]}. ما رآه الزائر لحظة القرار، من أصل خمسة أمور: ${amrAr(v)}. وإذا أُرسل الطلب، فما يصل إلى البائع من أصل تسع معلومات: ${maaAr(r)}. ${EX.ar}`; };

// ── 5. three weeks later, at the counter ──────────────────────────────────
export const GA = ['resultat', 'reponses', 'tout']; export const GA_DEF = 'resultat';
export const JOURS = { calcul: 2, change: 14, retour: 23 }; // December 2026; the box goes from 8 to 7 tiles on the 14th
export const CO = ['pieces', 'pose', 'carreau', 'lu', 'jour', 'regle', 'present', 'pourquoi'];
export const comptoir = (k) => { const avant = sum(parPiece()); const apres = sum(parPiece(CARTON2)); return { k, avant, apres,
  ok: k === 'resultat' ? ['lu'] : k === 'reponses' ? ['pieces', 'pose', 'carreau', 'present'] : CO,
  montre: k === 'resultat' ? [avant] : k === 'reponses' ? [apres] : [avant, apres] }; };
export const GN = {
  fr: { resultat: 'Le résultat seul', reponses: 'Les réponses seules', tout: 'Réponses, résultat, règle et date' },
  en: { resultat: 'The result only', reponses: 'The answers only', tout: 'Answers, result, rule and date' },
  ar: { resultat: 'النتيجة وحدها', reponses: 'الإجابات وحدها', tout: 'الإجابات والنتيجة والقاعدة والتاريخ' },
};
export const CN = {
  fr: { pieces: 'Quelles pièces ?', pose: 'Droite ou en biais ?', carreau: 'Quel carreau ?', lu: 'Quel nombre, ce jour-là ?', jour: 'Calculé quel jour ?', regle: 'Avec quelle règle ?', present: 'Combien aujourd’hui ?', pourquoi: 'Pourquoi cet écart ?' },
  en: { pieces: 'Which rooms?', pose: 'Straight or diagonal?', carreau: 'Which tile?', lu: 'Which number, that day?', jour: 'Calculated on what day?', regle: 'With which rule?', present: 'How many today?', pourquoi: 'Why the difference?' },
  ar: { pieces: 'أي غرف؟', pose: 'مستقيم أم مائل؟', carreau: 'أي بلاطة؟', lu: 'أي رقم في ذلك اليوم؟', jour: 'في أي يوم حُسب؟', regle: 'بأي قاعدة؟', present: 'كم علبة اليوم؟', pourquoi: 'لماذا هذا الفارق؟' },
};
const gaSay = (l) => (k) => { const q = comptoir(k); const n = q.ok.length; const two = q.montre.length > 1;
  if (l === 'fr') return `Gardé : ${low(l, GN.fr[k])}. Le comptoir affiche ${two ? `${q.avant} cartons, puis ${q.apres} avec la règle du jour, et dit pourquoi` : `${q.montre[0]} cartons`}. ${n} ${s2(l, n, 'question', 'questions')} sur ${CO.length} ${s2(l, n, 'a', 'ont')} une réponse. ${EX.fr}`;
  if (l === 'en') return `Saved: ${low(l, GN.en[k])}. The counter shows ${two ? `${q.avant} boxes, then ${q.apres} with today’s rule, and says why` : `${q.montre[0]} boxes`}. ${n} ${s2(l, n, 'question', 'questions')} out of ${CO.length} ${s2(l, n, 'has', 'have')} an answer. ${EX.en}`;
  return `المحفوظ: ${GN.ar[k]}. تعرض الشاشة عند البائع ${two ? `${q.avant} علبة، ثم ${q.apres} علبة بقاعدة اليوم، مع السبب` : `${q.montre[0]} علبة`}. الأسئلة التي لها جواب من أصل ثمانية: ${suaAr(n)}. ${EX.ar}`; };

// ── words drawn in the figures ────────────────────────────────────────────
const ALT = {
  fr: {
    questions: `Boulier en bois. Sept questions, chacune avec une perle poussée quand la question est posée. En dessous, trois tiges de dix perles et une longue tige numérotée de 31 à 60 : une perle vaut un carton, deux pinces de laiton marquent le début et la fin de la fourchette. Sans aucune question, la fourchette va de ${questions({}).min} à ${questions({}).max} cartons ; avec les sept, le résultat est ${questions(Object.fromEntries(QU.map((k) => [k, true]))).min}. Exemple construit.`,
    largeur: `Boulier de cinq tiges : vingt anciens chantiers, une perle chacun, placés selon l’écart entre les cartons calculés et les cartons utilisés. Deux pinces de laiton s’écartent avec la largeur choisie, de 0 à 25 %. Sur une dernière tige, les perles à l’intérieur sont poussées d’un côté : ${span(0, 25, 5).map((h) => largeur(h).dans).join(', ')} chantiers sur 20. Exemple construit.`,
    arrondi: `Boulier de quatre tiges, une par pièce, et une tige pour le total. Une perle vaut un carton. Arrondi au plus proche sur le total : 37 cartons ; au-dessus sur le total : 38 ; au-dessus pièce par pièce : 40. Les cartons manquants sont dessinés en pointillé sur la quatrième pièce. Exemple construit.`,
    telephone: `Deux bouliers. Le premier montre ce que le visiteur a vu au moment de décider, cinq tiges ; le second ce que l’équipe de vente reçoit, neuf tiges. Numéro demandé avant le résultat : 0 et 2 ; après, si la personne le veut : 5 et 9 ; jamais, avec un bouton « envoyer » : 4 et 7. Exemple construit.`,
    garder: `Un boulier montre le nombre de cartons affiché au comptoir trois semaines plus tard, et huit petites tiges montrent les questions qui ont une réponse. Résultat seul : 40 cartons, 1 réponse ; réponses seules : 44 cartons, 4 réponses ; réponses, résultat, règle et date : 40 puis 44, 8 réponses. Exemple construit.`,
  },
  en: {
    questions: `Wooden counting frame. Seven questions, each with a bead pushed aside when the question is asked. Below, three rods of ten beads and one long rod numbered from 31 to 60: one bead is one box, and two brass clips mark the start and the end of the range. With no question, the range goes from ${questions({}).min} to ${questions({}).max} boxes; with all seven, the result is ${questions(Object.fromEntries(QU.map((k) => [k, true]))).min}. Constructed example.`,
    largeur: `Counting frame with five rods: twenty past jobs, one bead each, placed by the difference between the boxes calculated and the boxes used. Two brass clips move apart with the width chosen, from 0 to 25%. On a last rod, the beads inside are pushed to one side: ${span(0, 25, 5).map((h) => largeur(h).dans).join(', ')} jobs out of 20. Constructed example.`,
    arrondi: `Counting frame with four rods, one for each room, and one rod for the total. One bead is one box. Rounding to the nearest on the total: 37 boxes; up on the total: 38; up room by room: 40. The missing boxes are drawn as dashed outlines on the fourth room. Constructed example.`,
    telephone: `Two counting frames. The first shows what the visitor has seen when they decide, five rods; the second what the salesperson receives, nine rods. Number asked for before the result: 0 and 2; after it, if the person wants to: 5 and 9; never, with a “send” button: 4 and 7. Constructed example.`,
    garder: `A counting frame shows the number of boxes displayed at the counter three weeks later, and eight small rods show the questions that have an answer. Result only: 40 boxes, 1 answer; answers only: 44 boxes, 4 answers; answers, result, rule and date: 40 then 44, 8 answers. Constructed example.`,
  },
  ar: {
    questions: `معداد خشبي. سبعة أسئلة، لكل سؤال خرزة تُدفع إلى الجانب حين يُطرح. وتحتها ثلاثة قضبان في كل منها عشر خرزات، وقضيب طويل مرقّم من 31 إلى 60: كل خرزة تساوي علبة، ومشبكان من النحاس يحددان بداية المجال ونهايته. دون أي سؤال يمتد المجال من ${questions({}).min} إلى ${questions({}).max} علبة، وبالأسئلة السبعة تكون النتيجة ${questions(Object.fromEntries(QU.map((k) => [k, true]))).min} علبة. مثال مركّب.`,
    largeur: `معداد من خمسة قضبان: عشرون ورشة سابقة، لكل ورشة خرزة، موضوعة حسب الفرق بين العلب المحسوبة والعلب المستعملة. يتباعد مشبكان من النحاس مع الهامش المختار، من 0 إلى 25%. وعلى القضيب الأخير تُدفع الخرزات الواقعة داخل المجال إلى جانب واحد: ${span(0, 25, 5).map((h) => largeur(h).dans).join('، ')} من أصل 20. مثال مركّب.`,
    arrondi: `معداد من أربعة قضبان، قضيب لكل غرفة، وقضيب للمجموع. كل خرزة تساوي علبة. التقريب إلى الأقرب على المجموع: 37 علبة؛ إلى الأعلى على المجموع: 38؛ إلى الأعلى غرفة بغرفة: 40. والعلب الناقصة مرسومة بخط متقطع على قضيب الغرفة الرابعة. مثال مركّب.`,
    telephone: `معدادان. يبيّن الأول ما رآه الزائر لحظة القرار، في خمسة قضبان، ويبيّن الثاني ما يصل إلى البائع، في تسعة قضبان. رقم الهاتف قبل النتيجة: لا شيء ثم معلومتان؛ بعدها إن أراد الزائر: خمسة أمور وتسع معلومات؛ دون طلبه، مع زر «إرسال»: أربعة أمور وسبع معلومات. مثال مركّب.`,
    garder: `معداد يبيّن عدد العلب المعروض عند البائع بعد ثلاثة أسابيع، وثمانية قضبان صغيرة تبيّن الأسئلة التي لها جواب. النتيجة وحدها: 40 علبة وجواب واحد؛ الإجابات وحدها: 44 علبة وأربعة أجوبة؛ الإجابات والنتيجة والقاعدة والتاريخ: 40 ثم 44، وثمانية أجوبة. مثال مركّب.`,
  },
};
const WORDS = {
  fr: {
    cover: { eyebrow: 'Simulateur en ligne · Algérie · 2027', title: ['Créer un', 'simulateur', 'en ligne'], titleSize: 104, subtitle: ['37 cartons à l’écran,', '40 cartons au comptoir.'], a: 'à l’écran', b: 'au comptoir' },
    questions: { title: 'Quelles questions poser ?', header: 'Le visiteur a tapé « 49 m² ». Une perle = un carton', key: ['posée', 'pas posée'], trente: ['Les 30 premiers', 'cartons sont', 'comptés d’office'], leg: ['compté', 'possible', 'hors fourchette'], box: ['Questions posées', 'Fourchette, en cartons', 'Écart, en cartons'], sur: 'sur 7', a: (a, b) => (a === b ? `${a}` : `${a} à ${b}`), rep: ['Cartons non ouverts : à demander', 'Cartons non ouverts : repris'], foot: 'Exemple construit, toutes les combinaisons comptées' },
    largeur: { title: 'Quelle largeur de fourchette ?', header: 'Vingt anciens chantiers, une perle chacun', moins: 'moins de cartons que prévu', plus: 'plus que prévu', key: ['dans la fourchette', 'en dehors'], box: ['Affiché pour 40 cartons', 'Dans la fourchette', 'En dehors'], sur: 'sur 20', a: (a, b) => (a === b ? `${a}` : `${a} à ${b}`), hors: ['A · une pièce avec beaucoup d’angles', 'B · une pièce ajoutée pendant les travaux', 'C · un mur mal mesuré'], horsT: 'Trois chantiers restent dehors, même à 25 %', foot: 'Exemple construit, ce n’est pas une garantie' },
    arrondi: { title: 'Où faut-il arrondir ?', header: 'Quatre pièces, 48,88 m², une perle = un carton', piece: 'Pièce', total: 'Total', key: ['carton remis', 'carton manquant'], box: ['Cartons', 'Surface couverte, en m²', 'En trop, en m²', 'Manque, en m²', 'Manque pour la pièce 4'], unit: 'cartons', foot: 'Exemple construit · 53,77 m² nécessaires' },
    telephone: { title: 'Quand demander le numéro ?', header: 'Une perle = une chose vue ou reçue', cote: ['Le visiteur a vu', 'L’équipe de vente reçoit'], sur: ['sur 5', 'sur 9'], key: ['oui', 'non'], foot: 'Exemple construit, si la demande est envoyée' },
    garder: { title: 'Trois semaines plus tard', header: 'Le visiteur revient au comptoir avec son lien', ecran: 'Le comptoir affiche', puis: 'puis', cart: 'cartons', aujourdhui: 'avec la règle du jour', box: 'Questions qui ont une réponse', sur: 'sur 8', key: ['une réponse', 'pas de réponse'], foot: 'Exemple construit · la règle a changé le 14 décembre' },
  },
  en: {
    cover: { eyebrow: 'Online calculator · Algeria · 2027', title: ['Create', 'an online', 'calculator'], titleSize: 104, subtitle: ['37 boxes on the screen,', '40 boxes at the counter.'], a: 'on screen', b: 'in the shop' },
    questions: { title: 'Which questions are worth asking?', header: 'The visitor has typed “49 m²”. One bead = one box', key: ['asked', 'not asked'], trente: ['The first 30 are', 'counted in', 'every case'], leg: ['counted', 'possible', 'out of range'], box: ['Questions asked', 'Range, in boxes', 'Gap, in boxes'], sur: 'out of 7', a: (a, b) => (a === b ? `${a}` : `${a} to ${b}`), rep: ['Unopened boxes: to be asked', 'Unopened boxes: taken back'], foot: 'Constructed example, every combination counted' },
    largeur: { title: 'How wide should the range be?', header: 'Twenty past jobs, one bead each', moins: 'fewer boxes than planned', plus: 'more than planned', key: ['inside the range', 'outside'], box: ['Shown for 40 boxes', 'Inside the range', 'Outside'], sur: 'out of 20', a: (a, b) => (a === b ? `${a}` : `${a} to ${b}`), hors: ['A · a room with many corners', 'B · a room added during the work', 'C · a wall measured wrongly'], horsT: 'Three jobs stay outside, even at 25%', foot: 'Constructed example, not a guarantee' },
    arrondi: { title: 'Where should it be rounded?', header: 'Four rooms, 48.88 m², one bead = one box', piece: 'Room', total: 'Total', key: ['box handed over', 'box missing'], box: ['Boxes', 'Area covered, in m²', 'Left over, in m²', 'Short, in m²', 'Missing for room 4'], unit: 'boxes', foot: 'Constructed example · 53.77 m² needed' },
    telephone: { title: 'When to ask for the number?', header: 'One bead = one thing seen or received', cote: ['Visitor has seen', 'Salesperson receives'], sur: ['out of 5', 'out of 9'], key: ['yes', 'no'], foot: 'Constructed example, if the request is sent' },
    garder: { title: 'Three weeks later', header: 'The visitor comes back to the counter with their link', ecran: 'The counter shows', puis: 'then', cart: 'boxes', aujourdhui: 'with today’s rule', box: 'Questions that have an answer', sur: 'out of 8', key: ['an answer', 'no answer'], foot: 'Constructed example · the rule changed on 14 December' },
  },
  ar: {
    cover: { eyebrow: 'حاسبة أونلاين · الجزائر · 2027', title: ['إنشاء', 'حاسبة', 'أونلاين'], titleSize: 108, subtitle: ['37 علبة على الشاشة،', 'و40 علبة عند البائع.'], a: 'على الشاشة', b: 'عند البائع', as: 28 },
    questions: { title: 'أي أسئلة تستحق أن تُطرح؟', header: 'كتب الزائر «49 م²». كل خرزة تساوي علبة', key: ['مطروح', 'غير مطروح'], trente: ['أول 30 علبة', 'محسوبة في', 'كل الأحوال'], leg: ['محسوبة', 'ممكنة', 'خارج المجال'], box: ['الأسئلة المطروحة', 'المجال، بالعلب', 'الفارق، بالعلب'], sur: 'من أصل 7', a: (a, b) => (a === b ? `${a}` : `${a} – ${b}`), rep: ['العلب المغلقة: يبقى السؤال قائماً', 'العلب المغلقة: تُسترجع'], foot: 'مثال مركّب، حُسبت فيه كل الاحتمالات' },
    largeur: { title: 'ما العرض المناسب للمجال؟', header: 'عشرون ورشة سابقة، لكل ورشة خرزة', moins: 'علب أقل من المتوقع', plus: 'أكثر من المتوقع', key: ['داخل المجال', 'خارجه'], box: ['المعروض مقابل 40 علبة', 'داخل المجال', 'خارج المجال'], sur: 'من أصل 20', a: (a, b) => (a === b ? `${a}` : `${a} – ${b}`), hors: ['أ · غرفة كثيرة الزوايا', 'ب · غرفة أُضيفت أثناء العمل', 'ج · جدار قيس خطأً'], horsT: 'ثلاث ورشات تبقى خارج المجال، حتى مع 25%', foot: 'مثال مركّب، وليس ضماناً' },
    arrondi: { title: 'أين يجب التقريب؟', header: 'أربع غرف، 48.88 م²، كل خرزة تساوي علبة', piece: 'الغرفة', total: 'المجموع', key: ['علبة مسلَّمة', 'علبة ناقصة'], box: ['عدد العلب', 'المساحة المغطاة، بالمتر المربع', 'الزائد، بالمتر المربع', 'الناقص، بالمتر المربع', 'الناقص للغرفة الرابعة'], unit: 'علبة', foot: 'مثال مركّب · المطلوب 53.77 م²' },
    telephone: { title: 'متى يُطلب رقم الهاتف؟', header: 'كل خرزة تساوي أمراً رُئي أو وصل', cote: ['ما رآه الزائر', 'ما يصل إلى البائع'], sur: ['من أصل 5', 'من أصل 9'], key: ['نعم', 'لا'], foot: 'مثال مركّب، إذا أُرسل الطلب' },
    garder: { title: 'بعد ثلاثة أسابيع', header: 'يعود الزائر إلى المحل ومعه الرابط', ecran: 'تعرض الشاشة عند البائع', puis: 'ثم', cart: 'علبة', aujourdhui: 'بقاعدة اليوم', box: 'الأسئلة التي لها جواب', sur: 'من أصل 8', key: ['له جواب', 'بلا جواب'], foot: 'مثال مركّب · تغيّرت القاعدة في 14 ديسمبر' },
  },
};
export const DRAWN = Object.fromEntries(['fr', 'en', 'ar'].map((l) => { const o = Object.fromEntries(Object.entries(WORDS[l]).map(([k, v]) => [k, k === 'cover' ? v : { ...v, l, alt: ALT[l][k] }])); return [l, l === 'fr' ? typo(o) : o]; }));

// ── words of the reader controls ──────────────────────────────────────────
const LABELS = { fr: { questions: 'Posez une question', largeur: 'Écart accepté de chaque côté', arrondi: 'Où arrondir', telephone: 'Quand demander le numéro', garder: 'Ce que l’on garde' }, en: { questions: 'Ask a question', largeur: 'Margin accepted on each side', arrondi: 'Where to round', telephone: 'When to ask for the number', garder: 'What is saved' }, ar: { questions: 'اطرح سؤالاً', largeur: 'الهامش المقبول من كل جهة', arrondi: 'أين يكون التقريب', telephone: 'متى يُطلب الرقم', garder: 'ما الذي يُحفظ' } };
const SAY = { questions: quSay, largeur: laSay, arrondi: arSay, telephone: teSay, garder: gaSay };
const OPT = { questions: QN, arrondi: AN, telephone: TN, garder: GN };
export const CONTROLS = Object.fromEntries(['fr', 'en', 'ar'].map((l) => { const o = Object.fromEntries(Object.keys(SAY).map((k) => [k, { label: LABELS[l][k], options: OPT[k] && OPT[k][l], format: (v) => (l === 'ar' ? `${v}%` : l === 'fr' ? `${v} %` : `${v}%`), say: SAY[k](l) }])); return [l, l === 'fr' ? typo(o) : o]; }));

// ── every state in one line, for the captions ─────────────────────────────
const only = (...L) => Object.fromEntries(L.map((k) => [k, true]));
const rg = (l, q) => (q.min === q.max ? `${q.min}` : l === 'fr' ? `${q.min} à ${q.max}` : l === 'en' ? `${q.min} to ${q.max}` : `من ${q.min} إلى ${q.max}`);
export const listQuestions = (l) => { const all = only(...QU); const E = { fr: ['aucune question', 'les sept'], en: ['no question', 'all seven'], ar: ['دون أي سؤال', 'الأسئلة السبعة'] }[l]; return [`${E[0]} ${rg(l, questions({}))}`, ...QU.map((k) => `${low(l, QN[l][k])} ${rg(l, questions(only(k)))}`), `${E[1]} ${rg(l, questions(all))}`].join(' · '); };
export const listLargeur = (l) => span(LA.min, LA.max, LA.step).map((h) => `${h}${l === 'fr' ? `${N}%` : '%'} : ${largeur(h).dans}`).map((x) => (l === 'fr' ? x : x.replace(' :', ':'))).join(' · ');
export const listArrondi = (l) => AR.map((k) => { const q = arrondi(k); return `${low(l, AN[l][k])} ${q.n} / ${m2(l, q.couvre)} / ${q.manque}`; }).join(' · ');
export const listTelephone = (l) => TE.map((k) => { const q = telephone(k); return `${low(l, TN[l][k])} ${q.vu.length} / ${q.recu.length}`; }).join(' · ');
export const listGarder = (l) => GA.map((k) => { const q = comptoir(k); return `${low(l, GN[l][k])} ${q.montre.join(l === 'ar' ? ' ثم ' : l === 'fr' ? ' puis ' : ' then ')} / ${q.ok.length}`; }).join(' · ');
