// Data, arithmetic and words of the figures of horloge-a-eau.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. The person, the week of 28 doses, the eight nights, the 24 late answers and the five boxes are constructed examples: they
// show a mechanism, they measure nobody and no application. In figure 2 the division of 64 is real arithmetic from Apple's published number; two
// medicines at the same hour are a constructed example. No real medicine, no dose and no medical advice appear anywhere: medicines are A, B, C, D.
// The figures, the sentences under them, the captions and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const sum = (L) => L.reduce((a, b) => a + b, 0);
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the right form of the noun (after a hundred, the last two digits decide)
const cnt = (n, none, one, two, few, many, w, hundred = many) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? few : n % 100 < 3 ? hundred : many}`);
export const juraAr = (n) => cnt(n, 'لا شيء', 'جرعة واحدة', 'جرعتان', 'جرعات', 'جرعة', arF);
export const yawmAr = (n) => cnt(n, 'لا شيء', 'يوم واحد', 'يومان', 'أيام', 'يوماً', arM);
export const tadhkirAr = (n) => cnt(n, 'لا شيء', 'تذكير واحد', 'تذكيران', 'تذكيرات', 'تذكيراً', arM);
export const laylaAr = (n) => cnt(n, 'لا شيء', 'ليلة واحدة', 'ليلتان', 'ليالٍ', 'ليلة', arF);
export const daqiqaAr = (n) => cnt(n, 'لا شيء', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', arF);
export const risalaAr = (n) => cnt(n, 'لا شيء', 'رسالة واحدة', 'رسالتان', 'رسائل', 'رسالة', arF);
export const jawabAr = (n) => cnt(n, 'لا شيء', 'تأكيد واحد', 'تأكيدان', 'تأكيدات', 'تأكيداً', arM);
export const makanAr = (n) => cnt(n, 'لا شيء', 'مكان واحد', 'مكانان', 'أماكن', 'مكاناً', arM);
const co = (l) => (l === 'fr' ? ' :' : ':');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
export const MED = ['A', 'B', 'C', 'D'];
const LET = { fr: MED, en: MED, ar: ['أ', 'ب', 'ج', 'د'] };
export const medName = (l, i) => `${{ fr: 'Médicament', en: 'Medicine', ar: 'الدواء' }[l]} ${LET[l][i]}`;

// ── 1. a week of 28 doses, four ways to confirm ───────────────────────────
// four medicines, once a day each: A and B at 8, C at 13, D at 20. What really happened, day 0 = Monday:
//   ok: taken and answered; silence: taken, no answer; reflexe: closed by a gesture, not taken; dit: not taken, the person would say so if asked;
//   autre: confirmed with another box in the hand, the planned tablet stayed; parti: answered "taken" too early, the tablet stayed; deux: taken, confirmed twice
export const HEURES = [8, 8, 13, 20];
const RARE = { '1C': 'silence', '3D': 'silence', '5A': 'silence', '2B': 'reflexe', '5D': 'dit', '4C': 'autre', '6C': 'parti', '0A': 'deux', '3B': 'deux' };
export const SEMAINE = MED.flatMap((m, i) => span(0, 6).map((j) => ({ m: i, j, vrai: RARE[`${j}${m}`] || 'ok' })));
export const RESTE = ['reflexe', 'dit', 'autre', 'parti']; // the tablet is still there on Sunday evening
export const VOIES = ['envoi', 'geste', 'reponse', 'boite']; export const VOIES_DEF = 'envoi';
// what the application shows for one dose: prise / inconnu / non, and what becomes of a second confirmation
export const affiche = (k, d) => { const v = d.vrai; const i = VOIES.indexOf(k);
  let etat = 'prise';
  if (v === 'silence' && i >= 1) etat = 'inconnu';
  if (v === 'reflexe' && i >= 2) etat = 'inconnu';
  if (v === 'dit' && i >= 1) etat = i === 1 ? 'inconnu' : 'non';
  if (v === 'autre' && i >= 3) etat = 'inconnu';
  return { etat, reste: RESTE.includes(v), faux: etat === 'prise' && RESTE.includes(v), second: v === 'deux' && i >= 1 ? (i === 3 ? 'arrete' : 'compte') : '' }; };
export const voie = (k) => { const R = SEMAINE.map((d) => affiche(k, d)); const n = (f) => R.filter(f).length; return { k, prises: n((r) => r.etat === 'prise'), faux: n((r) => r.faux), inconnu: n((r) => r.etat === 'inconnu'), non: n((r) => r.etat === 'non'), arrete: n((r) => r.second === 'arrete') }; };
export const RESTANTS = SEMAINE.filter((d) => RESTE.includes(d.vrai)).length;
export const VN = { fr: { envoi: 'Le rappel est parti', geste: 'Le rappel est fermé', reponse: 'Une réponse claire', boite: 'Une réponse et la boîte lue' }, en: { envoi: 'The reminder was sent', geste: 'The reminder was closed', reponse: 'A clear answer', boite: 'An answer and the box read' }, ar: { envoi: 'أُرسل التذكير', geste: 'أُغلق التذكير', reponse: 'جواب واضح', boite: 'جواب وقراءة العلبة' } };
const reSay = (l) => (k) => { const q = voie(k); const z = (n, no) => n || no; const last = k === 'boite';
  if (l === 'fr') return `${VN.fr[k]} : sur ${SEMAINE.length} doses, ${z(q.faux, 'aucune')} ${s2(l, q.faux, 'affichée « prise »', 'affichées « prises »')} à tort, ${z(q.inconnu, 'aucune')} « on ne sait pas », ${z(q.non, 'aucune')} ${s2(l, q.non, 'affichée « pas prise »', 'affichées « pas prises »')}, ${z(q.arrete, 'aucune')} ${s2(l, q.arrete, 'deuxième confirmation arrêtée', 'deuxièmes confirmations arrêtées')}.${last ? ' Même ainsi, rien ne prouve que le comprimé a été avalé.' : ''} ${EX.fr}`;
  if (l === 'en') return `${VN.en[k]}: out of ${SEMAINE.length} doses, ${z(q.faux, 'none')} wrongly shown as taken, ${z(q.inconnu, 'none')} shown as “we do not know”, ${z(q.non, 'none')} shown as not taken, ${z(q.arrete, 'no')} second ${s2(l, q.arrete, 'confirmation', 'confirmations')} stopped.${last ? ' Even so, nothing proves that the tablet was swallowed.' : ''} ${EX.en}`;
  return `${VN.ar[k]}، من أصل ${SEMAINE.length} جرعة. ظهرت خطأً «أُخذت»: ${juraAr(q.faux)}. «لا نعرف»: ${juraAr(q.inconnu)}. ظهرت «لم تؤخذ»: ${juraAr(q.non)}. تأكيد ثانٍ أُوقف: ${jawabAr(q.arrete)}.${last ? ' ومع ذلك لا شيء يثبت أن القرص قد ابتُلع.' : ''} ${EX.ar}`; };

// ── 2. the 64 places of an iPhone ─────────────────────────────────────────
export const PLACES = 64; export const PH = { min: 2, max: 16, step: 2, def: 4 }; export const PARHEURE = 2;
export const places = (v) => { const g = v / PARHEURE; return { v, jours: Math.floor(PLACES / v), reste: PLACES % v, g, joursG: Math.floor(PLACES / g), resteG: PLACES % g }; };
const plSay = (l) => (v) => { const q = places(v);
  if (l === 'fr') return `${v} rappels par jour : 64 divisé par ${v} donne ${q.jours} jours entiers programmés d’avance${q.reste ? `, et ${q.reste} places de reste` : ''}. Avec deux médicaments par heure réunis dans un seul rappel : ${q.g} ${s2(l, q.g, 'rappel', 'rappels')} par jour, donc ${q.joursG} jours. Calcul réel sur le nombre publié par Apple ; les deux médicaments par heure sont un exemple construit.`;
  if (l === 'en') return `${v} reminders a day: 64 divided by ${v} gives ${q.jours} whole days programmed in advance${q.reste ? `, with ${q.reste} places left over` : ''}. With two medicines at the same hour in one reminder: ${q.g} ${s2(l, q.g, 'reminder', 'reminders')} a day, so ${q.joursG} days. Real arithmetic on the number published by Apple; two medicines per hour are a constructed example.`;
  return `في اليوم ${tadhkirAr(v)}. الأيام الكاملة المبرمجة مسبقاً: ${yawmAr(q.jours)}${q.reste ? `، والباقي: ${makanAr(q.reste)}` : ''}. وإذا جُمع دواءان في الساعة نفسها في تذكير واحد صار في اليوم ${tadhkirAr(q.g)}، والأيام: ${yawmAr(q.joursG)}. حساب حقيقي على العدد 64 الذي نشرته Apple، أما الدواءان في كل ساعة فمثال مركّب.`; };

// ── 3. eight nights, four constructions ───────────────────────────────────
export const NUITS = ['veille', 'reseau', 'redemarre', 'batterie', 'exacte', 'notif', 'transfert', 'son'];
export const CONS = ['serveur', 'ordinaire', 'veille', 'complete']; export const CONS_DEF = 'ordinaire';
// h: on time, r: late, j: never, d: never, but said on the screen
const NU = { serveur: 'rrhjhjjj', ordinaire: 'rhjjjjjj', veille: 'hhjjjjjj', complete: 'hhhjdddd' };
export const nuit = (k, n) => NU[k][NUITS.indexOf(n)];
export const nuits = (k) => Object.fromEntries(['h', 'r', 'j', 'd'].map((x) => [x, [...NU[k]].filter((y) => y === x).length]));
export const CN = { fr: { serveur: 'Message d’un serveur', ordinaire: 'Alarme ordinaire', veille: 'Alarme prévue pour la veille', complete: 'La même, vérifiée et remise' }, en: { serveur: 'Message from a server', ordinaire: 'Ordinary alarm', veille: 'Alarm planned for sleep mode', complete: 'The same, checked and put back' }, ar: { serveur: 'رسالة من خادم', ordinaire: 'منبّه عادي', veille: 'منبّه معدّ لوضع السكون', complete: 'المنبّه نفسه مع التحقق والإعادة' } };
const nuSay = (l) => (k) => { const q = nuits(k);
  if (l === 'fr') return `${CN.fr[k]} : sur ${NUITS.length} nuits, ${q.h || 'aucune'} à l’heure, ${q.r || 'aucune'} en retard, ${q.j || 'aucune'} sans sonner ni le dire, ${q.d || 'aucune'} sans sonner mais en l’écrivant à l’écran. La batterie vide reste « jamais ». ${EX.fr}`;
  if (l === 'en') return `${CN.en[k]}: out of ${NUITS.length} nights, ${q.h || 'none'} on time, ${q.r || 'none'} late, ${q.j || 'none'} with no ring and no word, ${q.d || 'none'} with no ring but a warning on the screen. The empty battery stays “never”. ${EX.en}`;
  return `${CN.ar[k]}، من أصل ثماني ليالٍ. رنّ في وقته: ${laylaAr(q.h)}. رنّ متأخراً: ${laylaAr(q.r)}. لم يرنّ ولم يقل شيئاً: ${laylaAr(q.j)}. لم يرنّ وكتب ذلك على الشاشة: ${laylaAr(q.d)}. والبطارية الفارغة تبقى «لا يرنّ». ${EX.ar}`; };

// ── 4. 24 late answers, one delay ─────────────────────────────────────────
// min: minutes before the person answers; for a forgotten dose, minutes before someone notices without the application.
// seconde: the person answers when the phone rings a second time, before the relative is told
export const PROPRE = [30, 45, 75, 150];
export const TARD = [[[5, 8, 10, 12, 14], 70, 1], [[18, 20, 22, 25, 28], 110, 0], [[32, 38, 41, 48, 55], 160, 1], [[65, 80, 95, 125, 170], 240, 0]].flatMap(([L, f, s], m) => [...L.map((min) => ({ m, min, oubli: false, seconde: true })), { m, min: f, oubli: true, seconde: !!s }]);
export const FA = { min: 15, max: 180, step: 15, def: 60 };
export const OUBLIS = TARD.filter((d) => d.oubli).length;
const compte = (lim) => { const O = TARD.filter((d) => d.oubli); return { rien: TARD.filter((d) => !d.oubli && d.min > lim(d)).length, signales: O.filter((d) => d.min > lim(d)).length, perdues: Math.round(sum(O.map((d) => Math.min(d.min, lim(d)))) / O.length) }; };
export const famille = (v) => ({ v, ...compte(() => v) });
export const parMedicament = compte((d) => PROPRE[d.m]);
// with a second ring for the patient first, only the doses still without an answer reach the relative
export const apresSeconde = { rien: TARD.filter((d) => !d.oubli && d.min > PROPRE[d.m] && !d.seconde).length, signales: TARD.filter((d) => d.oubli && !d.seconde).length };
const faSay = (l) => (v) => { const q = famille(v);
  if (l === 'fr') return `Le proche est prévenu après ${v} minutes sans réponse : ${q.rien || 'aucun'} ${s2(l, q.rien, 'message', 'messages')} pour rien, ${q.signales} ${s2(l, q.signales, 'dose oubliée signalée', 'doses oubliées signalées')} sur ${OUBLIS}, ${q.perdues} minutes perdues en moyenne pour ces ${OUBLIS} doses. ${EX.fr}`;
  if (l === 'en') return `The relative is told after ${v} minutes without an answer: ${q.rien || 'no'} ${s2(l, q.rien, 'message', 'messages')} for nothing, ${q.signales} forgotten ${s2(l, q.signales, 'dose', 'doses')} out of ${OUBLIS} signalled, ${q.perdues} minutes lost on average for those ${OUBLIS} doses. ${EX.en}`;
  return `يُخبَر القريب بعد ${daqiqaAr(v)} بلا جواب. رسائل بلا داعٍ: ${risalaAr(q.rien)}. الجرعات المنسية التي أُبلغ عنها من أصل أربع: ${juraAr(q.signales)}. الوقت الضائع في المتوسط لهذه الجرعات الأربع: ${daqiqaAr(q.perdues)}. ${EX.ar}`; };

// ── 5. five boxes in front of the camera ──────────────────────────────────
// invented codes: product, batch, month and year
export const BOITES = ['bonne', 'dosage', 'marque', 'date', 'sans']; export const BO_DEF = 'bonne';
const CODE = { bonne: ['EX-A-1', 'T-041', 11, 2027], dosage: ['EX-A-2', 'T-118', 5, 2028], marque: ['EX-K-1', 'T-207', 1, 2028], date: ['EX-A-1', 'T-012', 3, 2026], sans: null };
const MOIS = { fr: { 11: 'novembre', 5: 'mai', 1: 'janvier', 3: 'mars' }, en: { 11: 'November', 5: 'May', 1: 'January', 3: 'March' }, ar: { 11: 'نوفمبر', 5: 'ماي', 1: 'جانفي', 3: 'مارس' } };
export const code = (l, k) => { const c = CODE[k]; return c && { produit: c[0], lot: c[1], date: `${MOIS[l][c[2]]} ${c[3]}`, attendu: c[0] === 'EX-A-1', passee: c[3] * 12 + c[2] < 2026 * 12 + 12 }; };
export const BN = { fr: { bonne: 'La bonne boîte', dosage: 'Même nom, autre dosage', marque: 'Une autre marque', date: 'Date dépassée', sans: 'Aucun code lisible' }, en: { bonne: 'The right box', dosage: 'Same name, other strength', marque: 'Another brand', date: 'Date passed', sans: 'No readable code' }, ar: { bonne: 'العلبة الصحيحة', dosage: 'الاسم نفسه وتركيز آخر', marque: 'علامة أخرى', date: 'التاريخ انقضى', sans: 'لا رمز مقروء' } };
export const REP = {
  fr: { bonne: ['C’est la boîte notée pour 8 h.', 'Avez-vous pris ce médicament ?'], dosage: ['Même nom, mais un autre dosage que la boîte notée.', 'Je n’enregistre rien. Demandez au pharmacien.'], marque: ['Un autre nom. Je ne sais pas s’il est équivalent.', 'Demandez au pharmacien.'], date: ['C’est la boîte notée, mais sa date est passée.', 'Demandez au pharmacien.'], sans: ['Je ne lis aucun code sur cette boîte.', 'Tapez le nom, ou montrez-la à quelqu’un.'] },
  en: { bonne: ['This is the box noted for 8:00.', 'Have you taken this medicine?'], dosage: ['Same name, but not the strength noted.', 'I record nothing. Ask the pharmacist.'], marque: ['Another name. I do not know if it is equivalent.', 'Ask the pharmacist.'], date: ['This is the box noted, but its date has passed.', 'Ask the pharmacist.'], sans: ['I cannot read any code on this box.', 'Type the name, or show it to someone.'] },
  ar: { bonne: ['هذه هي العلبة المسجّلة للثامنة صباحاً.', 'هل أخذت هذا الدواء؟'], dosage: ['الاسم نفسه، لكن التركيز غير المسجّل.', 'لا أسجّل شيئاً. اسأل الصيدلي.'], marque: ['اسم آخر. لا أعرف هل هو مكافئ.', 'اسأل الصيدلي.'], date: ['هذه هي العلبة المسجّلة، لكن تاريخها انقضى.', 'اسأل الصيدلي.'], sans: ['لا أقرأ أي رمز على هذه العلبة.', 'اكتب الاسم، أو اعرضها على شخص.'] },
};
export const QUI = {
  fr: { bonne: 'La personne, qui répond elle-même', dosage: 'Le pharmacien ou le médecin', marque: 'Le pharmacien', date: 'Le pharmacien', sans: 'Quelqu’un qui vérifie, proche ou pharmacien' },
  en: { bonne: 'The person, who gives the answer', dosage: 'The pharmacist or the doctor', marque: 'The pharmacist', date: 'The pharmacist', sans: 'Someone who checks, relative or pharmacist' },
  ar: { bonne: 'المريض، وهو الذي يجيب', dosage: 'الصيدلي أو الطبيب', marque: 'الصيدلي', date: 'الصيدلي', sans: 'شخص يراجع، قريب أو صيدلي' },
};
const boSay = (l) => (k) => { const c = code(l, k); const R = REP[l][k].join(' ');
  if (l === 'fr') return `${BN.fr[k]}. ${c ? `Le code dit : produit ${c.produit}, lot ${c.lot}, ${c.date}` : 'Le code ne dit rien'}. L’application répond : « ${R} » Qui décide : ${QUI.fr[k][0].toLowerCase()}${QUI.fr[k].slice(1)}. ${EX.fr}`;
  if (l === 'en') return `${BN.en[k]}. ${c ? `The code says: product ${c.produit}, batch ${c.lot}, ${c.date}` : 'The code says nothing'}. The app answers: “${R}” Who decides: ${QUI.en[k][0].toLowerCase()}${QUI.en[k].slice(1)}. ${EX.en}`;
  return `${BN.ar[k]}. ${c ? `يقول الرمز: المنتج ${c.produit}، والتشغيلة ${c.lot}، والتاريخ ${c.date}` : 'لا يقول الرمز شيئاً'}. يجيب التطبيق: «${R}» من يقرّر: ${QUI.ar[k]}. ${EX.ar}`; };

// ── the tablets that remain (text only) ───────────────────────────────────
// constructed: 30 tablets counted, medicine C once a day, 24 days gone, 21 doses confirmed, 3 "we do not know"
export const RESTES = { boite: 30, jours: 24, confirmees: 21, inconnues: 3 };
export const fourchette = (r = RESTES) => [r.boite - r.confirmees - r.inconnues, r.boite - r.confirmees];

// short lists for the captions
export const listReponse = (l) => VOIES.map((k) => { const q = voie(k); return `${VN[l][k]}${co(l)} ${q.faux}/${q.inconnu}/${q.arrete}`; }).join(' · ');
export const listPlaces = (l) => span(PH.min, PH.max, PH.step).map((v) => { const q = places(v); return `${v}${co(l)} ${q.jours}/${q.joursG}`; }).join(' · ');
export const listNuits = (l) => CONS.map((k) => { const q = nuits(k); return `${CN[l][k]}${co(l)} ${q.h}/${q.r}/${q.j}/${q.d}`; }).join(' · ');
export const listFamille = (l) => span(FA.min, FA.max, FA.step).map((v) => { const q = famille(v); return `${v}${co(l)} ${q.rien}/${q.signales}/${q.perdues}`; }).join(' · ');
export const listBoite = (l) => BOITES.map((k) => `${BN[l][k]}${co(l)} ${QUI[l][k]}`).join(' · ');

// ── words above the figures ───────────────────────────────────────────────
const C = {
  fr: { reponse: { label: 'On compte', options: VN.fr, say: reSay('fr') }, places: { label: 'Rappels par jour', format: (v) => `${v}`, say: plSay('fr') }, nuits: { label: 'Construction', options: CN.fr, say: nuSay('fr') }, famille: { label: 'Prévenir après', format: (v) => `${v} min`, say: faSay('fr') }, boite: { label: 'La boîte montrée', options: BN.fr, say: boSay('fr') } },
  en: { reponse: { label: 'We count', options: VN.en, say: reSay('en') }, places: { label: 'Reminders a day', format: (v) => `${v}`, say: plSay('en') }, nuits: { label: 'How it is built', options: CN.en, say: nuSay('en') }, famille: { label: 'Tell the relative after', format: (v) => `${v} min`, say: faSay('en') }, boite: { label: 'The box shown', options: BN.en, say: boSay('en') } },
  ar: { reponse: { label: 'نحسب', options: VN.ar, say: reSay('ar') }, places: { label: 'التذكيرات في اليوم', format: (v) => `${v}`, say: plSay('ar') }, nuits: { label: 'طريقة البناء', options: CN.ar, say: nuSay('ar') }, famille: { label: 'يُخبَر القريب بعد', format: (v) => daqiqaAr(v), say: faSay('ar') }, boite: { label: 'العلبة المعروضة', options: BN.ar, say: boSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const V = voie; const P = places; const Q = nuits; const F = famille; const E = parMedicament; const S = apresSeconde;
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'médicament'], titleSize: 88, subtitle: ['Le rappel a sonné.', 'Le comprimé est-il pris ?'] },
    reponse: { l: 'fr', title: 'Sonner, répondre, avaler', header: 'Quatre médicaments, sept jours, 28 doses · exemple construit',
      alt: `Exemple construit, dessiné comme les bols d’une horloge à eau. Sept colonnes pour les jours, quatre lignes pour les médicaments, donc 28 bols. Une bille dans le bol : l’application affiche « prise ». Une bille posée sur le bord : « on ne sait pas ». Un bol retourné : la personne a dit « pas prise ». Un petit comprimé à côté du bol : il est resté dans le pilulier dimanche soir ; il y en a ${RESTANTS}. Un fanion marque une dose affichée « prise » à tort. Le rappel est parti : ${V('envoi').faux} à tort, aucune inconnue. Le rappel est fermé d’un geste : ${V('geste').faux} à tort, ${V('geste').inconnu} inconnues. Une réponse claire : ${V('reponse').faux} à tort, ${V('reponse').inconnu} inconnues, ${V('reponse').non} dite « pas prise ». Une réponse et la boîte lue : ${V('boite').faux} à tort, ${V('boite').inconnu} inconnues, et ${V('boite').arrete} deuxièmes confirmations retenues par un crochet.`,
      jours: ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'], coin: 'Dose de', heure: (h) => `${h} h`, box: [['Affichées', 'prises à tort'], ['On ne', 'sait pas'], ['Affichées', 'pas prises'], ['Deuxième', 'oui arrêté']], key: ['affichée prise', 'on ne sait pas', 'dite pas prise', 'comprimé resté', 'affichée à tort', 'deuxième oui'], foot: `Dimanche soir, ${RESTANTS} comprimés sont encore dans le pilulier` },
    places: { l: 'fr', title: '64 places, combien de jours ?', header: 'Un iPhone garde les 64 rappels les plus proches · calcul réel',
      alt: `Calcul réel sur le nombre publié par Apple : le système garde les 64 notifications programmées les plus proches. Deux rigoles portent chacune 64 billes, une bille par rappel ; une petite vanne sépare les jours, et les billes d’un jour sur deux portent un point. En haut, un rappel par dose. En bas, deux médicaments de la même heure dans un seul rappel, ce qui est un exemple construit. Avec 2 rappels par jour : ${P(2).jours} jours, ou ${P(2).joursG} en les réunissant. Avec 4 : ${P(4).jours} ou ${P(4).joursG}. Avec 8 : ${P(8).jours} ou ${P(8).joursG}. Avec 16 : ${P(16).jours} ou ${P(16).joursG}. Les billes en pointillé ne suffisent pas pour un jour entier.`,
      un: 'Un rappel par dose', deux: 'Deux médicaments réunis dans un rappel', box: ['Rappels par jour', 'Jours d’avance', 'Jours, si réunis'], key: ['rappel', 'jour suivant', 'fin de jour', 'incomplet'], foot: 'Personne n’ouvre l’application : après, plus rien ne sonne' },
    nuits: { l: 'fr', title: 'Va-t-il sonner cette nuit ?', header: 'Huit nuits, quatre façons de construire · exemple construit',
      alt: `Exemple construit, sur le comportement décrit par Android. Huit petites portes, une par nuit. Porte ouverte, l’oiseau lâche sa bille : le rappel sonne à l’heure. Porte entrouverte, la bille est encore dans le tuyau : il sonne en retard. Volet fermé : jamais. Volet fermé avec un papier cloué : jamais, mais l’application l’écrit à l’écran. Message d’un serveur : ${Q('serveur').h} à l’heure, ${Q('serveur').r} en retard, ${Q('serveur').j} jamais. Alarme ordinaire : ${Q('ordinaire').h}, ${Q('ordinaire').r} et ${Q('ordinaire').j}. Alarme prévue pour la veille : ${Q('veille').h} à l’heure et ${Q('veille').j} jamais. La même, vérifiée à chaque ouverture et remise après un redémarrage : ${Q('complete').h} à l’heure, ${Q('complete').j} jamais, la batterie vide, et ${Q('complete').d} jamais mais écrites à l’écran.`,
      noms: { veille: 'Téléphone en veille', reseau: 'Aucun réseau', redemarre: 'Téléphone redémarré', batterie: 'Batterie vide', exacte: 'Alarme refusée', notif: 'Notification refusée', transfert: 'Nouveau téléphone', son: 'Son coupé' }, etat: { h: 'à l’heure', r: 'en retard', j: 'jamais', d: 'jamais, et écrit' }, box: ['À l’heure', 'En retard', 'Jamais', 'Jamais, écrit'], foot: 'Une batterie vide reste « jamais » dans les quatre cas' },
    famille: { l: 'fr', title: 'Quand prévenir le proche ?', header: '24 réponses tardives, dont 4 doses oubliées · exemple construit',
      alt: `Exemple construit. Quatre réservoirs, un par médicament, avec six fils chacun ; le haut est l’heure du rappel et l’eau descend avec les minutes, jusqu’à 240. Une bille marque la minute où la personne répond ; un comprimé marque une dose oubliée. Quand l’eau atteint le délai choisi, une cloche sonne chez le proche pour chaque fil encore sans réponse : cloche pleine pour une dose oubliée, cloche vide pour rien. Après 15 minutes : ${F(15).rien} messages pour rien, ${F(15).signales} doses oubliées signalées. Après 60 minutes : ${F(60).rien} et ${F(60).signales}. Après 120 minutes : ${F(120).rien} et ${F(120).signales}. Après 180 minutes : aucun message pour rien et ${F(180).signales} dose signalée, ${F(180).perdues} minutes perdues en moyenne. Avec un délai par médicament, 30, 45, 75 et 150 minutes : ${E.rien} message pour rien, ${E.signales} doses signalées, ${E.perdues} minutes.`,
      min: 'min', box: ['Messages pour rien', 'Oublis signalés', 'Minutes perdues'], second: ['Un délai par médicament : 30, 45, 75 ou 150 min', `${E.signales} signalés · ${E.rien} pour rien · ${E.perdues} min en moyenne`, `Une 2e sonnerie d’abord : ${S.signales} messages au lieu de ${E.rien + E.signales}`], key: ['réponse', 'dose oubliée', 'utile', 'pour rien'], foot: 'Minutes perdues : moyenne des quatre doses oubliées' },
    boite: { l: 'fr', title: 'La boîte dans la main', header: 'Cinq boîtes devant la caméra, codes inventés · exemple construit',
      alt: 'Exemple construit, codes inventés. À gauche, un moule porte en creux la marque attendue, une grenade : c’est la boîte notée pour 8 h. À droite, un jeton d’argile est la boîte montrée à la caméra. La bonne boîte : le jeton entre dans le moule, et la personne répond elle-même. Même nom, autre dosage : la même grenade, trop grande pour le moule ; l’application n’enregistre rien et renvoie au pharmacien. Une autre marque : un oiseau à la place de la grenade ; l’application dit qu’elle ne sait pas si le produit est équivalent et renvoie au pharmacien. Date dépassée : la grenade convient, mais le jeton est fendu ; question au pharmacien. Aucun code lisible : un jeton lisse ; on tape le nom ou on montre la boîte à quelqu’un.',
      moule: 'Boîte notée', jeton: 'Boîte montrée', champs: ['Produit', 'Lot', 'Date'], rien: 'rien', dit: 'L’application répond', qui: 'Qui décide', key: ['le code convient', 'il ne convient pas'], foot: 'Le code nomme la boîte. Il ne décide de rien.' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Medication', 'reminder app'], titleSize: 78, subtitle: ['The reminder rang.', 'Was the tablet taken?'] },
    reponse: { l: 'en', title: 'Ringing, answering, swallowing', header: 'Four medicines, seven days, 28 doses · constructed example',
      alt: `Constructed example, drawn as the bowls of a water clock. Seven columns for the days, four rows for the medicines, so 28 bowls. A ball in the bowl: the app shows “taken”. A ball resting on the edge: “we do not know”. A bowl turned upside down: the person said “not taken”. A small tablet beside the bowl: it was still in the pill box on Sunday evening; there are ${RESTANTS}. A pennant marks a dose wrongly shown as taken. The reminder was sent: ${V('envoi').faux} wrong, none unknown. The reminder was closed with one gesture: ${V('geste').faux} wrong, ${V('geste').inconnu} unknown. A clear answer: ${V('reponse').faux} wrong, ${V('reponse').inconnu} unknown, ${V('reponse').non} stated as not taken. An answer and the box read: ${V('boite').faux} wrong, ${V('boite').inconnu} unknown, and ${V('boite').arrete} second confirmations held back by a hook.`,
      jours: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], coin: 'Dose of', heure: (h) => `${h}:00`, box: [['Shown taken,', 'wrongly'], ['We do', 'not know'], ['Shown', 'not taken'], ['Second yes', 'stopped']], key: ['shown as taken', 'we do not know', 'said not taken', 'tablet left', 'wrongly shown', 'second yes'], foot: `On Sunday evening, ${RESTANTS} tablets are still in the pill box` },
    places: { l: 'en', title: '64 places, how many days?', header: 'An iPhone keeps the 64 soonest reminders · real arithmetic',
      alt: `Real arithmetic on the number published by Apple: the system keeps the 64 scheduled notifications that fire soonest. Two channels carry 64 balls each, one ball per reminder; a small gate separates the days, and the balls of every other day carry a dot. At the top, one reminder per dose. At the bottom, two medicines of the same hour in one reminder, which is a constructed example. With 2 reminders a day: ${P(2).jours} days, or ${P(2).joursG} when grouped. With 4: ${P(4).jours} or ${P(4).joursG}. With 8: ${P(8).jours} or ${P(8).joursG}. With 16: ${P(16).jours} or ${P(16).joursG}. The dashed balls are too few for a whole day.`,
      un: 'One reminder per dose', deux: 'Two medicines grouped in one reminder', box: ['Reminders a day', 'Days in advance', 'Days, if grouped'], key: ['a reminder', 'the next day', 'end of a day', 'day not whole'], foot: 'If nobody opens the app, nothing rings after that' },
    nuits: { l: 'en', title: 'Will it ring tonight?', header: 'Eight nights, four ways to build it · constructed example',
      alt: `Constructed example, based on the behaviour described by Android. Eight small doors, one per night. Open door, the bird drops its ball: the reminder rings on time. Half-open door, the ball is still in the pipe: it rings late. Closed shutter: never. Closed shutter with a paper nailed to it: never, but the app says so on the screen. Message from a server: ${Q('serveur').h} on time, ${Q('serveur').r} late, ${Q('serveur').j} never. Ordinary alarm: ${Q('ordinaire').h}, ${Q('ordinaire').r} and ${Q('ordinaire').j}. Alarm planned for sleep mode: ${Q('veille').h} on time and ${Q('veille').j} never. The same, checked at each opening and put back after a restart: ${Q('complete').h} on time, ${Q('complete').j} never, the empty battery, and ${Q('complete').d} never but written on the screen.`,
      noms: { veille: 'Phone in sleep mode', reseau: 'No network', redemarre: 'Phone restarted', batterie: 'Empty battery', exacte: 'Exact alarm refused', notif: 'Notification refused', transfert: 'New phone', son: 'Sound off' }, etat: { h: 'on time', r: 'late', j: 'never', d: 'never, but warned' }, box: ['On time', 'Late', 'Never', 'Never, warned'], foot: 'An empty battery stays “never” in all four cases' },
    famille: { l: 'en', title: 'When is the relative told?', header: '24 late answers, 4 of them forgotten doses · constructed example',
      alt: `Constructed example. Four tanks, one per medicine, with six threads each; the top is the time of the reminder and the water sinks with the minutes, down to 240. A ball marks the minute when the person answers; a tablet marks a forgotten dose. When the water reaches the chosen delay, a bell rings at the relative’s for each thread still without an answer: a solid bell for a forgotten dose, a hollow bell for nothing. After 15 minutes: ${F(15).rien} messages for nothing, ${F(15).signales} forgotten doses signalled. After 60 minutes: ${F(60).rien} and ${F(60).signales}. After 120 minutes: ${F(120).rien} and ${F(120).signales}. After 180 minutes: no message for nothing and ${F(180).signales} dose signalled, ${F(180).perdues} minutes lost on average. With one delay per medicine, 30, 45, 75 and 150 minutes: ${E.rien} message for nothing, ${E.signales} doses signalled, ${E.perdues} minutes.`,
      min: 'min', box: ['Useless messages', 'Doses signalled', 'Minutes lost'], second: ['One delay per medicine: 30, 45, 75 or 150 min', `${E.signales} signalled · ${E.rien} for nothing · ${E.perdues} min on average`, `A second ring first: ${S.signales} messages instead of ${E.rien + E.signales}`], key: ['answer', 'forgotten dose', 'useful', 'for nothing'], foot: 'Minutes lost: average of the four forgotten doses' },
    boite: { l: 'en', title: 'The box in the hand', header: 'Five boxes in front of the camera, invented codes · constructed example',
      alt: 'Constructed example, invented codes. On the left, a mould carries the expected mark in hollow, a pomegranate: it is the box noted for 8:00. On the right, a clay token is the box shown to the camera. The right box: the token fits the mould, and the person gives the answer. Same name, other strength: the same pomegranate, too large for the mould; the app records nothing and refers to the pharmacist. Another brand: a bird instead of the pomegranate; the app says it does not know whether the product is equivalent and refers to the pharmacist. Date passed: the pomegranate fits, but the token is cracked; a question for the pharmacist. No readable code: a smooth token; the name is typed, or the box is shown to someone.',
      moule: 'Box noted', jeton: 'Box shown', champs: ['Product', 'Batch', 'Date'], rien: 'nothing', dit: 'The app answers', qui: 'Who decides', key: ['the code fits', 'it does not fit'], foot: 'The code names the box. It decides nothing.' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق', 'الأدوية'], titleSize: 108, subtitle: ['رنّ التذكير.', 'فهل أُخذ القرص؟'] },
    reponse: { l: 'ar', title: 'الرنين، والجواب، والابتلاع', header: 'أربعة أدوية، سبعة أيام، 28 جرعة · مثال مركّب',
      alt: `مثال مركّب، مرسوم على هيئة أوعية ساعة مائية. سبعة أعمدة للأيام وأربعة أسطر للأدوية، أي 28 وعاءً. كرة داخل الوعاء: يعرض التطبيق «أُخذت». كرة على حافة الوعاء: «لا نعرف». وعاء مقلوب: قال المريض «لم تؤخذ». وقرص صغير بجانب الوعاء: بقي في منظّم الأدوية مساء الأحد، وعدد الأقراص الباقية أربعة. وتشير راية صغيرة إلى جرعة ظهرت «أُخذت» خطأً. أُرسل التذكير: ${juraAr(V('envoi').faux)} ظهرت خطأً، ولا شيء مجهول. أُغلق التذكير بحركة: ${juraAr(V('geste').faux)} خطأً، و${juraAr(V('geste').inconnu)} لا نعرفها. جواب واضح: ${juraAr(V('reponse').faux)} خطأً، و${juraAr(V('reponse').inconnu)} لا نعرفها، و${juraAr(V('reponse').non)} قيل إنها لم تؤخذ. جواب وقراءة العلبة: ${juraAr(V('boite').faux)} خطأً، و${juraAr(V('boite').inconnu)} لا نعرفها، و${jawabAr(V('boite').arrete)} أوقفهما خطّاف.`,
      jours: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'], coin: 'جرعة', heure: (h) => ({ 8: 'صباحاً', 13: 'ظهراً', 20: 'مساءً' })[h], box: [['ظهرت خطأً', '«أُخذت»'], ['لا نعرف', 'هل أُخذت'], ['ظهرت', '«لم تؤخذ»'], ['تأكيد ثانٍ', 'أُوقف']], key: ['ظهرت «أُخذت»', 'لا نعرف', 'قيل: لم تؤخذ', 'قرص باقٍ', 'ظهرت خطأً', 'تأكيد ثانٍ'], foot: 'مساء الأحد بقيت أربعة أقراص في منظّم الأدوية' },
    places: { l: 'ar', title: '64 مكاناً، كم يوماً؟', header: 'يحتفظ iPhone بأقرب 64 تذكيراً · حساب حقيقي',
      alt: `حساب حقيقي على العدد الذي نشرته Apple: يحتفظ النظام بأقرب 64 إشعاراً مبرمجاً. قناتان في كل منهما 64 كرة، كرة لكل تذكير، وبوابة صغيرة تفصل بين الأيام، وكرات كل يوم ثانٍ تحمل نقطة. في الأعلى تذكير لكل جرعة. وفي الأسفل دواءان من الساعة نفسها في تذكير واحد، وهذا مثال مركّب. مع تذكيرين في اليوم: ${yawmAr(P(2).jours)}، أو ${yawmAr(P(2).joursG)} عند الجمع. ومع أربعة: ${yawmAr(P(4).jours)} أو ${yawmAr(P(4).joursG)}. ومع ثمانية: ${yawmAr(P(8).jours)} أو ${yawmAr(P(8).joursG)}. ومع 16: ${yawmAr(P(16).jours)} أو ${yawmAr(P(16).joursG)}. والكرات المنقّطة لا تكفي ليوم كامل.`,
      un: 'تذكير لكل جرعة', deux: 'دواءان مجموعان في تذكير واحد', box: ['التذكيرات في اليوم', 'أيام مبرمجة', 'أيام عند الجمع'], key: ['تذكير', 'اليوم التالي', 'نهاية يوم', 'يوم ناقص'], foot: 'إذا لم يفتح أحد التطبيق، فلا شيء يرنّ بعد ذلك' },
    nuits: { l: 'ar', title: 'هل سيرنّ هذه الليلة؟', header: 'ثماني ليالٍ، وأربع طرق للبناء · مثال مركّب',
      alt: `مثال مركّب، مبني على السلوك الذي تصفه Android. ثمانية أبواب صغيرة، باب لكل ليلة. باب مفتوح والطائر يُسقط كرته: يرنّ التذكير في وقته. باب نصف مفتوح والكرة ما زالت في الأنبوب: يرنّ متأخراً. مصراع مغلق: لا يرنّ. مصراع مغلق عليه ورقة مثبّتة: لا يرنّ، لكن التطبيق يكتب ذلك على الشاشة. رسالة من خادم: ${laylaAr(Q('serveur').h)} في وقته، و${laylaAr(Q('serveur').r)} متأخراً، و${laylaAr(Q('serveur').j)} بلا رنين. منبّه عادي: ${laylaAr(Q('ordinaire').h)}، ثم ${laylaAr(Q('ordinaire').r)}، ثم ${laylaAr(Q('ordinaire').j)}. منبّه معدّ لوضع السكون: ${laylaAr(Q('veille').h)} في وقته و${laylaAr(Q('veille').j)} بلا رنين. المنبّه نفسه مع التحقق عند كل فتح وإعادته بعد إعادة التشغيل: ${laylaAr(Q('complete').h)} في وقته، و${laylaAr(Q('complete').j)} بلا رنين وهي ليلة البطارية الفارغة، و${laylaAr(Q('complete').d)} بلا رنين مع كتابة ذلك على الشاشة.`,
      noms: { veille: 'هاتف في وضع السكون', reseau: 'لا توجد شبكة', redemarre: 'هاتف أُعيد تشغيله', batterie: 'بطارية فارغة', exacte: 'منبّه دقيق مرفوض', notif: 'إشعارات مرفوضة', transfert: 'هاتف جديد', son: 'صوت مطفأ' }, etat: { h: 'في وقته', r: 'متأخر', j: 'لا يرنّ', d: 'لا يرنّ، ويكتب ذلك' }, box: ['في وقته', 'متأخر', 'لا يرنّ', 'لا يرنّ، مكتوب'], foot: 'البطارية الفارغة تبقى «لا يرنّ» في الحالات الأربع' },
    famille: { l: 'ar', title: 'متى يُخبَر القريب؟', header: '24 جواباً متأخراً، منها أربع جرعات منسية · مثال مركّب',
      alt: `مثال مركّب. أربعة خزانات، خزان لكل دواء، وفي كل منها ستة خيوط. الأعلى هو ساعة التذكير، والماء ينخفض مع الدقائق حتى 240. تدل الكرة على الدقيقة التي يجيب فيها المريض، ويدل القرص على جرعة منسية. وحين يبلغ الماء المهلة المختارة يرنّ جرس عند القريب لكل خيط ما زال بلا جواب: جرس ممتلئ لجرعة منسية، وجرس فارغ لرسالة بلا داعٍ. بعد 15 دقيقة: ${risalaAr(F(15).rien)} بلا داعٍ، و${juraAr(F(15).signales)} منسية أُبلغ عنها. بعد 60 دقيقة: ${risalaAr(F(60).rien)} و${juraAr(F(60).signales)}. بعد 120 دقيقة: ${risalaAr(F(120).rien)} و${juraAr(F(120).signales)}. بعد 180 دقيقة: لا رسالة بلا داعٍ، و${juraAr(F(180).signales)} أُبلغ عنها، و${daqiqaAr(F(180).perdues)} ضائعة في المتوسط. ومع مهلة لكل دواء، 30 و45 و75 و150 دقيقة: ${risalaAr(E.rien)} بلا داعٍ، و${juraAr(E.signales)} أُبلغ عنها، و${daqiqaAr(E.perdues)}.`,
      min: 'دقيقة', box: ['رسائل بلا داعٍ', 'منسية أُبلغ عنها', 'دقائق ضائعة'], second: ['مهلة لكل دواء: 30 أو 45 أو 75 أو 150 دقيقة', `أُبلغ عن ${juraAr(E.signales)} · بلا داعٍ: ${risalaAr(E.rien)} · المتوسط: ${daqiqaAr(E.perdues)}`, `مع رنين ثانٍ للمريض أولاً: رسالتان بدل ${arF(E.rien + E.signales)}`], key: ['جواب', 'جرعة منسية', 'مفيد', 'بلا داعٍ'], foot: 'الدقائق الضائعة: متوسط الجرعات الأربع المنسية' },
    boite: { l: 'ar', title: 'العلبة في اليد', header: 'خمس علب أمام الكاميرا، برموز مخترعة · مثال مركّب',
      alt: 'مثال مركّب برموز مخترعة. في اليمين قالب يحمل العلامة المنتظرة محفورة، وهي رمّانة: إنها العلبة المسجّلة للثامنة صباحاً. وفي اليسار قطعة من الطين هي العلبة المعروضة على الكاميرا. العلبة الصحيحة: تدخل القطعة في القالب، ويجيب المريض بنفسه. الاسم نفسه وتركيز آخر: الرمّانة نفسها لكنها أكبر من القالب، فلا يسجّل التطبيق شيئاً ويحيل إلى الصيدلي. علامة أخرى: طائر بدل الرمّانة، فيقول التطبيق إنه لا يعرف هل المنتج مكافئ ويحيل إلى الصيدلي. التاريخ انقضى: الرمّانة مناسبة لكن القطعة مشقوقة، والسؤال للصيدلي. لا رمز مقروء: قطعة ملساء، فيُكتب الاسم أو تُعرض العلبة على شخص.',
      moule: 'العلبة المسجّلة', jeton: 'العلبة المعروضة', champs: ['المنتج', 'التشغيلة', 'التاريخ'], rien: 'لا شيء', dit: 'يجيب التطبيق', qui: 'من يقرّر', key: ['الرمز مطابق', 'الرمز غير مطابق'], foot: 'الرمز يسمّي العلبة، ولا يقرّر شيئاً' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };
