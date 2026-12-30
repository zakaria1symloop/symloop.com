// Data, arithmetic and words of the figures of jouets-en-tole.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The business, its driver, the twenty-four disagreements, the thirty-two stops, the fourteen parcels that
// come back and every count are constructed examples: nothing here is a measure, and no product is described.
// The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// Arabic: small counts in words, then the right form of the noun
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, sg, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const desAr = (n) => cnt(n, 'لا خلاف', 'خلاف واحد', 'خلافان', 'خلافات', 'خلافاً', 'خلاف', arM);
const desAccAr = (n) => (n === 1 ? 'خلافاً واحداً' : n === 2 ? 'خلافين' : desAr(n));
export const tarAr = (n) => cnt(n, 'لا طرد', 'طرد واحد', 'طردان', 'طرود', 'طرداً', 'طرد', arM);
const tarAccAr = (n) => (n === 1 ? 'طرداً واحداً' : n === 2 ? 'طردين' : tarAr(n));
const lamAr = (n) => cnt(n, 'لا لمسة', 'لمسة واحدة', 'لمستان', 'لمسات', 'لمسة', 'لمسة', arF);
const kalAr = (n) => cnt(n, 'لا كلمة', 'كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة', 'كلمة', arF);
const marAr = (n) => cnt(n, 'ولا مرة', 'مرة واحدة', 'مرتان', 'مرات', 'مرة', 'مرة', arF);
const tasAr = (n) => cnt(n, 'لا تسليم', 'تسليم واحد', 'تسليمان', 'تسليمات', 'تسليماً', 'تسليم', arM);
const ansAr = (n) => cnt(n, 'لا شيء', 'عنصر واحد', 'عنصران', 'عناصر', 'عنصراً', 'عنصر', arM);
const surAr = (n) => cnt(n, 'لا صورة', 'صورة واحدة', 'صورتان', 'صور', 'صورة', 'صورة', arF);
const daqAr = (n) => cnt(n, 'لا دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', 'دقيقة', arF);
const mawAr = (n) => cnt(n, 'لا موقع', 'موقع واحد', 'موقعان', 'مواقع', 'موقعاً', 'موقع', arM);
const low = (l, w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1));
const list = (l, L) => L.map((w) => low(l, w)).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ');
export const mille = (l, n) => String(n).replace(/\B(?=(\d{3})+$)/g, l === 'fr' ? N : l === 'en' ? ',' : '');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
const sum = (L, f) => L.reduce((a, b) => a + f(b), 0);
// the item that would add the most, among those not ticked
const bestOf = (L, s, count) => { const now = count(s); const miss = L.filter((k) => !s[k]).map((k) => ({ k, gain: count({ ...s, [k]: true }) - now })); const top = Math.max(0, ...miss.map((m) => m.gain)); const best = miss.filter((m) => m.gain === top && top > 0); return { best: best.length ? best[0].k : null, tie: best.length > 1, gain: top }; };
const groupsOf = (KEY, L) => L.map(([k, w]) => ({ k, V: w.split(' ').map((x) => ({ autre: x === 'X', need: x === 'X' ? [] : x.split('').map((c) => KEY[c]) })) }));
const passe = (v, z) => !v.autre && v.need.every((k) => z[k]);

