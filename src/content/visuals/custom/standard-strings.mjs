// Data, arithmetic and words of the figures of standard.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The company, its vehicles, the requests, the journeys, the delays, the mission and the surprises are
// constructed examples. The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const N = '\u00a0';
// Arabic: a counted noun after a number (one, two, 3 to 10, 11 to 99, then hundreds)
export const arN = (n, sg, one, two, few, many) => (n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const minAr = (n) => (n >= 3 && n <= 10 ? `${['ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n - 3]} دقائق` : arN(n, 'دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة'));
const carAr = (n) => ['', 'واحد', 'اثنين', 'ثلاثة', 'أربعة', 'خمسة', 'ستة'][n];
// Arabic: small counts are written in words, feminine for vehicles and journeys, masculine for requests and questions
export const arF = (n) => ['ولا واحدة', 'واحدة', 'اثنتان', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثمانٍ', 'تسع', 'عشر', 'إحدى عشرة', 'اثنتا عشرة'][n];
export const arM = (n) => ['ولا واحد', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة'][n];
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':'); const comma = (l) => (l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », and between a number and its hour, everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) h(?![\wé’])/g, `$1${N}h`).replace(/h (\d\d)(?!\d)/g, `h${N}$1`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
// minutes after midnight, as an hour of each language
export const clock = (l, m) => { const h = Math.floor(m / 60); const q = m % 60; return l === 'fr' ? (q ? `${h} h ${String(q).padStart(2, '0')}` : `${h} h`) : `${h}:${String(q).padStart(2, '0')}`; };

// ── 1. nearest is not the same as suitable ────────────────────────────────
export const NOW = 9 * 60 + 45;
// six vehicles: equipment, crew, state. Until: minutes after midnight
export const CARS = [
  { n: 1, seat: 3, stretcher: false, ramp: true, chair: false, crew: 2, state: 'free' },
  { n: 2, seat: 1, stretcher: true, ramp: false, chair: false, crew: 2, state: 'free' },
  { n: 3, seat: 2, stretcher: false, ramp: true, chair: false, crew: 2, state: 'busy', until: 610 },
  { n: 4, seat: 1, stretcher: true, ramp: false, chair: true, crew: 3, state: 'free' },
  { n: 5, seat: 1, stretcher: true, ramp: true, chair: true, crew: 3, state: 'break', until: 600 },
  { n: 6, seat: 1, stretcher: true, ramp: false, chair: false, crew: 2, state: 'garage' },
];
export const GEAR = ['seat', 'stretcher', 'ramp', 'chair'];
export const RQ = ['dialyse', 'transfert', 'etage', 'fauteuil', 'sport']; export const RQ_DEF = 'etage';
// what each request needs, and the minutes of road of each vehicle to its meeting point
export const NEEDS = { dialyse: { gear: 'seat', crew: 2 }, transfert: { gear: 'stretcher', crew: 2 }, etage: { gear: 'chair', crew: 3 }, fauteuil: { gear: 'ramp', crew: 2 }, sport: { gear: 'stretcher', crew: 3 } };
export const ROAD = { dialyse: [6, 11, 9, 14, 17, 8], transfert: [5, 12, 8, 21, 16, 10], etage: [13, 4, 10, 18, 7, 15], fauteuil: [19, 9, 7, 12, 14, 11], sport: [10, 8, 15, 13, 5, 9] };
export const proche = (k) => {
  const q = NEEDS[k];
  const rows = CARS.map((v, i) => { const gear = !!v[q.gear]; const crew = v.crew >= q.crew; const free = v.state === 'free'; return { ...v, road: ROAD[k][i], gear, crewOk: crew, free, ok: gear && crew && free }; });
  const by = [...rows].sort((a, b) => a.road - b.road); const near = by[0]; const first = by.find((v) => v.ok);
  return { q, rows, near, first, more: first.road - near.road, count: rows.filter((v) => v.ok).length };
};
export const RN = {
  fr: { dialyse: 'Dialyse, patient assis', transfert: 'Transfert couché', etage: '4e étage sans ascenseur', fauteuil: 'Reste dans son fauteuil roulant', sport: 'Poste sur un match' },
  en: { dialyse: 'Dialysis, seated patient', transfert: 'Lying transfer', etage: '4th floor, no lift', fauteuil: 'Stays in their wheelchair', sport: 'Stand-by at a match' },
  ar: { dialyse: 'غسيل كلى، مريض جالس', transfert: 'نقل مريض مستلقٍ', etage: 'الطابق الرابع بلا مصعد', fauteuil: 'يبقى في كرسيه المتحرك', sport: 'مناوبة في مباراة' },
};
export const STATE = {
  fr: { free: () => 'libre', busy: (u) => `occupé jusqu’à ${clock('fr', u)}`, break: (u) => `en pause jusqu’à ${clock('fr', u)}`, garage: () => 'au garage' },
  en: { free: () => 'free', busy: (u) => `busy until ${clock('en', u)}`, break: (u) => `on a break until ${clock('en', u)}`, garage: () => 'at the garage' },
  ar: { free: () => 'متاحة', busy: (u) => `مشغولة حتى ${clock('ar', u)}`, break: (u) => `استراحة حتى ${clock('ar', u)}`, garage: () => 'في المرآب' },
};
export const NOGEAR = {
  fr: { seat: 'pas de place assise', stretcher: 'pas de brancard', ramp: 'pas de rampe', chair: 'pas de chaise portoire' },
  en: { seat: 'no seat', stretcher: 'no stretcher', ramp: 'no ramp', chair: 'no carrying chair' },
  ar: { seat: 'لا مقعد', stretcher: 'لا نقّالة', ramp: 'لا منحدر', chair: 'لا كرسي حمل' },
};
const CREW = { fr: (a, b) => `équipage de ${a} au lieu de ${b}`, en: (a, b) => `a crew of ${a} instead of ${b}`, ar: (a, b) => `طاقم من ${a === 2 ? 'شخصين' : a} بدل ${b === 3 ? 'ثلاثة' : b}` };
export const reasons = (l, v, q) => [v.gear ? '' : NOGEAR[l][q.gear], v.crewOk ? '' : CREW[l](v.crew, q.crew), v.free ? '' : STATE[l][v.state](v.until)].filter(Boolean);
const prSay = (l) => (k) => { const r = proche(k); const { near: a, first: b } = r; const W = reasons(l, a, r.q).join(comma(l)); const same = a.n === b.n;
  if (l === 'fr') return `${RN.fr[k]}, demande de ${clock(l, NOW)}. Le plus proche : véhicule ${a.n}, à ${a.road} minutes. ${same ? 'Il convient : ici, le plus proche est le bon.' : `Il ne convient pas : ${W}. Le premier qui convient : véhicule ${b.n}, à ${b.road} minutes, soit ${r.more} ${s2(l, r.more, 'minute', 'minutes')} de plus.`} Sur ${CARS.length} véhicules, ${r.count} ${s2(l, r.count, 'convient', 'conviennent')}. ${EX.fr}`;
  if (l === 'en') return `${RN.en[k]}, request at ${clock(l, NOW)}. The nearest: vehicle ${a.n}, ${a.road} minutes away. ${same ? 'It suits: here, the nearest one is the right one.' : `It does not suit: ${W}. The first one that suits: vehicle ${b.n}, ${b.road} minutes away, which is ${r.more} ${s2(l, r.more, 'minute', 'minutes')} more.`} Out of ${CARS.length} vehicles, ${r.count} ${s2(l, r.count, 'suits', 'suit')}. ${EX.en}`;
  return `${RN.ar[k]}، طلب على الساعة ${clock(l, NOW)}. الأقرب: السيارة رقم ${carAr(a.n)}، والمسافة: ${minAr(a.road)}. ${same ? 'وهي مناسبة: الأقرب هنا هي الصحيحة.' : `وهي غير مناسبة: ${W}. أول سيارة مناسبة: رقم ${carAr(b.n)}، والمسافة: ${minAr(b.road)}، والفرق: ${minAr(r.more)}.`} السيارات المناسبة: ${arF(r.count)} من ${arF(CARS.length)}. ${EX.ar}`; };

// ── 2. the day of regular journeys ────────────────────────────────────────
export const MA = { min: 0, max: 40, step: 5, def: 15 };
export const DAY = [7 * 60, 17 * 60];
// twelve journeys asked for, in order: minutes from the meeting point to the handover, and the real delay met on the way
export const LONG = [45, 50, 40, 55, 45, 50, 40, 50, 45, 55, 45, 50];
export const LATE = [10, 20, 0, 35, 5, 15, 0, 40, 10, 5, 25, 0];
export const WHY = ['pret', 'route', '', 'lift', 'papier', 'porte', '', 'seance', 'route', 'pret', 'barree', ''];
export const marge = (m) => { let p = DAY[0]; let free = 0; const rows = []; for (let i = 0; i < LONG.length; i += 1) { if (p + LONG[i] > DAY[1]) break; const real = Math.max(p, free); rows.push({ i, plan: p, real, wait: real - p }); free = real + LONG[i] + LATE[i]; p += LONG[i] + m; } return { rows, placed: rows.length, out: LONG.length - rows.length, late: rows.filter((r) => r.wait > 0).length, wait: rows.reduce((a, r) => a + r.wait, 0) }; };
export const WHYN = {
  fr: { pret: 'patient pas prêt', route: 'circulation', lift: 'ascenseur arrêté', papier: 'papiers', porte: 'attente à la porte', seance: 'séance finie tard', barree: 'route barrée' },
  en: { pret: 'patient not ready', route: 'traffic', lift: 'lift out of order', papier: 'papers', porte: 'wait at the door', seance: 'session ended late', barree: 'road closed' },
  ar: { pret: 'المريض غير جاهز', route: 'ازدحام', lift: 'مصعد معطّل', papier: 'أوراق', porte: 'انتظار عند الباب', seance: 'جلسة انتهت متأخرة', barree: 'طريق مقطوعة' },
};
const maSay = (l) => (m) => { const q = marge(m);
  if (l === 'fr') return `${m ? `${m} minutes gardées` : 'Aucune minute gardée'} entre deux trajets : ${q.placed} ${s2(l, q.placed, 'trajet placé', 'trajets placés')} sur ${LONG.length}, ${q.out} ${s2(l, q.out, 'demande', 'demandes')} sans place ce jour-là. ${q.late} ${s2(l, q.late, 'trajet commence', 'trajets commencent')} en retard, et les patients attendent ${q.wait} ${s2(l, q.wait, 'minute', 'minutes')} en tout. ${EX.fr}`;
  if (l === 'en') return `${m ? `${m} minutes kept` : 'No minutes kept'} between two journeys: ${q.placed} ${s2(l, q.placed, 'journey', 'journeys')} placed out of ${LONG.length}, ${q.out} ${s2(l, q.out, 'request', 'requests')} without a place that day. ${q.late} ${s2(l, q.late, 'journey starts', 'journeys start')} late, and patients wait ${q.wait} ${s2(l, q.wait, 'minute', 'minutes')} in all. ${EX.en}`;
  return `${m ? `الهامش بين رحلتين: ${minAr(m)}` : 'بلا هامش بين رحلتين'}. رحلات لها مكان في اليوم: ${arF(q.placed)} من اثنتي عشرة. طلبات بلا مكان في ذلك اليوم: ${arM(q.out)}. رحلات تبدأ متأخرة: ${arF(q.late)}. مجموع انتظار المرضى: ${q.wait ? minAr(q.wait) : 'لا انتظار'}. ${EX.ar}`; };

// ── 3. what the call sheet asks ───────────────────────────────────────────
export const LG = ['etage', 'position', 'materiel', 'repere', 'contact', 'service']; export const LG_DEF = { etage: false, position: false, materiel: false, repere: true, contact: true, service: false };
export const SU = ['bras', 'escalier', 'prise', 'tour', 'porte', 'quai'];
// what each surprise would have needed on the sheet, all of it: a fixed table of the example
export const WANT = { bras: ['etage'], escalier: ['etage', 'position'], prise: ['position', 'materiel'], tour: ['repere'], porte: ['repere', 'contact'], quai: ['contact', 'service'] };
export const fiche = (s) => { const on = LG.filter((k) => !!s[k]); const ok = SU.filter((w) => WANT[w].every((k) => s[k])); return { on, ok, left: SU.filter((w) => !ok.includes(w)) }; };
export const LGN = {
  fr: { etage: 'Étage et ascenseur', position: 'Marche, assis ou couché', materiel: 'Matériel signalé', repere: 'Lieu et repère', contact: 'Personne à appeler', service: 'Service qui reçoit' },
  en: { etage: 'Floor and lift', position: 'Walks, sits or lies', materiel: 'Equipment reported', repere: 'Place and landmark', contact: 'Person to call', service: 'Service that receives' },
  ar: { etage: 'الطابق والمصعد', position: 'يمشي أو جالس أو مستلقٍ', materiel: 'التجهيزات المبلَّغ عنها', repere: 'المكان والمَعلم', contact: 'الشخص المطلوب', service: 'المصلحة المستقبِلة' },
};
// two lines each, drawn in the figure and read in the sentence
export const SUN = {
  fr: { bras: ['deux personnes', 'pour quatre étages'], escalier: ['un brancard trop long', 'pour l’escalier'], prise: ['un appareil annoncé,', 'aucune place prévue'], tour: ['le véhicule cherche', 'la bonne entrée'], porte: ['la porte est fermée,', 'personne ne descend'], quai: ['à l’arrivée, personne', 'n’attend le patient'] },
  en: { bras: ['two people', 'for four floors'], escalier: ['a stretcher too long', 'for the stairs'], prise: ['a device announced,', 'no space planned'], tour: ['the vehicle looks for', 'the right entrance'], porte: ['the door is closed,', 'nobody comes down'], quai: ['on arrival, nobody', 'expects the patient'] },
  ar: { bras: ['شخصان فقط', 'لأربعة طوابق'], escalier: ['نقّالة أطول', 'من أن يتّسع لها الدرج'], prise: ['جهاز مُعلَن عنه', 'بلا مكان له'], tour: ['السيارة تبحث', 'عن المدخل الصحيح'], porte: ['الباب مغلق', 'ولا أحد ينزل'], quai: ['عند الوصول لا أحد', 'ينتظر المريض'] },
};
const fiSay = (l) => (s) => { const q = fiche(s); const J = (L) => (L.length ? ` (${L.join(semi(l))})` : ''); const low = (w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1)); const S = (L) => J(L.map((x) => SUN[l][x].join(' '))); const k = q.on.length; const a = q.ok.length; const b = q.left.length;
  if (l === 'fr') return `${k} ${s2(l, k, 'question posée', 'questions posées')} sur ${LG.length}${J(q.on.map((x) => low(LGN.fr[x])))}. ${a} ${s2(l, a, 'surprise évitée', 'surprises évitées')} sur ${SU.length}${S(q.ok)}. ${b ? `Il en reste ${b}${S(q.left)}.` : 'Il n’en reste aucune dans cet exemple.'} ${EX.fr}`;
  if (l === 'en') return `${k} ${s2(l, k, 'question', 'questions')} asked out of ${LG.length}${J(q.on.map((x) => low(LGN.en[x])))}. ${a} ${s2(l, a, 'surprise', 'surprises')} avoided out of ${SU.length}${S(q.ok)}. ${b ? `Still open: ${b}${S(q.left)}.` : 'None is left in this example.'} ${EX.en}`;
  return `الأسئلة المطروحة: ${arM(k)} من ${arM(LG.length)}${J(q.on.map((x) => LGN.ar[x]))}. المفاجآت التي تجنّبها الفريق: ${arF(a)} من ${arF(SU.length)}${S(q.ok)}. ${b ? `المفاجآت الباقية: ${arF(b)}${S(q.left)}.` : 'لا تبقى أي مفاجأة في هذا المثال.'} ${EX.ar}`; };

// ── 4. seven moments, one missing ─────────────────────────────────────────
export const ST = ['appel', 'choix', 'depart', 'chez', 'bord', 'dest', 'remise']; export const ST_DEF = 'remise';
export const AT = [580, 586, 590, 612, 631, 655, 680];
export const GAP = AT.slice(1).map((t, i) => t - AT[i]);
export const heures = (k) => { const i = ST.indexOf(k); const p = i > 0 ? i - 1 : null; const n = i < ST.length - 1 ? i + 1 : null; return { i, before: p === null ? null : AT[i] - AT[p], after: n === null ? null : AT[n] - AT[i], block: p === null || n === null ? null : AT[n] - AT[p], known: ST.length - 1 }; };
export const WAIT = AT[3] - AT[0]; export const TOTAL = AT[6] - AT[0];
export const STN = {
  fr: { appel: 'Appel reçu', choix: 'Véhicule choisi', depart: 'Départ', chez: 'Arrivée chez le patient', bord: 'Patient à bord', dest: 'Arrivée à destination', remise: 'Remise du patient' },
  en: { appel: 'Call received', choix: 'Vehicle chosen', depart: 'Departure', chez: 'Arrival at the patient', bord: 'Patient on board', dest: 'Arrival at destination', remise: 'Handover' },
  ar: { appel: 'استلام المكالمة', choix: 'اختيار السيارة', depart: 'الانطلاق', chez: 'الوصول إلى المريض', bord: 'المريض في السيارة', dest: 'الوصول إلى الوجهة', remise: 'تسليم المريض' },
};
// what each stretch of time was spent on
export const PART = {
  fr: ['pour choisir', 'avant le départ', 'de route', 'chez le patient', 'de route', 'à la porte'],
  en: ['to choose', 'before leaving', 'on the road', 'at the patient’s', 'on the road', 'at the door'],
  ar: ['للاختيار', 'قبل الانطلاق', 'في الطريق', 'عند المريض', 'في الطريق', 'عند الباب'],
};
// the question that has no answer any more, then who notices and when
export const ASK = {
  fr: { appel: ['Depuis combien de temps', 'la famille attend-elle ?'], choix: ['Le temps est-il passé au téléphone', 'ou avant le départ ?'], depart: ['Le départ a-t-il été tardif,', 'ou la route longue ?'], chez: ['Combien de temps', 'l’équipage est-il resté sur place ?'], bord: ['Combien de temps faut-il', 'pour installer ce patient ?'], dest: ['Combien de temps a-t-on attendu', 'à la porte de l’hôpital ?'], remise: ['Qui a reçu le patient,', 'et le véhicule est-il libre ?'] },
  en: { appel: ['How long has the family', 'been waiting?'], choix: ['Was the time spent on the phone', 'or before leaving?'], depart: ['Was the departure late,', 'or the road long?'], chez: ['How long did the crew', 'stay on site?'], bord: ['How long does it take', 'to settle this patient?'], dest: ['How long was the wait', 'at the door of the hospital?'], remise: ['Who received the patient,', 'and is the vehicle free?'] },
  ar: { appel: ['منذ متى', 'تنتظر العائلة؟'], choix: ['هل ضاع الوقت على الهاتف', 'أم قبل الانطلاق؟'], depart: ['هل تأخّر الانطلاق', 'أم طالت الطريق؟'], chez: ['كم بقي الطاقم', 'عند المريض؟'], bord: ['كم يلزم من الوقت', 'ليستقرّ هذا المريض في السيارة؟'], dest: ['كم دام الانتظار', 'عند باب المستشفى؟'], remise: ['من استلم المريض،', 'وهل السيارة متاحة؟'] },
};
export const SEE = {
  fr: { appel: ['La famille, le jour même,', 'quand elle compte depuis son appel.'], choix: ['La personne au téléphone,', 'en relisant la semaine.'], depart: ['L’équipage, le jour où on lui parle', 'd’une route trop longue.'], chez: ['La famille, le lendemain,', 'quand elle demande l’heure exacte.'], bord: ['La personne qui prépare', 'les trajets de la semaine suivante.'], dest: ['La clinique, à la fin du mois,', 'en comparant son registre au vôtre.'], remise: ['La personne au téléphone,', 'dès la demande suivante.'] },
  en: { appel: ['The family, the same day,', 'when they count from their call.'], choix: ['The person at the phone,', 'when reading the week again.'], depart: ['The crew, the day somebody mentions', 'a road that took too long.'], chez: ['The family, the next day,', 'when they ask for the exact time.'], bord: ['The person who prepares', 'the journeys of the next week.'], dest: ['The clinic, at the end of the month,', 'comparing its register with yours.'], remise: ['The person at the phone,', 'as soon as the next request comes.'] },
  ar: { appel: ['العائلة، في اليوم نفسه،', 'حين تحسب الوقت من مكالمتها.'], choix: ['المنسّق،', 'حين يراجع الأسبوع.'], depart: ['الطاقم،', 'يوم يُسأل عن طول الطريق.'], chez: ['العائلة، في اليوم التالي،', 'حين تسأل عن الساعة بالضبط.'], bord: ['من يحضّر', 'رحلات الأسبوع القادم.'], dest: ['العيادة، في آخر الشهر،', 'حين تقارن سجلها بسجلك.'], remise: ['المنسّق،', 'عند أول طلب جديد.'] },
};
const heSay = (l) => (k) => { const q = heures(k); const nm = (i) => STN[l][ST[i]]; const low = (w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1)); const A = ASK[l][k].join(' '); const S = SEE[l][k].join(' '); let mid;
  if (l === 'fr') { mid = q.i === 0 ? `Le compte commence au choix du véhicule et montre ${AT[3] - AT[1]} minutes avant l’arrivée ; la famille en a attendu ${WAIT}.` : q.i === 6 ? `Après l’arrivée à destination, ${q.before} minutes ne sont écrites nulle part, et la lampe reste allumée.` : `Entre « ${low(nm(q.i - 1))} » et « ${low(nm(q.i + 1))} », on lit ${q.block} minutes en un seul bloc. On perd le partage : ${q.before} ${PART.fr[q.i - 1]}, ${q.after} ${PART.fr[q.i]}.`; return `Il manque : ${low(nm(q.i))}. ${mid} Question sans réponse : ${A} Qui s’en aperçoit ? ${S} ${EX.fr}`; }
  if (l === 'en') { mid = q.i === 0 ? `The count starts when the vehicle is chosen and shows ${AT[3] - AT[1]} minutes before the arrival; the family waited ${WAIT}.` : q.i === 6 ? `After the arrival at destination, ${q.before} minutes are written nowhere, and the lamp stays lit.` : `Between “${low(nm(q.i - 1))}” and “${low(nm(q.i + 1))}”, one single block of ${q.block} minutes. The split is lost: ${q.before} ${PART.en[q.i - 1]}, ${q.after} ${PART.en[q.i]}.`; return `Missing: ${low(nm(q.i))}. ${mid} Question without an answer: ${A} Who notices? ${S} ${EX.en}`; }
  mid = q.i === 0 ? `يبدأ الحساب من اختيار السيارة، فيُظهر ${minAr(AT[3] - AT[1])} قبل الوصول، بينما انتظرت العائلة ${minAr(WAIT)}.` : q.i === 6 ? `بعد الوصول إلى الوجهة، ${minAr(q.before)} غير مكتوبة في أي مكان، والمصباح يبقى مضاءً.` : `بين «${nm(q.i - 1)}» و«${nm(q.i + 1)}» كتلة واحدة: ${minAr(q.block)}. وتضيع القسمة: ${minAr(q.before)} ${PART.ar[q.i - 1]}، و${minAr(q.after)} ${PART.ar[q.i]}.`;
  return `الوقت الناقص: ${nm(q.i)}. ${mid} سؤال بلا جواب: ${A} من ينتبه؟ ${S} ${EX.ar}`; };

