// Data, arithmetic and words of the figures of sables.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The family, the circuit, the region, the office hours, the weights, the connection and all counts are
// constructed examples; the length of the day is computed. The figures, the sentences under them, the captions and the check script
// all use the functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
export const nf = (l, v) => { const [a, b] = String(v).split('.'); const g = a.replace(/\B(?=(\d{3})+(?!\d))/g, l === 'fr' ? '\u00a0' : ','); return b ? `${g}${l === 'fr' ? ',' : '.'}${b}` : g; };
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; const f = nf('ar', n); return !Number.isInteger(n) || n === 0 ? `${f} ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${f} ${few}` : r >= 11 ? `${f} ${many}` : `${f} ${sg}`; };
const N = '\u00a0'; const rd = (v, d = 1) => Math.round(v * 10 ** d + 1e-9) / 10 ** d;
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':'); const sep = (l) => (l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
// durations
const hAr = (n) => arN(n, 'ساعة', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة'); const mAr = (n) => arN(n, 'دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة'); const sAr = (n) => arN(n, 'ثانية', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية');
export const dur = (l, min) => { const h = Math.floor(min / 60); const m = min % 60; if (l === 'ar') return h && m ? `${hAr(h)} و${mAr(m)}` : h ? hAr(h) : mAr(m); if (!h) return `${m} min`; return m ? (l === 'fr' ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h ${m} min`) : `${h} h`; };
// the same after a verb or a preposition that asks for the other case in Arabic
export const durG = (l, min) => (l === 'ar' ? dur(l, min).replace('ساعتان', 'ساعتين').replace('دقيقتان', 'دقيقتين') : dur(l, min));

// ── 1. eight questions ────────────────────────────────────────────────────
export const QU = ['da', 'in', 'rv', 'ef', 'gr', 'sa', 'an', 'qu']; export const NQ = QU.length; export const PER = 2;
export const QU_DEF = { da: false, in: false, rv: false, ef: false, gr: false, sa: true, an: false, qu: true };
export const bocal = (s) => { const on = QU.filter((k) => s[k]); const open = QU.filter((k) => !s[k]); const msg = Math.ceil(open.length / PER); return { on, open, n: on.length, left: open.length, msg, days: msg + 1 }; };
export const ASK = {
  fr: { da: 'les prochains départs', in: 'ce que le prix comprend, et ne comprend pas', rv: 'le lieu et l’heure du rendez-vous', ef: 'l’effort demandé et l’âge', gr: 'la taille du groupe et les langues', sa: 'la saison et ce qu’il faut emporter', an: 'comment annuler ou reporter', qu: 'qui accompagne, et comment joindre cette personne' },
  en: { da: 'the next departures', in: 'what the price includes, and what it leaves out', rv: 'the meeting point and the hour', ef: 'the physical effort and the age', gr: 'the size of the group and the languages', sa: 'the season and what to bring', an: 'how to cancel or postpone', qu: 'who comes along, and how to reach them' },
  ar: { da: 'مواعيد الانطلاق القادمة', in: 'ما يشمله السعر وما لا يشمله', rv: 'مكان اللقاء وساعته', ef: 'الجهد المطلوب والسن', gr: 'حجم المجموعة واللغات', sa: 'الموسم وما يجب حمله', an: 'كيف نلغي أو نؤجّل', qu: 'من يرافقنا وكيف نتصل به' },
};
const qAr = (n) => arN(n, 'سؤال', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً'); const msgAr = (n) => arN(n, 'رسالة', 'رسالة واحدة', 'رسالتان', 'رسائل', 'رسالة'); export const dayAr = (n) => arN(n, 'يوم', 'يوم واحد', 'يومان', 'أيام', 'يوماً');
const quSay = (l) => (s) => { const q = bocal(s); const x = q.open[0];
  if (l === 'fr') return `${q.n} ${s2(l, q.n, 'question a sa réponse', 'questions ont leur réponse')} sur la page, sur ${NQ}. ${q.left ? `${s2(l, q.left, 'Reste ouverte', 'Restent ouvertes')} : ${q.left}, dont ${ASK.fr[x]}. ` : 'Aucune ne reste ouverte : 0. '}À ${PER} questions au plus par message, cela fait ${q.msg} ${s2(l, q.msg, 'message', 'messages')} et ${q.days} ${s2(l, q.days, 'jour', 'jours')} avant la décision. ${EX.fr}`;
  if (l === 'en') return `${q.n} ${s2(l, q.n, 'question has its answer', 'questions have their answer')} on the page, out of ${NQ}. ${q.left ? `Still open: ${q.left}, among them ${ASK.en[x]}. ` : 'None is left open: 0. '}At ${PER} questions at most per message, that makes ${q.msg} ${s2(l, q.msg, 'message', 'messages')} and ${q.days} ${s2(l, q.days, 'day', 'days')} before the decision. ${EX.en}`;
  return `الأسئلة التي لها جواب على الصفحة: ${q.n} من ${NQ}. ${q.left ? `ما بقي مفتوحاً: ${q.left}، ومنه ${ASK.ar[x]}. ` : 'لم يبق سؤال مفتوح: 0. '}بسؤالين على الأكثر في كل رسالة، الرسائل: ${q.msg}، والأيام قبل القرار: ${q.days}. ${EX.ar}`; };

// ── 2. the length of the day ──────────────────────────────────────────────
// NOAA: declination of the sun from the fractional year, then the hour angle of a sunrise at 0.833 degree below the horizon
export const LAT = { alger: 36.75, djanet: 24.55 }; export const PLACES = Object.keys(LAT); export const ROAD = 4; export const VISIT = 6; export const MEAL = 1; export const PROG = ROAD + VISIT + MEAL; export const MO = { min: 1, max: 12, step: 1, def: 11 };
const ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; const RAD = Math.PI / 180;
export const decl = (m) => { const n = 21 + ML.slice(0, m - 1).reduce((a, b) => a + b, 0); const g = ((2 * Math.PI) / 365) * (n - 1); return 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g); };
export const rawDay = (m, lat) => { const d = decl(m); const p = lat * RAD; return (Math.acos((Math.sin(-0.833 * RAD) - Math.sin(p) * Math.sin(d)) / (Math.cos(p) * Math.cos(d))) / RAD / 15) * 2 * 60; };
export const noon = (m, lat) => 90 - Math.abs(lat - decl(m) / RAD);
export const jour = (m) => Object.fromEntries(PLACES.map((k) => { const day = Math.round(rawDay(m, LAT[k]) / 5) * 5; return [k, { day, rest: day - PROG * 60, up: noon(m, LAT[k]) }]; }));
export const MN = { fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ar: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] };
export const PN = { fr: { alger: 'Alger', djanet: 'Djanet' }, en: { alger: 'Algiers', djanet: 'Djanet' }, ar: { alger: 'الجزائر العاصمة', djanet: 'جانت' } };
export const day21 = (l, m) => (l === 'en' ? `21 ${MN.en[m - 1]}` : `21 ${MN[l][m - 1]}`);
const restSay = { fr: (r) => (r < 0 ? `il manque ${dur('fr', -r)}` : `il reste ${dur('fr', r)}`), en: (r) => (r < 0 ? `${dur('en', -r)} missing` : `${dur('en', r)} to spare`), ar: (r) => (r < 0 ? `تنقص ${dur('ar', -r)}` : `تبقى ${dur('ar', r)}`) };
export const restOf = (l, r) => restSay[l](r);
const joSay = (l) => (m) => { const q = jour(m); const a = q.alger; const d = q.djanet;
  if (l === 'fr') return `Le ${day21(l, m)}, le jour dure ${dur(l, a.day)} à Alger et ${dur(l, d.day)} à Djanet. Pour un programme de ${PROG} h, ${restOf(l, a.rest)} à Alger, et ${restOf(l, d.rest)} à Djanet. Durées calculées, arrondies à 5 minutes ; programme construit pour l’exemple.`;
  if (l === 'en') return `On ${day21(l, m)}, the day lasts ${dur(l, a.day)} in Algiers and ${dur(l, d.day)} in Djanet. For a programme of ${PROG} h: ${restOf(l, a.rest)} in Algiers, ${restOf(l, d.rest)} in Djanet. Lengths computed, rounded to 5 minutes; programme constructed for the example.`;
  return `في ${day21(l, m)}، طول النهار ${dur(l, a.day)} في الجزائر العاصمة، و${dur(l, d.day)} في جانت. ولبرنامج من ${PROG} ساعة، ${restOf(l, a.rest)} في الجزائر العاصمة، و${restOf(l, d.rest)} في جانت. المدد محسوبة ومقرّبة إلى 5 دقائق، والبرنامج مركّب للمثال.`; };

// ── 3. five stops, four orders ────────────────────────────────────────────
export const ROADS = { PR: 40, PG: 90, PO: 150, PV: 70, RG: 60, RO: 130, RV: 90, GO: 80, GV: 75, OV: 95 }; export const STOPS = ['P', 'R', 'G', 'O', 'V']; export const TOTAL = 16 * 60; export const DAYS = 2; export const HDAY = 8;
export const road = (a, b) => ROADS[a + b] ?? ROADS[b + a];
export const OR_OPT = ['depliant', 'loin', 'proche', 'boucle']; export const OR_DEF = 'depliant'; export const ORDER = { depliant: 'GVRO', loin: 'ORGV', proche: 'RGVO', boucle: 'RGOV' };
export const lenOf = (o) => { const q = `P${o}P`; return span(0, 4).reduce((t, i) => t + road(q[i], q[i + 1]), 0); };
const perm = (s) => (s.length < 2 ? [s] : [...s].flatMap((x, i) => perm(s.slice(0, i) + s.slice(i + 1)).map((y) => x + y)));
export const ALL24 = perm('RGOV').map((o) => [o, lenOf(o)]).sort((a, b) => a[1] - b[1]); export const BEST = ALL24[0][1]; export const WORST = ALL24[ALL24.length - 1][1];
export const trace = (k) => { const o = ORDER[k]; const min = lenOf(o); return { o, path: `P${o}P`, min, left: TOTAL - min, more: min - BEST }; };
export const SN = { fr: { P: 'le port', R: 'les ruines', G: 'les gorges', O: 'l’oasis', V: 'le village' }, en: { P: 'the port', R: 'the ruins', G: 'the gorge', O: 'the oasis', V: 'the village' }, ar: { P: 'الميناء', R: 'الآثار', G: 'الشعاب', O: 'الواحة', V: 'القرية' } };
export const ON = { fr: { depliant: 'L’ordre du dépliant', loin: 'Le plus loin d’abord', proche: 'Toujours le plus près', boucle: 'La boucle' }, en: { depliant: 'The order of the leaflet', loin: 'The farthest first', proche: 'Always the nearest', boucle: 'The loop' }, ar: { depliant: 'ترتيب المطوية', loin: 'الأبعد أولاً', proche: 'الأقرب دائماً', boucle: 'الحلقة' } };
const orSay = (l) => (k) => { const q = trace(k); const p = [...q.path].map((x) => SN[l][x]).join(sep(l));
  if (l === 'fr') return `${ON.fr[k]} : ${p}. Route : ${dur(l, q.min)}. Sur ${DAYS} jours de ${HDAY} h, soit ${TOTAL / 60} h, il reste ${dur(l, q.left)} pour visiter. ${q.more ? `C’est ${dur(l, q.more)} de route de plus que la meilleure des ${ALL24.length} suites possibles.` : `C’est la plus courte des ${ALL24.length} suites possibles : 0 min de trop.`} ${EX.fr}`;
  if (l === 'en') return `${ON.en[k]}: ${p}. Road: ${dur(l, q.min)}. Out of ${DAYS} days of ${HDAY} h, that is ${TOTAL / 60} h, ${dur(l, q.left)} are left for the visits. ${q.more ? `That is ${dur(l, q.more)} more road than the best of the ${ALL24.length} possible orders.` : `It is the shortest of the ${ALL24.length} possible orders: 0 min too many.`} ${EX.en}`;
  return `${ON.ar[k]}: ${p}. الطريق: ${dur(l, q.min)}. من يومين في كل منهما ${hAr(HDAY)}، أي ${hAr(TOTAL / 60)}، تبقى للزيارات ${dur(l, q.left)}. ${q.more ? `الطريق أطول من أفضل ترتيب بين ${ALL24.length} ترتيباً ممكناً، والفرق ${dur(l, q.more)}.` : `هذا أقصر ترتيب بين ${ALL24.length} ترتيباً ممكناً، والزيادة 0 دقيقة.`} ${EX.ar}`; };

// ── 4. their evening, your office ─────────────────────────────────────────
export const UTC = { paris: 1, londres: 0, montreal: -5, dubai: 4, tokyo: 9, alger: 1 }; export const CI_OPT = Object.keys(UTC); export const CI_DEF = 'montreal'; export const EVE = [18, 23]; export const OFFICE = [9, 17];
export const soiree = (k) => { const s = 1 - UTC[k]; const a = EVE[0] + s; const b = EVE[1] + s; const next = a >= 24; const common = Math.max(0, Math.min(b, OFFICE[1]) - Math.max(a, OFFICE[0])); const end = b % 24; const wait = common ? 0 : ((OFFICE[0] - end) + 24) % 24; return { a: a % 24, b: end, next, common, wait, from: Math.max(a, OFFICE[0]), to: Math.min(b, OFFICE[1]), alone: EVE[1] - EVE[0] - common }; };
export const CN = { fr: { paris: 'Paris', londres: 'Londres', montreal: 'Montréal', dubai: 'Dubaï', tokyo: 'Tokyo', alger: 'Alger' }, en: { paris: 'Paris', londres: 'London', montreal: 'Montreal', dubai: 'Dubai', tokyo: 'Tokyo', alger: 'Algiers' }, ar: { paris: 'باريس', londres: 'لندن', montreal: 'مونتريال', dubai: 'دبي', tokyo: 'طوكيو', alger: 'الجزائر العاصمة' } };
export const clock = (l, h) => (l === 'fr' ? `${h} h` : `${h}:00`);
const hG = (n) => hAr(n).replace('ساعتان', 'ساعتين');
const ciSay = (l) => (k) => { const q = soiree(k); const c = (h) => clock(l, h); const nm = CN[l][k];
  if (l === 'fr') return `On écrit ${k === 'alger' ? 'd’Alger' : `de ${nm}`} entre ${c(EVE[0])} et ${c(EVE[1])}, heure de là-bas. À Alger, il est entre ${c(q.a)} et ${c(q.b)}${q.next ? ', le lendemain' : ''}. Heures communes avec le bureau, ouvert de ${c(OFFICE[0])} à ${c(OFFICE[1])} : ${q.common}. ${q.common ? `Elles vont de ${c(q.from)} à ${c(q.to)}${q.alone ? ` ; les ${q.alone} autres heures de cette soirée tombent sur un bureau fermé` : ''}.` : `À la fin de cette soirée, il reste ${q.wait} heures à attendre avant l’ouverture.`} Heures de décembre. ${EX.fr}`;
  if (l === 'en') return `Somebody writes from ${nm} between ${c(EVE[0])} and ${c(EVE[1])}, local time. In Algiers it is between ${c(q.a)} and ${c(q.b)}${q.next ? ', the next day' : ''}. Hours shared with the office, open from ${c(OFFICE[0])} to ${c(OFFICE[1])}: ${q.common}. ${q.common ? `They run from ${c(q.from)} to ${c(q.to)}${q.alone ? `; the other ${q.alone} hours of that evening meet a closed office` : ''}.` : `At the end of that evening, opening time is still ${q.wait} hours away.`} December time. ${EX.en}`;
  return `يكتب أحدهم من ${nm} بين ${c(EVE[0])} و${c(EVE[1])} بتوقيت مدينته. في الجزائر العاصمة تكون الساعة بين ${c(q.a)} و${c(q.b)}${q.next ? ' من اليوم التالي' : ''}. الساعات المشتركة مع المكتب، المفتوح من ${c(OFFICE[0])} إلى ${c(OFFICE[1])}: ${q.common}. ${q.common ? `وهي من ${c(q.from)} إلى ${c(q.to)}${q.alone ? `، أما الساعات الأخرى من تلك السهرة، وعددها ${q.alone}، فالمكتب فيها مغلق` : ''}.` : `وفي آخر تلك السهرة، تفصلنا عن فتح المكتب ${hAr(q.wait)}.`} توقيت ديسمبر. ${EX.ar}`; };

// ── 5. the guide in the pocket ────────────────────────────────────────────
export const PLACESN = 40; export const NET = 4; export const PK_OPT = ['tx', 'ph', 'a1', 'a2', 'ca', 'fi']; export const NP = PK_OPT.length; export const PK_DEF = { tx: true, ph: true, a1: true, a2: false, ca: true, fi: false };
export const KG = { tx: rd((PLACESN * 6) / 1000, 2), ph: rd(PLACESN * 3 * 0.15), a1: rd((PLACESN * 120 * 64) / 8 / 1000), a2: rd((PLACESN * 120 * 64) / 8 / 1000), ca: 25, fi: rd((PLACESN * 20 * 2) / 8) };
export const show = (v) => (v > 0 && v < 1 ? rd(v, 2) : rd(v));
export const sac = (s) => { const on = PK_OPT.filter((k) => s[k]); const mb = rd(on.reduce((t, k) => t + KG[k], 0), 2); const sec = (mb * 8) / NET; const top = on.reduce((b, k) => (b === null || KG[k] > KG[b] ? k : b), null); return { on, n: on.length, mb, sec: sec < 1 ? rd(sec) : Math.round(sec), top }; };
export const wait = (l, s) => { const m = Math.floor(s / 60); const r = m ? s % 60 : s; if (l === 'ar') return m ? `${mAr(m)}${r ? ` و${sAr(r)}` : ''}` : sAr(r); return m ? `${m} min${r ? ` ${r} s` : ''}` : `${nf(l, r)} s`; };
export const PKN = { fr: { tx: 'Textes', ph: 'Photographies', a1: 'Audio, une langue', a2: 'Audio, deuxième langue', ca: 'Carte', fi: 'Films courts' }, en: { tx: 'Texts', ph: 'Photographs', a1: 'Audio, one language', a2: 'Audio, second language', ca: 'Map', fi: 'Short films' }, ar: { tx: 'النصوص', ph: 'الصور', a1: 'الصوت بلغة واحدة', a2: 'الصوت بلغة ثانية', ca: 'الخريطة', fi: 'أفلام قصيرة' } };
const pkSay = (l) => (s) => { const q = sac(s); const nm = q.on.map((k) => PKN[l][k].toLowerCase().replace(', ', ' ')).join(sep(l)); const f = (v) => nf(l, show(v)); const top = q.top && PKN[l][q.top].toLowerCase();
  if (l === 'fr') return `${q.n} ${s2(l, q.n, 'contenu coché', 'contenus cochés')} sur ${NP}${nm ? ` (${nm})` : ''}. Poids : ${f(q.mb)} Mo. À ${NET} Mbit/s, le téléchargement dure ${wait(l, q.sec)}. ${q.top ? `Le plus lourd : ${top}, ${f(KG[q.top])} Mo.` : 'Le sac est vide.'} ${EX.fr}`;
  if (l === 'en') return `${q.n} ${s2(l, q.n, 'content', 'contents')} ticked out of ${NP}${nm ? ` (${nm})` : ''}. Weight: ${f(q.mb)} MB. At ${NET} Mbit/s, the download takes ${wait(l, q.sec)}. ${q.top ? `The heaviest: ${top}, ${f(KG[q.top])} MB.` : 'The bag is empty.'} ${EX.en}`;
  return `المحتويات المؤشَّرة: ${q.n} من ${NP}${nm ? ` (${nm})` : ''}. الوزن: ${f(q.mb)} ميغابايت. وبسرعة ${NET} ميغابت في الثانية، مدة التنزيل ${wait(l, q.sec)}. ${q.top ? `الأثقل: ${top}، ${f(KG[q.top])} ميغابايت.` : 'الحقيبة فارغة.'} ${EX.ar}`; };

const CONTROLS0 = {
  fr: {
    bocal: { label: 'La page répond à', options: { da: 'Prochains départs', in: 'Compris, pas compris', rv: 'Rendez-vous', ef: 'Effort, âge', gr: 'Groupe, langues', sa: 'Saison, affaires', an: 'Annuler, reporter', qu: 'Qui accompagne' }, say: quSay('fr') },
    jour: { label: 'Le 21 du mois', format: (v) => MN.fr[v - 1], say: joSay('fr') },
    trace: { label: 'L’ordre des étapes', options: ON.fr, say: orSay('fr') },
    soiree: { label: 'La personne écrit de', options: CN.fr, say: ciSay('fr') },
    sac: { label: 'Dans le téléchargement', options: PKN.fr, say: pkSay('fr') },
  },
  en: {
    bocal: { label: 'The page answers', options: { da: 'Next departures', in: 'Included, not included', rv: 'Meeting point', ef: 'Effort, age', gr: 'Group, languages', sa: 'Season, what to bring', an: 'Cancel, postpone', qu: 'Who comes along' }, say: quSay('en') },
    jour: { label: 'The 21st of', format: (v) => MN.en[v - 1], say: joSay('en') },
    trace: { label: 'The order of the stops', options: ON.en, say: orSay('en') },
    soiree: { label: 'The person writes from', options: CN.en, say: ciSay('en') },
    sac: { label: 'In the download', options: PKN.en, say: pkSay('en') },
  },
  ar: {
    bocal: { label: 'الصفحة تجيب عن', options: { da: 'مواعيد الانطلاق', in: 'المشمول وغير المشمول', rv: 'مكان اللقاء', ef: 'الجهد والسن', gr: 'المجموعة واللغات', sa: 'الموسم والأمتعة', an: 'الإلغاء والتأجيل', qu: 'من يرافق' }, say: quSay('ar') },
    jour: { label: 'يوم 21 من شهر', format: (v) => MN.ar[v - 1], say: joSay('ar') },
    trace: { label: 'ترتيب المحطات', options: ON.ar, say: orSay('ar') },
    soiree: { label: 'يكتب الزائر من', options: CN.ar, say: ciSay('ar') },
    sac: { label: 'داخل التنزيل', options: PKN.ar, say: pkSay('ar') },
  },
};
export const CONTROLS = { ...CONTROLS0, fr: typo(CONTROLS0.fr) };

// ── lists used by the captions and the descriptions ───────────────────────
export const listBocal = (l) => span(0, NQ).map((n) => { const msg = Math.ceil((NQ - n) / PER); return `${n}${col(l)} ${msg} / ${msg + 1}`; }).join(semi(l));
export const listJour = (l) => MN[l].map((m, i) => { const q = jour(i + 1); return `${m}${col(l)} ${durS(l, q.alger.day)} / ${durS(l, q.djanet.day)}`; }).join(semi(l));
const durS = (l, m) => (l === 'fr' ? dur(l, m) : `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`);
export const listTrace = (l) => OR_OPT.map((k) => { const q = trace(k); return `${ON[l][k]}${col(l)} ${dur(l, q.min)} / ${dur(l, q.left)}`; }).join(semi(l));
export const listSoiree = (l) => CI_OPT.map((k) => { const q = soiree(k); return `${CN[l][k]}${col(l)} ${q.common} / ${q.wait}`; }).join(semi(l));
export const listSac = (l) => PK_OPT.map((k) => `${PKN[l][k]}${col(l)} ${nf(l, show(KG[k]))}`).join(semi(l));
export const FULL = sac(Object.fromEntries(PK_OPT.map((k) => [k, true]))); export const PACK = sac(PK_DEF);

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Circuits, sites, guides · 2027', title: ['Créer un', 'site de', 'voyage'], titleSize: 122, subtitle: ['La photo donne envie.', 'La réponse fait écrire.'] },
    bocal: { l: 'fr', title: 'Une couche par réponse', header: 'La couche oubliée ne se verse pas à la fin', alt: `Une bouteille de sable coloré à ${NQ} couches. Une couche versée = une question à laquelle la page répond, une couche vide porte un point d’interrogation. Au plus ${PER} questions par message, un jour par message, puis un jour pour décider. Réponses sur la page, puis messages / jours : ${listBocal('fr')}. Exemple construit.`, name: { da: 'Prochains départs', in: 'Compris, pas compris', rv: 'Rendez-vous, heure', ef: 'Effort demandé, âge', gr: 'Groupe et langues', sa: 'Saison, quoi emporter', an: 'Annuler ou reporter', qu: 'Qui accompagne' }, yes: 'sur la page', no: 'à demander par message', open: ['question ouverte', 'questions ouvertes'], msg: ['message', 'messages'], day: ['jour avant de décider', 'jours avant de décider'], foot: 'Exemple construit. Aucun taux de vente ici.' },
    jour: { l: 'fr', title: 'Le soleil a aussi un programme', header: 'Un trait sous l’horizon = une heure', alt: `Pour deux lieux, le chemin du soleil en sable au-dessus d’un horizon, à la même échelle d’heures, et dessous une bande de ${PROG} h : ${ROAD} h de route, ${VISIT} h de visites, ${MEAL} h de repas. Durée du jour le 21, Alger / Djanet : ${listJour('fr')}. Calcul, programme construit.`, day: 'de jour', road: 'route', visit: 'visites', meal: 'repas', prog: `Le programme : ${PROG} h`, foot: 'Calcul à 5 min près. Programme construit.' },
    trace: { l: 'fr', title: 'Le bâton trace le programme', header: 'Un grain sur la route = 5 minutes', alt: `Un plateau de sable où un bâton a tracé la route entre cinq étapes : le port, les ruines, les gorges, l’oasis, le village. Route / temps pour visiter sur ${TOTAL / 60} h : ${listTrace('fr')}. Exemple construit.`, name: { P: 'Port', R: 'Ruines', G: 'Gorges', O: 'Oasis', V: 'Village' }, road: 'de route', left: 'pour visiter', more: 'de trop sur la route', best: 'la plus courte des 24 suites', of: `${DAYS} jours de ${HDAY} h`, foot: 'Région et durées construites pour l’exemple.' },
    soiree: { l: 'fr', title: 'Leur soirée, votre bureau', header: 'Vingt-quatre heures, à l’heure d’Alger', alt: `Un anneau de vingt-quatre heures en sable, à l’heure d’Alger. Dehors, le bureau ouvert de ${OFFICE[0]} h à ${OFFICE[1]} h. Dedans, la soirée de la personne qui écrit, de ${EVE[0]} h à ${EVE[1]} h chez elle. Ville, puis heures communes / heures d’attente jusqu’à l’ouverture : ${listSoiree('fr')}. Heures de décembre, exemple construit.`, office: 'Bureau ouvert', eve: 'Leur soirée', from: 'On écrit de', both: ['heure commune', 'heures communes'], next: 'le lendemain, à Alger', same: 'à l’heure d’Alger', wait: 'avant l’ouverture', no: 'Pas d’attente : on peut répondre', foot: 'Heures de décembre. Bureau construit pour l’exemple.' },
    sac: { l: 'fr', title: 'Le guide dans la poche', header: `Une visite de ${PLACESN} arrêts, gardée hors réseau`, alt: `Un bocal gradué en Mo, rempli par les sables choisis ; au-dessus, un entonnoir où passe le temps de téléchargement à ${NET} Mbit/s. Poids en Mo : ${listSac('fr')}. Tout : ${nf('fr', show(FULL.mb))} Mo, ${wait('fr', FULL.sec)}. Exemple construit.`, mb: 'Mo', in: 'dedans', out: 'laissé dehors', time: `à ${NET} Mbit/s`, tick: ['contenu', 'contenus'], of: `sur ${NP}`, foot: 'Exemple construit. Écrivez le poids sur le bouton.' },
  },
  en: {
    cover: { eyebrow: 'Tours, places, guides · 2027', title: ['Create', 'a travel', 'website'], titleSize: 122, subtitle: ['A photo makes people want to go.', 'An answer makes them write.'] },
    bocal: { l: 'en', title: 'One layer for each answer', header: 'A forgotten layer cannot be poured at the end', alt: `A bottle of coloured sand with ${NQ} layers. A poured layer = a question the page answers, an empty layer carries a question mark. At most ${PER} questions per message, one day per message, then one day to decide. Answers on the page, then messages / days: ${listBocal('en')}. Constructed example.`, name: { da: 'Next departures', in: 'Included, not included', rv: 'Meeting point and hour', ef: 'Physical effort, age', gr: 'Group and languages', sa: 'Season, what to bring', an: 'Cancel or postpone', qu: 'Who comes along' }, yes: 'on the page', no: 'to ask in a message', open: ['open question', 'open questions'], msg: ['message', 'messages'], day: ['day before deciding', 'days before deciding'], foot: 'Constructed example. No sales rate here.' },
    jour: { l: 'en', title: 'The sun has a programme too', header: 'One mark under the horizon = one hour', alt: `For two places, the path of the sun in sand above a horizon, on the same scale of hours, and under it a band of ${PROG} h: ${ROAD} h of road, ${VISIT} h of visits, ${MEAL} h for the meal. Length of the day on the 21st in hours and minutes, Algiers / Djanet: ${listJour('en')}. Computed, programme constructed.`, day: 'of daylight', road: 'road', visit: 'visits', meal: 'meal', prog: `The programme: ${PROG} h`, foot: 'Computed to 5 min. Constructed programme.' },
    trace: { l: 'en', title: 'The stick draws the programme', header: 'One grain on the road = 5 minutes', alt: `A tray of sand where a stick has drawn the road between five stops: the port, the ruins, the gorge, the oasis, the village. Road / time for the visits out of ${TOTAL / 60} h: ${listTrace('en')}. Constructed example.`, name: { P: 'Port', R: 'Ruins', G: 'Gorge', O: 'Oasis', V: 'Village' }, road: 'of road', left: 'for the visits', more: 'too much road', best: 'the shortest of the 24 orders', of: `${DAYS} days of ${HDAY} h`, foot: 'Region and durations constructed for the example.' },
    soiree: { l: 'en', title: 'Their evening, your office', header: 'Twenty-four hours, Algiers time', alt: `A ring of twenty-four hours in sand, Algiers time. Outside, the office open from ${OFFICE[0]}:00 to ${OFFICE[1]}:00. Inside, the evening of the person who writes, from ${EVE[0]}:00 to ${EVE[1]}:00 their time. City, then shared hours / hours to wait until opening: ${listSoiree('en')}. December time, constructed example.`, office: 'Office open', eve: 'Their evening', from: 'Writing from', both: ['shared hour', 'shared hours'], next: 'the next day, in Algiers', same: 'Algiers time', wait: 'before opening time', no: 'No wait: somebody can answer', foot: 'December time. Office constructed for the example.' },
    sac: { l: 'en', title: 'The guide in the pocket', header: `A visit of ${PLACESN} stops, kept without network`, alt: `A jar with a scale in MB, filled by the chosen sands; above it, a funnel through which runs the download time at ${NET} Mbit/s. Weight in MB: ${listSac('en')}. Everything: ${nf('en', show(FULL.mb))} MB, ${wait('en', FULL.sec)}. Constructed example.`, mb: 'MB', in: 'inside', out: 'left outside', time: `at ${NET} Mbit/s`, tick: ['content', 'contents'], of: `out of ${NP}`, foot: 'Constructed example. Write the weight on the button.' },
  },
  ar: {
    cover: { eyebrow: 'رحلات ومواقع ومرشدون · 2027', title: ['تصميم', 'موقع سياحي'], titleSize: 118, subtitle: ['الصورة تثير الرغبة.', 'والجواب يجعل الزائر يكتب.'] },
    bocal: { l: 'ar', title: 'طبقة لكل جواب', header: 'الطبقة المنسية لا تُصبّ في الآخر', alt: `قارورة رمل ملوّن من ${NQ} طبقات. الطبقة المصبوبة سؤال تجيب عنه الصفحة، والطبقة الفارغة عليها علامة استفهام. سؤالان على الأكثر في كل رسالة، ويوم لكل رسالة، ثم يوم للقرار. الأجوبة على الصفحة، ثم الرسائل / الأيام: ${listBocal('ar')}. مثال مركّب.`, name: { da: 'مواعيد الانطلاق القادمة', in: 'المشمول وغير المشمول', rv: 'مكان اللقاء وساعته', ef: 'الجهد المطلوب والسن', gr: 'المجموعة واللغات', sa: 'الموسم وما نحمله', an: 'الإلغاء أو التأجيل', qu: 'من يرافقنا' }, yes: 'على الصفحة', no: 'يُسأل عنه برسالة', foot: 'مثال مركّب. لا نسبة مبيعات هنا.' },
    jour: { l: 'ar', title: 'للشمس برنامجها أيضاً', header: 'العلامة الواحدة تحت الأفق ساعة واحدة', alt: `لمكانين، مسار الشمس من رمل فوق أفق، بمقياس الساعات نفسه، وتحته شريط من ${PROG} ساعة: ${hAr(ROAD)} للطريق، و${hAr(VISIT)} للزيارات، وساعة للغداء. طول النهار يوم 21 بالساعات والدقائق، الجزائر العاصمة / جانت: ${listJour('ar')}. حساب، والبرنامج مركّب.`, day: 'من النهار', road: 'طريق', visit: 'زيارات', meal: 'غداء', prog: `البرنامج: ${PROG} ساعة`, foot: 'حساب مقرّب إلى 5 دقائق. البرنامج مركّب.' },
    trace: { l: 'ar', title: 'العود يرسم البرنامج', header: 'الحبة الواحدة على الطريق 5 دقائق', alt: `صينية رمل رسم فيها عود الطريق بين خمس محطات: الميناء والآثار والشعاب والواحة والقرية. الطريق / وقت الزيارات من ${TOTAL / 60} ساعة: ${listTrace('ar')}. مثال مركّب.`, name: { P: 'الميناء', R: 'الآثار', G: 'الشعاب', O: 'الواحة', V: 'القرية' }, road: 'في الطريق', left: 'للزيارات', more: 'زيادة في الطريق', best: 'أقصر الترتيبات الأربعة والعشرين', of: `يومان، ${hAr(HDAY)} لكل يوم`, foot: 'المنطقة والمدد مركّبة للمثال.' },
    soiree: { l: 'ar', title: 'سهرتهم ومكتبكم', header: 'أربع وعشرون ساعة بتوقيت الجزائر', alt: `حلقة من أربع وعشرين ساعة من الرمل، بتوقيت الجزائر. في الخارج المكتب مفتوح من ${OFFICE[0]}:00 إلى ${OFFICE[1]}:00. وفي الداخل سهرة من يكتب، من ${EVE[0]}:00 إلى ${EVE[1]}:00 بتوقيته. المدينة، ثم الساعات المشتركة / ساعات الانتظار إلى الفتح: ${listSoiree('ar')}. توقيت ديسمبر، مثال مركّب.`, office: 'المكتب مفتوح', eve: 'سهرتهم', from: 'يكتب الزائر من', next: 'من اليوم التالي بالجزائر', same: 'بتوقيت الجزائر', wait: 'قبل فتح المكتب', no: 'لا انتظار: يوجد من يجيب', foot: 'توقيت ديسمبر. المكتب مركّب للمثال.' },
    sac: { l: 'ar', title: 'الدليل في الجيب', header: `زيارة من ${PLACESN} محطة، محفوظة من غير شبكة`, alt: `مرطبان مدرّج بالميغابايت تملؤه الرمال المختارة، وفوقه قمع يمر منه وقت التنزيل بسرعة ${NET} ميغابت في الثانية. الوزن بالميغابايت: ${listSac('ar')}. الكل: ${nf('ar', show(FULL.mb))} ميغابايت، ${wait('ar', FULL.sec)}. مثال مركّب.`, mb: 'ميغابايت', in: 'في الداخل', out: 'في الخارج', time: `بسرعة ${NET} ميغابت في الثانية`, of: `من ${NP}`, foot: 'مثال مركّب. اكتب الوزن على الزر.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
export const words = { qAr, msgAr, dayAr, hAr, mAr, hG };