// ── 1. six proofs, twenty-four disagreements ──────────────────────────────
// a disagreement has an answer when every proof it needs was kept; "X" has none, because it did not happen at the door
export const PR = ['scan', 'nom', 'photo', 'code', 'signature', 'lieu']; export const PR_DEF = { signature: true };
const PK = { S: 'scan', N: 'nom', P: 'photo', C: 'code', G: 'signature', L: 'lieu' };
export const DESAC = groupsOf(PK, [['recu', 'N N N NL NP C'], ['porte', 'P PL L'], ['colis', 'S S SN'], ['manque', 'S SP SP'], ['abime', 'P P'], ['heure', 'L L'], ['moi', 'G NG CN'], ['autre', 'X X']]);
export const CAS = DESAC.flatMap((g) => g.V); export const HORS = CAS.filter((v) => v.autre).length;
export const preuves = (s) => { const n = (z) => CAS.filter((v) => passe(v, z)).length; const ok = n(s); return { on: PR.filter((k) => !!s[k]), ok, reste: CAS.length - ok, ...bestOf(PR, s, n) }; };
export const PN = {
  fr: { scan: 'Le colis scanné à la porte', nom: 'Le nom de la personne qui a reçu', photo: 'La photo du colis devant la porte', code: 'Le code donné par le client', signature: 'La signature au doigt', lieu: 'L’heure et le lieu notés par le téléphone' },
  en: { scan: 'The parcel scanned at the door', nom: 'The name of the person who received it', photo: 'The photo of the parcel at the door', code: 'The code given by the customer', signature: 'The finger signature', lieu: 'The time and place recorded by the phone' },
  ar: { scan: 'مسح الطرد عند الباب', nom: 'اسم الشخص الذي استلم', photo: 'صورة الطرد أمام الباب', code: 'الرمز الذي يعطيه الزبون', signature: 'التوقيع بالإصبع', lieu: 'الوقت والمكان كما يسجّلهما الهاتف' },
};
// the same proofs, short enough for an enamelled card
export const PS = {
  fr: { scan: 'Colis scanné', nom: 'Nom de qui reçoit', photo: 'Photo à la porte', code: 'Code du client', signature: 'Signature au doigt', lieu: 'Heure et lieu' },
  en: { scan: 'Parcel scanned', nom: 'Receiver’s name', photo: 'Photo at the door', code: 'Customer’s code', signature: 'Finger signature', lieu: 'Time and place' },
  ar: { scan: 'مسح الطرد', nom: 'اسم من استلم', photo: 'صورة عند الباب', code: 'رمز الزبون', signature: 'توقيع بالإصبع', lieu: 'الوقت والمكان' },
};
const prSay = (l) => (s) => { const q = preuves(s); const k = q.on.length; const T = PR.length; const J = list(l, q.on.map((x) => PN[l][x])); const M = q.best && low(l, PN[l][q.best]); const V = CAS.length; const seul = q.reste === HORS;
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'preuve gardée', 'preuves gardées')} sur ${T} : ${J}.` : 'Aucune preuve gardée.'} Sur ${V} désaccords, ont une réponse : ${q.ok} ; restent ouverts : ${q.reste}, ${seul ? 'ceux' : `dont ${HORS}`} qui ne se sont pas joués à la porte (contenu cassé avant le départ, deux commandes échangées au magasin). ${M ? `${q.tie ? 'Parmi les preuves qui en éclaireraient le plus maintenant' : 'La preuve qui en éclairerait le plus maintenant'} : ${M} (${q.gain} de plus).` : 'Aucune autre preuve de la liste n’y changerait rien.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'proof', 'proofs')} kept out of ${T}: ${J}.` : 'No proof kept.'} Out of ${V} disagreements, have an answer: ${q.ok}; stay open: ${q.reste}, ${seul ? 'the ones' : `including ${HORS}`} that did not happen at the door (contents broken before departure, two orders swapped at the shop). ${M ? `${q.tie ? 'Among the proofs that would answer the most now' : 'The proof that would answer the most now'}: ${M} (${q.gain} more).` : 'No other proof on the list would change that.'} ${EX.en}`;
  return `${k ? `${k === T ? 'حُفظت الإثباتات الستة كلها' : k === 1 ? 'حُفظ إثبات واحد من أصل ستة' : k === 2 ? 'حُفظ إثباتان من أصل ستة' : `حُفظت ${arM(k)} إثباتات من أصل ستة`}: ${J}.` : 'لم يُحفظ أي إثبات.'} من بين ${V} خلافاً، ما له جواب: ${desAr(q.ok)}؛ وما يبقى مفتوحاً: ${desAr(q.reste)}، ${seul ? 'ولم يقعا عند الباب' : 'منها خلافان لم يقعا عند الباب'} (محتوى مكسور قبل الانطلاق، وطلبان تبادلا المكان في المتجر). ${M ? `${q.tie ? 'من الإثباتات التي تجيب عن أكثر الخلافات الآن' : 'الإثبات الذي يجيب عن أكثر الخلافات الآن'}: ${M} (يضيف ${desAccAr(q.gain)}).` : 'ولا يغيّر ذلك أي إثبات آخر في القائمة.'} ${EX.ar}`; };

// ── 2. four ways to close the same delivery ───────────────────────────────
// a fixed list of actions: t a tap, p a photo (press, then keep), m<n> a field typed with n words (one tap to enter it, and the second hand)
export const ARRETS = 32;
export const FA = ['long', 'rempli', 'question', 'scan']; export const FA_DEF = 'long';
export const ACTIONS = { long: 't m1 m2 m4 m1 m1 m1 m2 m1 m3 t p t', rempli: 't t m2 t t m3 t p t', question: 't t t m1 t p t', scan: 't t p t' };
export const facons = (k) => { const A = ACTIONS[k].split(' '); const appuis = sum(A, (a) => (a === 'p' ? 2 : 1)); const mots = sum(A, (a) => (a[0] === 'm' ? +a.slice(1) : 0)); const main = A.filter((a) => a[0] === 'm').length; return { k, appuis, mots, main, tournee: appuis * ARRETS }; };
export const FN = {
  fr: { long: 'Un formulaire de neuf champs', rempli: 'Le même, déjà rempli par le bureau', question: 'Une question par écran', scan: 'Le scan d’abord' },
  en: { long: 'A form with nine fields', rempli: 'The same form, pre-filled by the office', question: 'One question per screen', scan: 'Scan first' },
  ar: { long: 'نموذج من تسع خانات', rempli: 'النموذج نفسه مملوءاً من المكتب', question: 'سؤال واحد في كل شاشة', scan: 'المسح أولاً' },
};
// what each way is good for, in two lines
export const FB = {
  fr: { long: ['Bon pour une mise en service ou un échange,', 'quand on a du temps et deux mains.'], rempli: ['Bon pour un retour ou un colis abîmé,', 'quand il faut écrire une remarque.'], question: ['Bon pour débuter, ou pour un cas rare :', 'une seule chose à lire à la fois.'], scan: ['Bon pour la livraison ordinaire,', 'avec un bouton « Problème » toujours visible.'] },
  en: { long: ['Good for a commissioning or an exchange,', 'with enough time and two free hands.'], rempli: ['Good for a return or a damaged parcel,', 'when a comment has to be written.'], question: ['Good for a new driver, or for a rare case:', 'one single thing to read at a time.'], scan: ['Good for the ordinary delivery,', 'with a “Problem” button always in view.'] },
  ar: { long: ['مناسب لتشغيل جهاز أو لاستبدال،', 'حين يتوفر الوقت واليدان معاً.'], rempli: ['مناسب لإرجاع أو لطرد متضرر،', 'حين يجب كتابة ملاحظة.'], question: ['مناسب للبداية أو لحالة نادرة:', 'شيء واحد يُقرأ في كل مرة.'], scan: ['مناسب للتسليم العادي،', 'مع زر «مشكلة» ظاهر دائماً.'] },
};
const faSay = (l) => (k) => { const q = facons(k); const B = FB[l][k].join(' ');
  if (l === 'fr') return `${FN.fr[k]}. Pour une livraison : ${q.appuis} appuis, ${q.mots} ${s2(l, q.mots, 'mot tapé', 'mots tapés')}, la deuxième main ${q.main ? `demandée ${q.main} fois` : 'jamais demandée (0 fois)'}. Pour ${ARRETS} arrêts : ${q.tournee} appuis. ${B} Exemple construit : un champ écrit compte pour un appui, et ses lettres ne sont pas comptées.`;
  if (l === 'en') return `${FN.en[k]}. For one delivery: ${q.appuis} taps, ${q.mots} ${s2(l, q.mots, 'word', 'words')} typed, the second hand ${q.main ? `needed ${q.main} ${s2(l, q.main, 'time', 'times')}` : 'never needed (0 times)'}. For ${ARRETS} stops: ${q.tournee} taps. ${B} Constructed example: a typed field counts as one tap, and its letters are not counted.`;
  return `${FN.ar[k]}. لتسليم واحد: ${lamAr(q.appuis)}، والمكتوب: ${kalAr(q.mots)}، والحاجة إلى اليد الثانية: ${marAr(q.main)}. ولجولة من ${ARRETS} توقّفاً: ${lamAr(q.tournee)}. ${B} مثال مركّب: الخانة المكتوبة تُحسب لمسة واحدة، ولا تُحسب حروفها.`; };

// ── 3. the same round, with the network lost at 11:00 ─────────────────────
// fourteen deliveries before 11:00, then eighteen, each with the minute at which its door is reached and its number of photos
export const RZ = { min: 0, max: 180, step: 15, def: 45 }; export const AVANT = 14;
export const APRES = [[6, 1], [17, 1], [31, 2], [44, 1], [52, 1], [71, 2], [80, 1], [96, 1], [104, 1], [118, 2], [133, 1], [149, 1], [163, 1], [172, 1], [186, 1], [199, 2], [214, 1], [228, 1]];
export const reseau = (m) => { const L = APRES.filter(([t]) => t <= m); const n = L.length; const photos = sum(L, (x) => x[1]); return { m, n, porte: ARRETS - n, memoire: n, porte2: ARRETS, photos, attente: n + photos }; };
export const heure = (l) => (l === 'fr' ? `11${N}h${N}00` : '11:00');
const reSay = (l) => (m) => { const q = reseau(m); const H = heure(l);
  if (l === 'fr') return `${m ? `${m} minutes sans réseau, à partir de ${H}.` : 'Aucune minute sans réseau.'} L’application qui a besoin du réseau : ${q.porte} livraisons notées à la porte, ${q.memoire} ${s2(l, q.memoire, 'gardée', 'gardées')} en mémoire pour plus tard. Celle qui écrit d’abord sur le téléphone : ${q.porte2} notées à la porte, ${q.attente} ${s2(l, q.attente, 'élément', 'éléments')} en attente sur le téléphone, dont ${q.photos} ${s2(l, q.photos, 'photo', 'photos')}. ${m ? `Pendant la coupure, le bureau voit ${AVANT} livraisons reçues, et l’heure du dernier contact.` : 'Le bureau reçoit chaque livraison à mesure.'} ${EX.fr}`;
  if (l === 'en') return `${m ? `${m} minutes without network, from ${H}.` : 'No minute without network.'} The app that needs the network: ${q.porte} deliveries recorded at the door, ${q.memoire} kept in memory for later. The app that writes on the phone first: ${q.porte2} recorded at the door, ${q.attente} ${s2(l, q.attente, 'item', 'items')} waiting on the phone, including ${q.photos} ${s2(l, q.photos, 'photo', 'photos')}. ${m ? `Meanwhile, the office sees ${AVANT} deliveries received, and the time of the last contact.` : 'The office receives each delivery as it happens.'} ${EX.en}`;
  return `${m ? `${daqAr(m)} دون شبكة، ابتداءً من الساعة ${H}.` : 'لا دقيقة دون شبكة.'} التطبيق الذي يحتاج إلى الشبكة: ما سُجّل عند الباب ${tasAr(q.porte)}، وما بقي في الذاكرة إلى وقت لاحق: ${tasAr(q.memoire)}. والتطبيق الذي يكتب أولاً على الهاتف: ما سُجّل عند الباب ${tasAr(q.porte2)}، وما ينتظر على الهاتف: ${ansAr(q.attente)}${q.photos ? `، منها ${surAr(q.photos)}` : ''}. ${m ? `وفي أثناء الانقطاع يرى المكتب ${AVANT} تسليماً مستلَماً، وساعة آخر اتصال.` : 'ويستلم المكتب كل تسليم في حينه.'} ${EX.ar}`; };

// ── 4. five rules for the position ────────────────────────────────────────
// a round of eight hours at 40 km/h; the longest drive between two stops is 12 minutes, the longest gap between two "delivered" is 24
export const PO = ['s5', 's30', 'm2', 'arret', 'livre']; export const PO_DEF = 'm2';
export const JOURNEE = { heures: 8, vitesse: 40, route: 12 * 60, livres: 24 * 60 };
export const QU = ['ou', 'quand', 'porte', 'chemin', 'duree'];
const PER = { s5: 5, s30: 30, m2: 120 }; const REP = { s5: 'ou quand porte chemin duree', s30: 'ou quand porte chemin duree', m2: 'ou quand duree', arret: 'porte duree', livre: 'porte' };
export const position = (k) => { const S = JOURNEE.heures * 3600; const n = PER[k] ? S / PER[k] : k === 'arret' ? 2 * ARRETS : ARRETS; const gap = PER[k] || (k === 'arret' ? JOURNEE.route : JOURNEE.livres); const metres = (JOURNEE.vitesse / 3.6) * gap; const rep = REP[k].split(' '); return { k, n, gap, metres, rep, oui: rep.length }; };
export const loin = (l, m) => { const u = (a, b) => `${a}${l === 'en' ? ' ' : l === 'fr' ? N : ' '}${b}`; if (m < 1000) return u(Math.round(m), l === 'ar' ? 'م' : 'm'); const v = Math.round(m / 100) / 10; return u(l === 'fr' ? String(v).replace('.', ',') : String(v), l === 'ar' ? 'كم' : 'km'); };
// ten minutes of that round, with one stop from second 260 to second 340: the instants at which a position is recorded
export const DIX = { duree: 600, de: 260, a: 340, livre: 330 };
export const points = (k) => (PER[k] ? span(0, DIX.duree, PER[k]) : k === 'arret' ? [DIX.de, DIX.a] : [DIX.livre]);
export const ON = {
  fr: { s5: 'Toutes les 5 secondes', s30: 'Toutes les 30 secondes', m2: 'Toutes les 2 minutes', arret: 'À l’arrivée et au départ de chaque arrêt', livre: 'Au bouton « Livré » seulement' },
  en: { s5: 'Every 5 seconds', s30: 'Every 30 seconds', m2: 'Every 2 minutes', arret: 'On arrival and departure at each stop', livre: 'Only at the “Delivered” button' },
  ar: { s5: 'كل 5 ثوانٍ', s30: 'كل 30 ثانية', m2: 'كل دقيقتين', arret: 'عند الوصول والمغادرة في كل توقّف', livre: 'عند زر «سُلّم» فقط' },
};
export const QN = {
  fr: { ou: 'Où est la camionnette maintenant ?', quand: 'À quelle heure sera-t-elle ici ?', porte: 'Était-elle devant cette porte ?', chemin: 'Par où est-elle passée ?', duree: 'Est-elle restée longtemps ?' },
  en: { ou: 'Where is the van now?', quand: 'What time will it be here?', porte: 'Was it at this door?', chemin: 'Which way did it go?', duree: 'Did it stay long?' },
  ar: { ou: 'أين الشاحنة الصغيرة الآن؟', quand: 'في أي ساعة ستصل إلى هنا؟', porte: 'هل كانت أمام هذا الباب؟', chemin: 'من أين مرّت؟', duree: 'هل بقيت طويلاً؟' },
};
export const OB = {
  fr: { s5: 'Pour un guidage sur la carte, en roulant.', s30: 'Pour un client qui suit l’approche.', m2: 'Pour annoncer une heure de passage.', arret: 'Pour prouver un passage et sa durée.', livre: 'Pour prouver un passage, rien d’autre.' },
  en: { s5: 'For guidance on the map, while driving.', s30: 'For a customer who follows the approach.', m2: 'For announcing a time of arrival.', arret: 'For proving a visit and its length.', livre: 'For proving a visit, nothing else.' },
  ar: { s5: 'للإرشاد على الخريطة أثناء السير.', s30: 'لزبون يتابع اقتراب الموصّل.', m2: 'لإعلام الزبون بساعة المرور.', arret: 'لإثبات المرور ومدّته.', livre: 'لإثبات المرور، ولا شيء غيره.' },
};
const quAr = (n) => cnt(n, 'لا سؤال', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', 'سؤال', arM);
const poSay = (l) => (k) => { const q = position(k); const D = loin(l, q.metres); const J = q.rep.map((x) => (l === 'fr' ? `« ${QN.fr[x]} »` : l === 'en' ? `“${QN.en[x]}”` : `«${QN.ar[x]}»`)).join(l === 'ar' ? ' و' : ', '); const A = OB[l][k];
  if (l === 'fr') return `${ON.fr[k]}. Pour une tournée de ${JOURNEE.heures} heures et ${ARRETS} arrêts : ${mille(l, q.n)} positions. À ${JOURNEE.vitesse} km/h, la camionnette peut parcourir jusqu’à ${D} entre deux positions. Questions qui ont une réponse : ${q.oui} sur ${QU.length}, ${J}. ${A} ${EX.fr}`;
  if (l === 'en') return `${ON.en[k]}. For a round of ${JOURNEE.heures} hours and ${ARRETS} stops: ${mille(l, q.n)} positions. At ${JOURNEE.vitesse} km/h, the van can cover up to ${D} between two positions. Questions that have an answer: ${q.oui} out of ${QU.length}, ${J}. ${A} ${EX.en}`;
  return `${ON.ar[k]}. لجولة من ثماني ساعات و${ARRETS} توقّفاً: ${mawAr(q.n)}. وبسرعة ${JOURNEE.vitesse} كم/س، يمكن أن تقطع الشاحنة الصغيرة حتى ${D} بين موقعين. الأسئلة التي لها جواب: ${quAr(q.oui)} من أصل خمسة، ${J}. ${A} ${EX.ar}`; };

// ── 5. fourteen parcels that come back ────────────────────────────────────
export const NL = ['motif', 'moment', 'adresse', 'photo', 'depot']; export const NL_DEF = { motif: true };
const NK = { R: 'motif', H: 'moment', A: 'adresse', P: 'photo', T: 'depot' };
export const ECHECS = groupsOf(NK, [['absent', 'RH RH'], ['ferme', 'RH P'], ['adresse', 'RA RA A'], ['moment', 'H'], ['route', 'R R'], ['depot', 'T RT'], ['humain', 'X X']]);
export const COLIS = ECHECS.flatMap((g) => g.V).map((v, i) => ({ ...v, id: i + 1 })); export const HUMAIN = COLIS.filter((v) => v.autre).length;
export const nonLivre = (s) => { const n = (z) => COLIS.filter((v) => passe(v, z)).length; const ok = n(s); return { on: NL.filter((k) => !!s[k]), rows: COLIS.map((v) => passe(v, s)), ok, appel: COLIS.length - ok, ...bestOf(NL, s, n) }; };
export const NN = {
  fr: { motif: 'Le motif, en un appui', moment: 'Le moment qui convient au client', adresse: 'L’adresse ou le repère corrigé', photo: 'La photo de la porte fermée', depot: 'Le colis scanné à son retour au dépôt' },
  en: { motif: 'The reason, in one tap', moment: 'The time that suits the customer', adresse: 'The address or landmark, corrected', photo: 'The photo of the closed door', depot: 'The parcel scanned on its return to the depot' },
  ar: { motif: 'السبب بلمسة واحدة', moment: 'الوقت الذي يناسب الزبون', adresse: 'تصحيح العنوان أو العلامة الدالة', photo: 'صورة الباب المغلق', depot: 'مسح الطرد عند عودته إلى المستودع' },
};
export const NS = {
  fr: { motif: 'Motif en un appui', moment: 'Moment préféré', adresse: 'Adresse corrigée', photo: 'Photo de la porte', depot: 'Scan au dépôt' },
  en: { motif: 'Reason in one tap', moment: 'Preferred time', adresse: 'Address corrected', photo: 'Photo of the door', depot: 'Scan at the depot' },
  ar: { motif: 'السبب بلمسة', moment: 'الوقت المناسب', adresse: 'تصحيح العنوان', photo: 'صورة الباب', depot: 'مسح في المستودع' },
};
const nlSay = (l) => (s) => { const q = nonLivre(s); const k = q.on.length; const T = NL.length; const J = list(l, q.on.map((x) => NN[l][x])); const M = q.best && low(l, NN[l][q.best]); const V = COLIS.length; const seul = q.appel === HUMAIN;
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'chose demandée', 'choses demandées')} sur ${T} : ${J}.` : 'Rien n’est demandé.'} Sur ${V} colis pas livrés, prêts à repartir demain : ${q.ok} ; en attente d’un appel : ${q.appel}, ${seul ? 'ceux' : `dont ${HUMAIN}`} qu’une personne doit trancher (un refus, une adresse dans une autre ville). ${M ? `${q.tie ? 'Parmi les demandes qui en feraient repartir le plus' : 'La demande qui en ferait repartir le plus'} : ${M} (${q.gain} de plus).` : 'Aucune autre demande de la liste n’y changerait rien.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'thing', 'things')} asked for out of ${T}: ${J}.` : 'Nothing is asked for.'} Out of ${V} parcels not delivered, ready to go out tomorrow: ${q.ok}; waiting for a call: ${q.appel}, ${seul ? 'the ones' : `including ${HUMAIN}`} that a person must decide on (a refusal, an address in another town). ${M ? `${q.tie ? 'Among the questions that would send out the most' : 'The question that would send out the most'}: ${M} (${q.gain} more).` : 'No other question on the list would change that.'} ${EX.en}`;
  return `${k ? `${k === T ? 'طُلبت الأشياء الخمسة كلها' : k === 1 ? 'طُلب شيء واحد من أصل خمسة' : k === 2 ? 'طُلب شيئان من أصل خمسة' : `طُلبت ${arM(k)} أشياء من أصل خمسة`}: ${J}.` : 'لم يُطلب أي شيء.'} من بين ${V} طرداً لم تُسلَّم، ما هو جاهز للخروج غداً: ${tarAr(q.ok)}؛ وما ينتظر مكالمة: ${tarAr(q.appel)}، ${seul ? 'ويجب أن يبتّ فيهما شخص' : 'منها طردان يجب أن يبتّ فيهما شخص'} (رفض، وعنوان في مدينة أخرى). ${M ? `${q.tie ? 'من الأسئلة التي تُخرج أكثر الطرود' : 'السؤال الذي يُخرج أكثر الطرود'}: ${M} (يضيف ${tarAccAr(q.gain)}).` : 'ولا يغيّر ذلك أي سؤال آخر في القائمة.'} ${EX.ar}`; };