// ── 5. when the plan breaks ───────────────────────────────────────────────
export const EV = ['net', 'pret', 'adresse', 'service', 'panne', 'etat']; export const EV_DEF = 'net';
export const EN = {
  fr: { net: 'Pas de réseau au sous-sol', pret: 'Le patient n’est pas prêt', adresse: 'L’adresse est fausse', service: 'Le service n’attend pas le patient', panne: 'Le véhicule tombe en panne', etat: 'L’état du patient change en route' },
  en: { net: 'No network in the basement', pret: 'The patient is not ready', adresse: 'The address is wrong', service: 'The service does not expect the patient', panne: 'The vehicle breaks down', etat: 'The patient’s condition changes on the road' },
  ar: { net: 'لا شبكة في الطابق السفلي', pret: 'المريض غير جاهز', adresse: 'العنوان خاطئ', service: 'المصلحة لا تنتظر المريض', panne: 'تعطّل السيارة في الطريق', etat: 'تغيّر حالة المريض في الطريق' },
};
export const SIGN = {
  fr: { net: 'envoi en attente', pret: 'attente comptée', adresse: 'fiche à corriger', service: 'ligne ouverte', panne: 'véhicule de relève', etat: 'appel direct' },
  en: { net: 'waiting to send', pret: 'wait counted', adresse: 'sheet to correct', service: 'line still open', panne: 'relief vehicle', etat: 'direct call' },
  ar: { net: 'إرسال مؤجّل', pret: 'انتظار محسوب', adresse: 'استمارة تُصحَّح', service: 'خط مفتوح', panne: 'سيارة بديلة', etat: 'اتصال مباشر' },
};
// the two ends of the cord in each scene
export const ENDS = {
  fr: { net: ['véhicule', 'bureau'], pret: ['équipage', 'patient'], adresse: ['fiche', 'vraie porte'], service: ['équipage', 'service'], panne: ['véhicule 2', 'destination'], etat: ['équipage', 'secours publics'] },
  en: { net: ['vehicle', 'office'], pret: ['crew', 'patient'], adresse: ['sheet', 'real door'], service: ['crew', 'service'], panne: ['vehicle 2', 'destination'], etat: ['crew', 'public services'] },
  ar: { net: ['السيارة', 'المنسّق'], pret: ['الطاقم', 'المريض'], adresse: ['الاستمارة', 'الباب الصحيح'], service: ['الطاقم', 'المصلحة'], panne: ['السيارة رقم 2', 'الوجهة'], etat: ['الطاقم', 'الطوارئ العمومية'] },
};
// four answers: what the crew does, what the application does, who is told, what is written
export const HEADS = { fr: ['L’équipage', 'L’application', 'Qui est prévenu', 'Ce qui est écrit'], en: ['The crew', 'The application', 'Who is told', 'What is written'], ar: ['الطاقم', 'التطبيق', 'من يُبلَّغ', 'ما يُكتب'] };
export const DO = {
  fr: {
    net: [['continue, et appuie', 'sur « patient remis »', 'comme d’habitude'], ['garde l’heure du geste,', 'l’envoie au retour', 'du réseau'], ['le bureau, qui lit', 'l’heure du dernier', 'contact'], ['l’heure du geste', 'et l’heure de l’envoi,', 'séparées']],
    pret: [['attend, et choisit', 'la raison d’un appui', ''], ['compte l’attente,', 'et montre le trajet', 'suivant qui glisse'], ['le bureau, puis', 'le patient du trajet', 'suivant'], ['la raison, le début', 'et la fin', 'de l’attente']],
    adresse: [['s’arrête, puis appelle', 'la personne notée', 'sur la fiche'], ['ouvre la fiche :', 'le repère et', 'le numéro à appeler'], ['le bureau, qui', 'corrige la fiche', 'pour la prochaine fois'], ['l’ancienne adresse,', 'la nouvelle, et', 'qui l’a corrigée']],
    service: [['reste avec le patient,', 'et demande un nom', ''], ['garde la ligne ouverte :', 'pas de remise sans', 'nom ni heure'], ['le bureau, puis', 'la personne qui a fait', 'la demande'], ['l’heure d’arrivée,', 'l’heure de remise,', 'et qui a reçu']],
    panne: [['reste avec le patient,', 'et appelle le bureau', ''], ['liste les véhicules', 'qui conviennent, avec', 'leurs minutes'], ['la famille, et', 'le service attendu', 'à l’arrivée'], ['le lieu, l’heure,', 'le véhicule de relève,', 'et qui l’a choisi']],
    etat: [['suit sa propre formation,', 'et appelle les secours', 'publics'], ['donne le bouton d’appel', 'et la position,', 'aucun conseil'], ['les secours publics,', 'puis le bureau', ''], ['l’heure signalée', 'par l’équipage, et', 'l’heure de l’appel']],
  },
  en: {
    net: [['carries on, and presses', '“patient handed over”', 'as usual'], ['keeps the time of', 'the press, sends it when', 'the network is back'], ['the office, which reads', 'the time of the last', 'contact'], ['the time of the press', 'and the time of sending,', 'kept apart']],
    pret: [['waits, and picks', 'the reason in one press', ''], ['counts the wait,', 'and shows the next', 'journey slipping'], ['the office, then', 'the patient of the', 'next journey'], ['the reason, the start', 'and the end', 'of the wait']],
    adresse: [['stops, then calls', 'the person named', 'on the sheet'], ['opens the sheet:', 'the landmark and', 'the number to call'], ['the office, which', 'corrects the sheet', 'for next time'], ['the old address,', 'the new one, and', 'who corrected it']],
    service: [['stays with the patient,', 'and asks for a name', ''], ['keeps the line open:', 'no handover without', 'a name and a time'], ['the office, then', 'the person who made', 'the request'], ['the time of arrival,', 'the time of handover,', 'and who received']],
    panne: [['stays with the patient,', 'and calls the office', ''], ['lists the vehicles', 'that suit, with', 'their minutes'], ['the family, and', 'the service expected', 'on arrival'], ['the place, the time,', 'the relief vehicle,', 'and who chose it']],
    etat: [['follows its own training,', 'and calls the public', 'emergency services'], ['gives the call button', 'and the position,', 'no advice'], ['the public emergency', 'services, then', 'the office'], ['the time reported', 'by the crew, and', 'the time of the call']],
  },
  ar: {
    net: [['يواصل عمله، ويضغط', 'على «سُلّم المريض»', 'كالعادة'], ['يحفظ ساعة الضغط،', 'ويرسلها حين', 'تعود الشبكة'], ['المنسّق، الذي يقرأ', 'ساعة آخر', 'اتصال'], ['ساعة الضغط', 'وساعة الإرسال،', 'كل واحدة على حدة']],
    pret: [['ينتظر، ويختار', 'السبب بضغطة واحدة', ''], ['يحسب الانتظار،', 'ويُظهر الرحلة', 'التالية التي تتأخر'], ['المنسّق، ثم', 'مريض الرحلة', 'التالية'], ['السبب، وبداية', 'الانتظار', 'ونهايته']],
    adresse: [['يتوقف، ثم يتصل', 'بالشخص المكتوب', 'في الاستمارة'], ['يفتح الاستمارة:', 'المَعلم،', 'والرقم المطلوب'], ['المنسّق، الذي', 'يصحّح الاستمارة', 'للمرة القادمة'], ['العنوان القديم،', 'والجديد،', 'ومن صحّحه']],
    service: [['يبقى مع المريض،', 'ويطلب اسماً', ''], ['يُبقي الخط مفتوحاً:', 'لا تسليم بلا', 'اسم وساعة'], ['المنسّق، ثم', 'الشخص الذي قدّم', 'الطلب'], ['ساعة الوصول،', 'وساعة التسليم،', 'ومن استلم']],
    panne: [['يبقى مع المريض،', 'ويتصل بالمنسّق', ''], ['يعرض السيارات', 'المناسبة،', 'مع دقائقها'], ['العائلة،', 'والمصلحة المنتظَرة', 'عند الوصول'], ['المكان، والساعة،', 'والسيارة البديلة،', 'ومن اختارها']],
    etat: [['يتبع تكوينه الخاص،', 'ويتصل بمصالح', 'الطوارئ العمومية'], ['يعطي زر الاتصال', 'والموقع،', 'ولا يعطي نصيحة'], ['مصالح الطوارئ', 'العمومية، ثم', 'المنسّق'], ['الساعة التي بلّغ عنها', 'الطاقم،', 'وساعة الاتصال']],
  },
};
const evSay = (l) => (k) => { const J = (i) => DO[l][k][i].filter(Boolean).join(' '); const H = HEADS[l];
  return `${EN[l][k]}. ${[0, 1, 2, 3].map((i) => `${H[i]}${col(l)} ${J(i)}.`).join(' ')} ${EX[l]}`; };