// ── lists for the captions ────────────────────────────────────────────────
const set = (L) => Object.fromEntries(L.map((k) => [k, true]));
const co = (l) => (l === 'fr' ? ' : ' : ': ');
export const listPreuves = (l) => [[], ['signature'], ['signature', 'nom'], ['scan', 'nom', 'photo'], ['scan', 'nom', 'photo', 'lieu'], PR].map((L) => { const q = preuves(set(L)); return `${L.length ? L.map((k) => PS[l][k]).join(' + ') : { fr: 'Aucune', en: 'None', ar: 'لا شيء' }[l]}${co(l)}${q.ok}/${q.reste}`; }).join(' · ');
export const listFacons = (l) => FA.map((k) => { const q = facons(k); return `${FN[l][k]}${co(l)}${q.appuis}/${q.mots}/${q.main}/${q.tournee}`; }).join(' · ');
export const listReseau = (l) => [0, 45, 90, 180].map((m) => { const q = reseau(m); return `${m}${co(l)}${q.porte}/${q.memoire}/${q.attente}`; }).join(' · ');
export const listPositions = (l) => PO.map((k) => { const q = position(k); return `${ON[l][k]}${co(l)}${mille(l, q.n)} · ${loin(l, q.metres)} · ${q.oui}/${QU.length}`; }).join(' ; ').replace(/ ; /g, l === 'ar' ? '؛ ' : l === 'en' ? '; ' : ' ; ');
export const listNonLivre = (l) => [[], ['motif'], ['motif', 'moment'], ['motif', 'moment', 'adresse'], ['motif', 'moment', 'adresse', 'depot'], NL].map((L) => { const q = nonLivre(set(L)); return `${L.length}${co(l)}${q.ok}/${q.appel}`; }).join(' · ');

const D = {
  fr: {
    cover: { eyebrow: 'Livrer soi-même · Algérie · 2027', title: ['Application', 'pour livreur'], titleSize: 96, subtitle: ['Une main libre, une minute.', 'La preuve, elle, reste.'] },
    preuves: { l: 'fr', title: 'Quelles preuves gardez-vous ?', header: 'Six preuves, vingt-quatre désaccords d’une saison', alt: 'Des jouets en tôle sur une étagère en bois : une camionnette à clé, un grand colis à ficelle imprimée, un livreur casqué sans visage devant une maison. Six emplacements sont percés dans le côté du colis. Chaque preuve gardée est une plaque émaillée qui s’y enclenche. Dessous, les six preuves avec leur état, puis les vingt-quatre désaccords rangés par question : un petit colis avec un drapeau levé a une réponse, un colis vide en contour reste ouvert.', on: 'on garde', off: 'on ne garde pas', who: 'Les vingt-quatre désaccords', groupes: { recu: 'Rien reçu', porte: 'À une autre porte', colis: 'Pas le bon colis', manque: 'Un colis manque', abime: 'Carton abîmé', heure: 'Personne n’est passé', moi: 'Ce n’était pas moi', autre: 'Pas à la porte' }, key: ['a une réponse', 'reste ouvert'], box: ['Ont une réponse', 'Restent ouverts'], best: 'La preuve à ajouter maintenant', tie: 'Parmi les plus utiles à ajouter', none: 'Tout ce qui se voit à la porte est noté', foot: 'Exemple construit, pas une mesure.' },
    gestes: { l: 'fr', title: 'La même livraison, quatre écrans', header: 'Ce que chaque écran demande à une main occupée', alt: 'À gauche, un téléphone en tôle montre l’écran choisi : neuf champs vides, neuf champs dont six déjà remplis, une question avec cinq gros boutons, ou un viseur sur un code-barres. À droite, un livreur casqué sans visage porte un colis devant une porte. Dessous, une rangée de boutons émaillés pour les appuis, de petites plaques pour les mots tapés et de mains pour les moments où la deuxième main est nécessaire, puis le total pour trente-deux arrêts.', rack: ['Appuis', 'Mots tapés', 'Deuxième main'], tour: 'Appuis pour 32 arrêts', aucun: 'aucun', aucune: 'jamais', foot: 'Exemple construit. Les lettres tapées ne sont pas comptées.' },
    tunnel: { l: 'fr', title: 'Le tunnel sans réseau', header: 'La même tournée de 32 livraisons, deux applications', alt: 'Une camionnette en tôle roule vers un tunnel en tôle, d’autant plus long que la coupure dure. Dessous, deux rangées de trente-deux drapeaux, une par application. Un drapeau levé est une livraison notée à la porte, un drapeau couché est une livraison gardée en mémoire pour plus tard. En bas, un tapis roulant porte les éléments qui attendent sur le téléphone de la deuxième application : des fiches et des photos.', min: 'minutes sans réseau', app: ['Elle a besoin du réseau', 'Elle écrit d’abord sur le téléphone'], porte: 'à la porte', tete: 'de mémoire', file: 'En attente sur le téléphone', fiche: (n) => `${n} ${s2('fr', n, 'fiche', 'fiches')}`, photo: (n) => `${n} ${s2('fr', n, 'photo', 'photos')}`, vide: 'Rien n’attend', bureau: ['Le bureau voit 14 livraisons reçues,', 'et le dernier contact à 11 h 00.'], direct: ['Le bureau reçoit chaque livraison', 'à mesure.'], foot: 'Exemple construit.' },
    positions: { l: 'fr', title: 'Noter la position : à quel rythme ?', header: 'Dix minutes de la tournée, avec un arrêt de 80 secondes', alt: 'Une camionnette en tôle suit une route de jouet, avec des maisons en tôle et un arrêt devant une porte. Chaque point émaillé sur la route est une position notée. Les points notés pendant l’arrêt sont empilés devant la porte. Dessous, le nombre de positions pour la tournée, la plus grande distance entre deux positions, et cinq questions du bureau : un drapeau levé quand la règle permet d’y répondre, un emplacement vide sinon.', box: ['Positions par tournée', 'Entre deux positions'], jusqua: 'jusqu’à', q: 'Le bureau peut-il répondre ?', yes: 'oui', no: 'non', foot: 'Exemple construit, à 40 km/h.' },
    retour: { l: 'fr', title: 'Pas livré : que demande l’application ?', header: 'Quatorze colis rentrés cette semaine', alt: 'Deux étagères en bois. Sur celle du haut, à côté d’une camionnette en tôle à clé, les colis prêts à repartir demain, chacun avec son numéro et un drapeau levé. Sur celle du bas, à côté d’un téléphone en tôle, les colis qui attendent un appel. Dessous, les cinq choses que l’application peut demander, avec leur état, puis la liste des quatorze colis avec le motif de leur retour.', up: 'Repartent demain', down: 'Attendent un appel', on: 'demandé', off: 'pas demandé', who: 'Ce qui s’est passé', groupes: { absent: 'Personne à la maison', ferme: 'Magasin fermé', adresse: 'Adresse introuvable', moment: 'Autre jour demandé', route: 'Route coupée, retard', depot: 'Égaré au dépôt', humain: 'Refus, autre ville' }, box: ['Repartent demain', 'Attendent un appel'], best: 'La demande à ajouter maintenant', tie: 'Parmi les plus utiles à ajouter', none: 'Il reste deux décisions à prendre', foot: 'Exemple construit, pas une mesure.' },
  },
  en: {
    cover: { eyebrow: 'Own deliveries · Algeria · 2027', title: ['Delivery', 'driver app'], titleSize: 104, subtitle: ['One free hand, one minute.', 'The proof stays.'] },
    preuves: { l: 'en', title: 'Which proofs do you keep?', header: 'Six proofs, twenty-four disagreements in one season', alt: 'Tin toys on a wooden shelf: a wind-up van, a large parcel with a printed string, a driver with a helmet and no face in front of a house. Six slots are cut into the side of the parcel. Each proof that is kept is an enamelled plate that clicks into place. Below, the six proofs with their state, then the twenty-four disagreements sorted by question: a small parcel with a raised flag has an answer, an empty outlined parcel stays open.', on: 'kept', off: 'not kept', who: 'The twenty-four disagreements', groupes: { recu: 'Never arrived', porte: 'At another door', colis: 'Not the right parcel', manque: 'A parcel is missing', abime: 'Damaged box', heure: 'Nobody came', moi: 'It was not me', autre: 'Not at the door' }, key: ['has an answer', 'stays open'], box: ['Have an answer', 'Stay open'], best: 'The proof to add now', tie: 'Among the most useful to add', none: 'All that the door can show is recorded', foot: 'Constructed example, not a measurement.' },
    gestes: { l: 'en', title: 'The same delivery, four screens', header: 'What each screen asks of a hand that is busy', alt: 'On the left, a tin phone shows the chosen screen: nine empty fields, nine fields with six already filled in, one question with five large buttons, or a viewfinder on a barcode. On the right, a driver with a helmet and no face carries a parcel to a door. Below, a row of enamelled buttons for the taps, of small plates for the words typed and of hands for the moments when the second hand is needed, then the total for thirty-two stops.', rack: ['Taps', 'Words typed', 'Second hand'], tour: 'Taps for 32 stops', aucun: 'none', aucune: 'never', foot: 'Constructed example. Typed letters are not counted.' },
    tunnel: { l: 'en', title: 'The tunnel without network', header: 'The same round of 32 deliveries, two apps', alt: 'A tin van drives towards a tin tunnel, which gets longer as the outage lasts. Below, two rows of thirty-two flags, one for each app. A raised flag is a delivery recorded at the door, a flag lying down is a delivery kept in memory for later. At the bottom, a conveyor belt carries the items waiting on the phone of the second app: delivery records and photos.', min: 'minutes without network', app: ['It needs the network', 'It writes on the phone first'], porte: 'at the door', tete: 'from memory', file: 'Waiting on the phone', fiche: (n) => `${n} ${s2('en', n, 'record', 'records')}`, photo: (n) => `${n} ${s2('en', n, 'photo', 'photos')}`, vide: 'All sent', bureau: ['The office sees 14 deliveries received,', 'and the last contact at 11:00.'], direct: ['The office receives each delivery', 'as it happens.'], foot: 'Constructed example.' },
    positions: { l: 'en', title: 'Recording the position: how often?', header: 'Ten minutes of the round, with one stop of 80 seconds', alt: 'A tin van follows a toy road, with tin houses and one stop at a door. Each enamelled dot on the road is a recorded position. The dots recorded during the stop are stacked in front of the door. Below, the number of positions for the round, the greatest distance between two positions, and five questions from the office: a raised flag when the rule makes an answer possible, an empty socket when it does not.', box: ['Positions per round', 'Between two positions'], jusqua: 'up to', q: 'Can the office answer?', yes: 'yes', no: 'no', foot: 'Constructed example, at 40 km/h.' },
    retour: { l: 'en', title: 'Not delivered: what does the app ask?', header: 'Fourteen parcels brought back this week', alt: 'Two wooden shelves. On the upper one, next to a wind-up tin van, the parcels ready to go out tomorrow, each with its number and a raised flag. On the lower one, next to a tin telephone, the parcels waiting for a call. Below, the five things that the app can ask for, with their state, then the list of the fourteen parcels with the reason why they came back.', up: 'Go out tomorrow', down: 'Wait for a call', on: 'asked', off: 'not asked', who: 'What happened', groupes: { absent: 'Nobody at home', ferme: 'Shop closed', adresse: 'Address not found', moment: 'Another day requested', route: 'Road closed, too late', depot: 'Mislaid at the depot', humain: 'Refused, other town' }, box: ['Go out tomorrow', 'Wait for a call'], best: 'The question to add now', tie: 'Among the most useful to add', none: 'Two decisions remain to be made', foot: 'Constructed example, not a measurement.' },
  },
  ar: {
    cover: { eyebrow: 'من يوصّل بنفسه · الجزائر · 2027', title: ['تطبيق توصيل', 'للموصّلين'], titleSize: 104, subtitle: ['يد واحدة حرة، ودقيقة واحدة.', 'أما الإثبات فيبقى.'] },
    preuves: { l: 'ar', title: 'أي الإثباتات تحفظ؟', header: 'ستة إثباتات، وأربعة وعشرون خلافاً في موسم', alt: 'ألعاب من الصفيح على رف خشبي: شاحنة صغيرة بمفتاح، وطرد كبير بخيط مطبوع، وموصّل بخوذة وبلا وجه أمام بيت. في جانب الطرد ستة مواضع فارغة. كل إثبات محفوظ لوحة مطلية تثبت في موضعها. وتحته الإثباتات الستة مع حالتها، ثم الخلافات الأربعة والعشرون مرتّبة بحسب السؤال: الطرد الصغير ذو الراية المرفوعة له جواب، والطرد الفارغ المرسوم بخط متقطع يبقى مفتوحاً.', on: 'محفوظ', off: 'غير محفوظ', who: 'الخلافات الأربعة والعشرون', groupes: { recu: 'لم يصل شيء', porte: 'عند باب آخر', colis: 'ليس الطرد المطلوب', manque: 'طرد ناقص', abime: 'علبة متضررة', heure: 'لم يمرّ أحد', moi: 'لم أستلم أنا', autre: 'ليس عند الباب' }, key: ['له جواب', 'يبقى مفتوحاً'], box: ['لها جواب', 'تبقى مفتوحة'], best: 'الإثبات الذي يُضاف الآن', tie: 'من أنفع الإثباتات الآن', none: 'سُجّل كل ما يُرى عند الباب', foot: 'مثال مركّب، لا قياس.' },
    gestes: { l: 'ar', title: 'التسليم نفسه بأربع شاشات', header: 'ما تطلبه كل شاشة من يد مشغولة', alt: 'في جهة، هاتف من الصفيح يعرض الشاشة المختارة: تسع خانات فارغة، أو تسع خانات منها ست مملوءة، أو سؤال واحد مع خمسة أزرار كبيرة، أو إطار تصوير على رمز شريطي. وفي الجهة الأخرى موصّل بخوذة وبلا وجه يحمل طرداً أمام باب. وتحته صف من الأزرار المطلية للّمسات، ولوحات صغيرة للكلمات المكتوبة، وأيدٍ للمرات التي تلزم فيها اليد الثانية، ثم المجموع لاثنين وثلاثين توقّفاً.', rack: ['لمسات', 'كلمات مكتوبة', 'اليد الثانية'], tour: 'اللمسات في 32 توقّفاً', aucun: 'لا شيء', aucune: 'أبداً', foot: 'مثال مركّب. لا تُحسب الحروف المكتوبة.' },
    tunnel: { l: 'ar', title: 'نفق بلا شبكة', header: 'الجولة نفسها من 32 تسليماً، بتطبيقين', alt: 'شاحنة صغيرة من الصفيح تسير نحو نفق من الصفيح يطول كلما طال الانقطاع. وتحته صفّان من اثنتين وثلاثين راية، صف لكل تطبيق. الراية المرفوعة تسليم سُجّل عند الباب، والراية الملقاة تسليم بقي في الذاكرة إلى وقت لاحق. وفي الأسفل سير ناقل يحمل ما ينتظر على هاتف التطبيق الثاني: بطاقات وصور.', min: 'دقيقة دون شبكة', app: ['يحتاج إلى الشبكة', 'يكتب أولاً على الهاتف'], porte: 'عند الباب', tete: 'من الذاكرة', file: 'ما ينتظر على الهاتف', fiche: (n) => cnt(n, 'لا بطاقة', 'بطاقة واحدة', 'بطاقتان', 'بطاقات', 'بطاقة', 'بطاقة', arF), photo: surAr, vide: 'لا شيء ينتظر', bureau: ['يرى المكتب 14 تسليماً مستلَماً،', 'وآخر اتصال على الساعة 11:00.'], direct: ['يستلم المكتب كل تسليم', 'في حينه.'], foot: 'مثال مركّب.' },
    positions: { l: 'ar', title: 'تسجيل الموقع: كم مرة؟', header: 'عشر دقائق من الجولة، مع توقّف مدته 80 ثانية', alt: 'شاحنة صغيرة من الصفيح تسير على طريق ألعاب بين بيوت من الصفيح، مع توقّف أمام باب. كل نقطة مطلية على الطريق موقع مسجّل. والنقاط المسجّلة أثناء التوقّف مكدّسة أمام الباب. وتحته عدد المواقع في الجولة، وأكبر مسافة بين موقعين، وخمسة أسئلة من المكتب: راية مرفوعة حين تسمح القاعدة بالجواب، وموضع فارغ حين لا تسمح.', box: ['المواقع في الجولة', 'بين موقعين'], jusqua: 'حتى', q: 'هل يستطيع المكتب أن يجيب؟', yes: 'نعم', no: 'لا', foot: 'مثال مركّب، بسرعة 40 كم/س.' },
    retour: { l: 'ar', title: 'لم يُسلَّم: ماذا يسأل التطبيق؟', header: 'أربعة عشر طرداً عادت هذا الأسبوع', alt: 'رفّان من الخشب. على الأعلى، بجانب شاحنة صغيرة من الصفيح بمفتاح، الطرود الجاهزة للخروج غداً، ولكل واحد رقمه وراية مرفوعة. وعلى الأسفل، بجانب هاتف من الصفيح، الطرود التي تنتظر مكالمة. وتحتهما الأشياء الخمسة التي يمكن أن يطلبها التطبيق مع حالتها، ثم قائمة الطرود الأربعة عشر مع سبب عودتها.', up: 'تخرج غداً', down: 'تنتظر مكالمة', on: 'يُطلب', off: 'لا يُطلب', who: 'ما الذي حدث', groupes: { absent: 'لا أحد في البيت', ferme: 'المتجر مغلق', adresse: 'عنوان لم يوجد', moment: 'طُلب يوم آخر', route: 'طريق مقطوع، تأخّر', depot: 'ضاع في المستودع', humain: 'رفض، مدينة أخرى' }, box: ['تخرج غداً', 'تنتظر مكالمة'], best: 'السؤال الذي يُضاف الآن', tie: 'من أنفع الأسئلة الآن', none: 'يبقى قراران يجب اتخاذهما', foot: 'مثال مركّب، لا قياس.' },
  },
};
export const DRAWN = { ...D, fr: typo(D.fr) };