// ── lists for the captions and the alternative texts ──────────────────────
const upTo = (n) => Object.fromEntries(LG.slice(0, n).map((k) => [k, true]));
export const listProche = (l) => RQ.map((k) => { const r = proche(k); return `${RN[l][k]}${col(l)} ${r.near.n} / ${r.first.n} / ${r.more} / ${r.count}`; }).join(semi(l));
export const listMarge = (l) => span(MA.min, MA.max, MA.step).map((m) => { const q = marge(m); return `${m}${col(l)} ${q.placed} / ${q.late} / ${q.wait}`; }).join(semi(l));
export const listFiche = (l) => span(0, LG.length).map((n) => `${n}${col(l)} ${fiche(upTo(n)).ok.length}`).join(semi(l));
export const listHeures = (l) => ST.map((k, i) => `${STN[l][k]} ${clock(l, AT[i])}`).join(semi(l));
export const listImprevu = (l) => EV.map((k) => `${EN[l][k]}${col(l)} ${SIGN[l][k]}`).join(semi(l));

// ── reader controls ───────────────────────────────────────────────────────
const C0 = {
  fr: {
    proche: { label: 'La demande', options: RN.fr, say: prSay('fr') },
    marge: { label: 'Marge entre deux trajets', format: (n) => `${n} min`, say: maSay('fr') },
    fiche: { label: 'La fiche demande', options: LGN.fr, say: fiSay('fr') },
    heures: { label: 'L’heure qui manque', options: STN.fr, say: heSay('fr') },
    imprevu: { label: 'Ce qui arrive', options: EN.fr, say: evSay('fr') },
  },
  en: {
    proche: { label: 'The request', options: RN.en, say: prSay('en') },
    marge: { label: 'Margin between two journeys', format: (n) => `${n} min`, say: maSay('en') },
    fiche: { label: 'The sheet asks for', options: LGN.en, say: fiSay('en') },
    heures: { label: 'The missing time', options: STN.en, say: heSay('en') },
    imprevu: { label: 'What happens', options: EN.en, say: evSay('en') },
  },
  ar: {
    proche: { label: 'الطلب', options: RN.ar, say: prSay('ar') },
    marge: { label: 'الهامش بين رحلتين', format: (n) => `${n} د`, say: maSay('ar') },
    fiche: { label: 'الاستمارة تسأل عن', options: LGN.ar, say: fiSay('ar') },
    heures: { label: 'الوقت الناقص', options: STN.ar, say: heSay('ar') },
    imprevu: { label: 'ما يحدث', options: EN.ar, say: evSay('ar') },
  },
};
export const CONTROLS = { ...C0, fr: typo(C0.fr) };

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Transport sanitaire · Régulation · 2027', title: ['Logiciel', 'ambulance'], titleSize: 138, subtitle: ['La ligne reste ouverte', 'jusqu’à la remise du patient.'] },
    proche: { l: 'fr', title: 'Le plus proche n’est pas toujours le bon', header: `Six véhicules, une demande, il est ${clock('fr', NOW)}`, alt: `Un standard téléphonique ancien. À gauche, le ticket de la demande ; à droite, six véhicules avec leurs minutes de route, leur matériel, leur équipage et leur état. Un cordon bleu relie la demande au premier véhicule qui convient ; un cordon rouge débranché montre le plus proche quand il ne convient pas. Demande, puis véhicule le plus proche / premier qui convient / minutes de plus / nombre de véhicules qui conviennent · ${listProche('fr')}. Exemple construit.`, gear: { seat: 'siège', stretcher: 'brancard', ramp: 'rampe', chair: 'chaise portoire' }, ticket: { dialyse: ['Dialyse,', 'patient', 'assis'], transfert: ['Transfert', 'entre deux', 'cliniques,', 'couché'], etage: ['4e étage,', 'sans', 'ascenseur'], fauteuil: ['Reste', 'dans son', 'fauteuil', 'roulant'], sport: ['Poste', 'sur un', 'match'] }, min: 'min', near: 'le plus proche', pick: 'proposé', ok: 'convient', wait: 'convient, mais pas libre', short: { stretcher: 'sans brancard', ramp: 'sans rampe', chair: 'sans chaise portoire', seat: 'sans siège' }, crew: (n) => `équipage de ${n}`, box: ['minutes de plus', 'conviennent sur 6'], foot: 'Une tige dessinée = une personne dans l’équipage.' },
    marge: { l: 'fr', title: 'La journée d’un véhicule', header: `Douze trajets demandés, de ${clock('fr', DAY[0])} à ${clock('fr', DAY[1])}`, alt: `Douze lignes d’un standard, une par trajet demandé. Un cordon relie l’heure prévue à l’heure réelle ; plus le patient attend, plus le cordon pend. Un trajet sans place garde son cordon débranché. Marge en minutes, puis trajets placés / trajets en retard / minutes d’attente · ${listMarge('fr')}. Exemple construit.`, unit: (n) => [n < 2 ? 'minute' : 'minutes', 'entre deux trajets'], head: ['prévu', 'réel', 'attente', 'retard en route (min)'], min: 'min', none: 'pas de place ce jour-là', zero: 'rien', box: ['trajets placés', 'en retard', 'minutes attendues'], foot: 'Deux équipages se relaient dans la journée.' },
    fiche: { l: 'fr', title: 'Six questions, six surprises', header: 'Une lampe allumée : la surprise attend sur place', alt: `À gauche, les six questions de la fiche ; à droite, six surprises possibles sur place. Chaque question posée branche un cordon vers les surprises qu’elle aide à éviter. La lampe s’éteint quand tous les cordons d’une surprise sont branchés. Questions ajoutées dans l’ordre, puis surprises évitées · ${listFiche('fr')}. Exemple construit.`, lab: { etage: ['étage', 'et ascenseur'], position: ['marche, assis', 'ou couché'], materiel: ['matériel', 'signalé'], repere: ['lieu', 'et repère'], contact: ['personne', 'à appeler'], service: ['service', 'qui reçoit'] }, yes: 'évitée', no: 'reste', box: ['surprises évitées', 'surprises qui restent'], foot: 'Le matériel est signalé par la famille ou la clinique.' },
    heures: { l: 'fr', title: 'Sept heures à noter, une qui manque', header: `Une mission de ${TOTAL} minutes, de l’appel à la remise`, alt: `Sept prises l’une sous l’autre, une par moment de la mission, reliées par un cordon. La prise du moment qui manque est vide, et le cordon saute par-dessus. ${listHeures('fr')}. Exemple construit.`, lab: { appel: ['appel', 'reçu'], choix: ['véhicule', 'choisi'], depart: ['départ'], chez: ['arrivée chez', 'le patient'], bord: ['patient', 'à bord'], dest: ['arrivée à', 'destination'], remise: ['remise', 'du patient'] }, min: 'min', block: 'en un bloc', lost: 'début inconnu', end: 'fin inconnue', no: 'non noté', ask: 'Question sans réponse', see: 'Qui s’en aperçoit', foot: 'Un appui par moment, et la ligne se ferme à la remise.' },
    imprevu: { l: 'fr', title: 'Quand un imprévu arrive', header: 'Un imprévu, quatre réponses écrites d’avance', alt: `Un panneau de standard avec un cordon entre deux prises, et quatre tickets au-dessous : ce que fait l’équipage, ce que fait l’application, qui est prévenu, ce qui est écrit. Selon l’imprévu, le cordon change, et un mot le dit. Imprévu, puis signe · ${listImprevu('fr')}. Exemple construit.`, foot: 'L’application ne donne aucun conseil médical.' },
  },
  en: {
    cover: { eyebrow: 'Patient transport · Dispatch · 2027', title: ['Ambulance', 'software'], titleSize: 138, subtitle: ['The line stays open', 'until the patient handover.'] },
    proche: { l: 'en', title: 'The nearest is not always the right one', header: `Six vehicles, one request, it is ${clock('en', NOW)}`, alt: `An old telephone switchboard. On the left, the ticket of the request; on the right, six vehicles with their minutes of road, their equipment, their crew and their state. A blue cord joins the request to the first vehicle that suits; an unplugged red cord shows the nearest one when it does not suit. Request, then nearest vehicle / first that suits / minutes more / number of vehicles that suit · ${listProche('en')}. Constructed example.`, gear: { seat: 'seat', stretcher: 'stretcher', ramp: 'ramp', chair: 'carrying chair' }, ticket: { dialyse: ['Dialysis,', 'seated', 'patient'], transfert: ['Lying', 'transfer,', 'clinic to', 'clinic'], etage: ['4th floor,', 'no lift'], fauteuil: ['Stays', 'in their', 'wheelchair'], sport: ['Stand-by', 'at a', 'match'] }, min: 'min', near: 'the nearest', pick: 'proposed', ok: 'suits', wait: 'suits, but not free', short: { stretcher: 'no stretcher', ramp: 'no ramp', chair: 'no carrying chair', seat: 'no seat' }, crew: (n) => `crew of ${n}`, box: ['minutes more', 'suit out of 6'], foot: 'One drawn peg = one person in the crew.' },
    marge: { l: 'en', title: 'The day of one vehicle', header: `Twelve journeys asked for, from ${clock('en', DAY[0])} to ${clock('en', DAY[1])}`, alt: `Twelve lines of a switchboard, one per journey asked for. A cord joins the planned time to the real time; the longer the patient waits, the lower the cord hangs. A journey without a place keeps its cord unplugged. Margin in minutes, then journeys placed / journeys late / minutes waited · ${listMarge('en')}. Constructed example.`, unit: (n) => [n === 1 ? 'minute' : 'minutes', 'between two journeys'], head: ['planned', 'real', 'wait', 'delay on the way (min)'], min: 'min', none: 'no place that day', zero: 'none', box: ['journeys placed', 'start late', 'minutes waited'], foot: 'Two crews take turns during the day.' },
    fiche: { l: 'en', title: 'Six questions, six surprises', header: 'A lit lamp: the surprise is waiting on site', alt: `On the left, the six questions of the sheet; on the right, six possible surprises on site. Each question asked plugs a cord towards the surprises that it helps to avoid. The lamp goes out when all the cords of a surprise are plugged in. Questions added in order, then surprises avoided · ${listFiche('en')}. Constructed example.`, lab: { etage: ['floor', 'and lift'], position: ['walks, sits', 'or lies'], materiel: ['equipment', 'reported'], repere: ['place and', 'landmark'], contact: ['person', 'to call'], service: ['service that', 'receives'] }, yes: 'avoided', no: 'remains', box: ['surprises avoided', 'surprises that remain'], foot: 'Equipment is reported by the family or the clinic.' },
    heures: { l: 'en', title: 'Seven times to note, one missing', header: `A mission of ${TOTAL} minutes, from the call to the handover`, alt: `Seven jacks one below the other, one per moment of the mission, joined by a cord. The jack of the missing moment is empty, and the cord jumps over it. ${listHeures('en')}. Constructed example.`, lab: { appel: ['call', 'received'], choix: ['vehicle', 'chosen'], depart: ['departure'], chez: ['arrival at', 'the patient'], bord: ['patient', 'on board'], dest: ['arrival at', 'destination'], remise: ['handover'] }, min: 'min', block: 'in one block', lost: 'start unknown', end: 'end unknown', no: 'not noted', ask: 'Question without an answer', see: 'Who notices', foot: 'One press per moment; the line closes at the handover.' },
    imprevu: { l: 'en', title: 'When something unexpected happens', header: 'One event, four answers written in advance', alt: `A switchboard panel with a cord between two jacks, and four tickets below: what the crew does, what the application does, who is told, what is written. Depending on the event, the cord changes, and a word says so. Event, then sign · ${listImprevu('en')}. Constructed example.`, foot: 'The application gives no medical advice.' },
  },
  ar: {
    cover: { eyebrow: 'النقل الصحي · تنسيق الطلبات · 2027', title: ['برنامج إدارة', 'سيارات الإسعاف'], titleSize: 104, subtitle: ['يبقى الخط مفتوحاً', 'إلى أن يُسلَّم المريض.'] },
    proche: { l: 'ar', title: 'الأقرب ليست دائماً المناسبة', header: `ست سيارات وطلب واحد، على الساعة ${clock('ar', NOW)}`, alt: `بدّالة هاتف قديمة. من جهة بطاقة الطلب، ومن الجهة الأخرى ست سيارات إسعاف مع دقائق الطريق والتجهيزات والطاقم والحالة. سلك أزرق يربط الطلب بأول سيارة مناسبة، وسلك أحمر منزوع يدل على الأقرب حين لا تناسب. الطلب، ثم السيارة الأقرب / أول سيارة مناسبة / الدقائق الزائدة / عدد السيارات المناسبة · ${listProche('ar')}. مثال مركّب.`, gear: { seat: 'مقعد', stretcher: 'نقّالة', ramp: 'منحدر', chair: 'كرسي حمل' }, ticket: { dialyse: ['غسيل كلى،', 'مريض', 'جالس'], transfert: ['نقل بين', 'عيادتين،', 'مريض', 'مستلقٍ'], etage: ['الطابق', 'الرابع،', 'بلا مصعد'], fauteuil: ['يبقى', 'في كرسيه', 'المتحرك'], sport: ['مناوبة', 'في مباراة'] }, min: 'د', near: 'الأقرب', pick: 'مقترحة', ok: 'مناسبة', wait: 'مناسبة، لكنها غير متاحة', short: { stretcher: 'لا نقّالة', ramp: 'لا منحدر', chair: 'لا كرسي حمل', seat: 'لا مقعد' }, crew: (n) => (n === 2 ? 'طاقم من شخصين' : `طاقم من ${n}`), box: ['دقائق زائدة', 'مناسبة من 6'], foot: 'كل وتد مرسوم يمثّل شخصاً واحداً من الطاقم.' },
    marge: { l: 'ar', title: 'يوم سيارة إسعاف واحدة', header: `اثنتا عشرة رحلة مطلوبة، من ${clock('ar', DAY[0])} إلى ${clock('ar', DAY[1])}`, alt: `اثنا عشر خطاً في بدّالة، خط لكل رحلة مطلوبة. سلك يربط الساعة المقرّرة بالساعة الفعلية، وكلما طال انتظار المريض تدلّى السلك أكثر. والرحلة التي لا مكان لها يبقى سلكها منزوعاً. الهامش بالدقائق، ثم الرحلات الموضوعة / الرحلات المتأخرة / دقائق الانتظار · ${listMarge('ar')}. مثال مركّب.`, unit: (n) => [n === 5 || n === 10 ? 'دقائق' : 'دقيقة', 'بين رحلتين'], head: ['المقرّر', 'الفعلي', 'الانتظار', 'التأخر في الطريق (د)'], min: 'د', none: 'لا مكان لها في ذلك اليوم', zero: 'لا شيء', box: ['رحلات لها مكان', 'تبدأ متأخرة', 'دقائق انتظار'], foot: 'طاقمان يتناوبان خلال اليوم.' },
    fiche: { l: 'ar', title: 'ستة أسئلة وست مفاجآت', header: 'المصباح المضاء: المفاجأة تنتظر في المكان', alt: `من جهة أسئلة الاستمارة الستة، ومن الجهة الأخرى ست مفاجآت ممكنة في المكان. كل سؤال يُطرح يوصل سلكاً إلى المفاجآت التي يساعد على تجنّبها. ينطفئ المصباح حين توصَل كل أسلاك المفاجأة. الأسئلة المضافة بالترتيب، ثم المفاجآت التي أمكن تجنّبها · ${listFiche('ar')}. مثال مركّب.`, lab: { etage: ['الطابق', 'والمصعد'], position: ['يمشي أو جالس', 'أو مستلقٍ'], materiel: ['التجهيزات', 'المبلَّغ عنها'], repere: ['المكان', 'والمَعلم'], contact: ['الشخص', 'المطلوب'], service: ['المصلحة', 'المستقبِلة'] }, yes: 'أمكن تجنّبها', no: 'باقية', box: ['مفاجآت أمكن تجنّبها', 'مفاجآت باقية'], foot: 'العائلة أو العيادة هي التي تبلّغ عن التجهيزات.' },
    heures: { l: 'ar', title: 'سبعة أوقات تُسجَّل، وواحد ناقص', header: `مهمة من ${TOTAL} دقيقة، من المكالمة إلى التسليم`, alt: `سبعة مقابس، واحد تحت الآخر، مقبس لكل لحظة من المهمة، يربط بينها سلك. مقبس اللحظة الناقصة فارغ، والسلك يقفز فوقه. ${listHeures('ar')}. مثال مركّب.`, lab: { appel: ['استلام', 'المكالمة'], choix: ['اختيار', 'السيارة'], depart: ['الانطلاق'], chez: ['الوصول', 'إلى المريض'], bord: ['المريض', 'في السيارة'], dest: ['الوصول', 'إلى الوجهة'], remise: ['تسليم', 'المريض'] }, min: 'د', block: 'كتلة واحدة', lost: 'البداية مجهولة', end: 'النهاية مجهولة', no: 'غير مسجَّل', ask: 'سؤال بلا جواب', see: 'من ينتبه', foot: 'ضغطة لكل لحظة، ويُغلق الخط عند التسليم.' },
    imprevu: { l: 'ar', title: 'حين يقع أمر غير متوقَّع', header: 'حدث واحد، وأربعة أجوبة مكتوبة مسبقاً', alt: `لوحة بدّالة فيها سلك بين مقبسين، وتحتها أربع بطاقات: ما يفعله الطاقم، وما يفعله التطبيق، ومن يُبلَّغ، وما يُكتب. بحسب الحدث يتغيّر السلك، وكلمة تقول ذلك. الحدث، ثم العلامة · ${listImprevu('ar')}. مثال مركّب.`, foot: 'التطبيق لا يعطي أي نصيحة طبية.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