const C = {
  fr: {
    preuves: { label: 'Preuves gardées', options: PN.fr, say: prSay('fr') },
    gestes: { label: 'L’écran à la porte', options: FN.fr, say: faSay('fr') },
    tunnel: { label: 'Minutes sans réseau', format: (v) => `${v} min`, say: reSay('fr') },
    positions: { label: 'La position est notée', options: ON.fr, say: poSay('fr') },
    retour: { label: 'L’application demande', options: NN.fr, say: nlSay('fr') },
  },
  en: {
    preuves: { label: 'Proofs kept', options: PN.en, say: prSay('en') },
    gestes: { label: 'The screen at the door', options: FN.en, say: faSay('en') },
    tunnel: { label: 'Minutes without network', format: (v) => `${v} min`, say: reSay('en') },
    positions: { label: 'The position is recorded', options: ON.en, say: poSay('en') },
    retour: { label: 'The app asks for', options: NN.en, say: nlSay('en') },
  },
  ar: {
    preuves: { label: 'الإثباتات المحفوظة', options: PN.ar, say: prSay('ar') },
    gestes: { label: 'الشاشة عند الباب', options: FN.ar, say: faSay('ar') },
    tunnel: { label: 'الدقائق دون شبكة', format: (v) => `${v} د`, say: reSay('ar') },
    positions: { label: 'متى يُسجَّل الموقع', options: ON.ar, say: poSay('ar') },
    retour: { label: 'يطلب التطبيق', options: NN.ar, say: nlSay('ar') },
  },
};
export const CONTROLS = { ...C, fr: typo(C.fr) };
