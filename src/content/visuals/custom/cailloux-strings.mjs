// Data, arithmetic and words of the figures of cailloux.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The car park, its vehicles, its subscribers, the arrivals and the minutes are constructed examples.
// The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const N = '\u00a0';
const sum = (L) => L.reduce((a, b) => a + b, 0);
// Arabic: small counts in words (feminine for vehicles, arrivals and events counted as cases, masculine for spaces)
export const arF = (n) => ['لا شيء', 'واحدة', 'اثنتان', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثمانٍ', 'تسع', 'عشر'][n];
const arFi = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
export const arM = (n) => ['لا شيء', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, sg, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const vehAr = (n) => cnt(n, 'لا مركبة', 'مركبة واحدة', 'مركبتان', 'مركبات', 'مركبة', 'مركبة', arFi);
export const placeAr = (n) => cnt(n, 'لا مكان', 'مكان واحد', 'مكانان', 'أماكن', 'مكاناً', 'مكان', arM);
export const subAr = (n) => cnt(n, 'لا اشتراك', 'اشتراك واحد', 'اشتراكان', 'اشتراكات', 'اشتراكاً', 'اشتراك', arM);
const minAr = (n) => cnt(n, '', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', 'دقيقة', arFi);
const secAr = (n) => cnt(n, '', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية', 'ثانية', arFi);
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':');
const low = (l, w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1));
// French: a non-breaking space before : ; ? ! and inside « », and between a number and its unit, everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (h|min|s)(?![\wé’])/g, `$1${N}$2`).replace(/(h|min) (\d\d)(?!\d)/g, `$1${N}$2`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
export const clock = (l, m) => { const h = Math.floor(m / 60); const q = m % 60; return l === 'fr' ? (q ? `${h} h ${String(q).padStart(2, '0')}` : `${h} h`) : `${h}:${String(q).padStart(2, '0')}`; };
// a length of time: long in the sentences, short in the drawing
export const lasts = (l, s) => { const m = Math.floor(s / 60); const q = s % 60; if (l === 'ar') return s === 0 ? 'لا انتظار' : [m ? minAr(m) : '', q ? secAr(q) : ''].filter(Boolean).join(' و'); return `${m ? `${m} min` : ''}${m && q ? ' ' : ''}${q || !m ? `${m ? String(q).padStart(2, '0') : q} s` : ''}`; };
export const watch = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// ── 1. the counter drifts ─────────────────────────────────────────────────
export const SPACES = 100; export const REAL = 93; export const NOW = 17 * 60 + 20;
export const CO = ['recul', 'colle', 'ouverte', 'moto', 'service', 'coupure']; export const CO_DEF = {};
// what each event adds to the count (+: counted, but not there; −: there, but not counted)
export const ERR = { recul: 8, colle: -6, ouverte: 12, moto: 3, service: 7, coupure: -5 };
export const compteur = (s) => { const on = CO.filter((k) => !!s[k]); const left = CO.filter((k) => !s[k]); const gap = sum(left.map((k) => ERR[k])); const shown = REAL + gap; return { on, left, gap, shown, more: sum(left.map((k) => Math.max(0, ERR[k]))), less: -sum(left.map((k) => Math.min(0, ERR[k]))), full: shown >= SPACES, says: Math.max(0, SPACES - shown), empty: SPACES - REAL }; };
export const signed = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
export const CON = {
  fr: { recul: 'Entrée, puis marche arrière', colle: 'Deux voitures, une ouverture', ouverte: 'Barrière restée ouverte', moto: 'Motos sorties à côté de la barrière', service: 'Sorties par le portail de service', coupure: 'Redémarrage après coupure' },
  en: { recul: 'Enters, then reverses out', colle: 'Two cars, one opening', ouverte: 'Barrier left open', moto: 'Motorbikes out beside the barrier', service: 'Leaving by the service gate', coupure: 'Restart after a power cut' },
  ar: { recul: 'دخول ثم رجوع إلى الخلف', colle: 'سيارتان في فتحة واحدة', ouverte: 'حاجز بقي مفتوحاً', moto: 'دراجات نارية خرجت من الجانب', service: 'خروج من باب الخدمة', coupure: 'إعادة تشغيل بعد انقطاع الكهرباء' },
};
const coSay = (l) => (s) => { const q = compteur(s); const k = q.on.length; const J = k ? ` (${q.on.map((x) => low(l, CON[l][x])).join(semi(l))})` : ''; const g = Math.abs(q.gap); const lucky = q.gap === 0 && q.left.length > 0; const both = q.more > 0 && q.less > 0;
  if (l === 'fr') return `${k} ${s2(l, k, 'événement pris en charge', 'événements pris en charge')} sur ${CO.length}${J}. À ${clock(l, NOW)}, le compteur affiche ${q.shown} véhicules ; il y en a ${REAL} sur les places. ${q.gap === 0 ? (lucky ? `Écart : 0, mais par hasard : ${q.more} véhicules comptés en trop et ${q.less} oubliés s’annulent.` : 'Écart : 0, et chaque mouvement est expliqué.') : `Écart : ${g} ${q.gap > 0 ? s2(l, g, 'véhicule compté en trop', 'véhicules comptés en trop') : s2(l, g, 'véhicule oublié', 'véhicules oubliés')}${both ? (q.gap > 0 ? ` (${q.more} en trop, moins ${q.less} oubliés)` : ` (${q.less} oubliés, moins ${q.more} en trop)`) : ''}.`} ${q.full ? `Le panneau dit « complet », alors que ${q.empty} places sont vides.` : `Le panneau annonce ${q.says} ${s2(l, q.says, 'place libre', 'places libres')} ; ${q.empty} sont vides.`} ${EX.fr}`;
  if (l === 'en') return `${k} ${s2(l, k, 'event', 'events')} handled out of ${CO.length}${J}. At ${clock(l, NOW)} the counter shows ${q.shown} vehicles; there are ${REAL} on the spaces. ${q.gap === 0 ? (lucky ? `Gap: 0, but by chance: ${q.more} vehicles too many and ${q.less} missed cancel out.` : 'Gap: 0, and every movement is explained.') : `Gap: ${g} ${q.gap > 0 ? s2(l, g, 'vehicle too many', 'vehicles too many') : s2(l, g, 'vehicle missed', 'vehicles missed')}${both ? (q.gap > 0 ? ` (${q.more} too many, minus ${q.less} missed)` : ` (${q.less} missed, minus ${q.more} too many)`) : ''}.`} ${q.full ? `The panel says “full”, while ${q.empty} spaces are empty.` : `The panel announces ${q.says} free ${s2(l, q.says, 'space', 'spaces')}; ${q.empty} are empty.`} ${EX.en}`;
  return `الأحداث المعالَجة: ${k ? arM(k) : 'لا شيء'} من ستة${J}. على الساعة ${clock(l, NOW)} يُظهر العدّاد: ${vehAr(q.shown)}. والموجود في الأماكن: ${vehAr(REAL)}. ${q.gap === 0 ? (lucky ? `الفارق: صفر، لكن بالصدفة، فالزائد في العدّ (${vehAr(q.more)}) يلغي المنسيّ (${vehAr(q.less)}).` : 'الفارق: صفر، ولكل حركة تفسير.') : `الفارق: ${vehAr(g)} ${q.gap > 0 ? 'زيادة في العدّ' : 'لم تُحسب'}${both ? ` (الزائد: ${vehAr(q.more)}، والمنسيّ: ${vehAr(q.less)})` : ''}.`} ${q.full ? 'اللافتة تقول «ممتلئ»، بينما سبعة أماكن فارغة.' : `اللافتة تعلن: ${placeAr(q.says)}. والفارغ فعلاً: سبعة أماكن.`} ${EX.ar}`; };

// ── 2. how a vehicle is recognised ────────────────────────────────────────
export const ME = ['ticket', 'badge', 'plaque', 'qr', 'gardien']; export const ME_DEF = 'plaque';
export const AR = ['boue', 'etrangere', 'eteint', 'oubli', 'premiere', 'moto', 'nuit', 'pluie', 'change', 'fauteuil'];
// the arrivals that need somebody, and why: a fixed table of the example
export const HELP = { ticket: ['moto', 'pluie', 'fauteuil'], badge: ['oubli', 'premiere'], plaque: ['boue', 'etrangere', 'moto', 'change'], qr: ['eteint', 'premiere', 'moto', 'pluie', 'fauteuil'], gardien: ['change'] };
export const lecture = (k) => ({ help: HELP[k], pass: AR.filter((a) => !HELP[k].includes(a)), n: AR.length - HELP[k].length });
export const MEN = {
  fr: { ticket: 'Ticket papier', badge: 'Badge', plaque: 'Lecture de plaque', qr: 'Code QR sur téléphone', gardien: 'Une personne avec un téléphone' },
  en: { ticket: 'Paper ticket', badge: 'Badge', plaque: 'Plate reading', qr: 'QR code on the phone', gardien: 'A guard with a phone' },
  ar: { ticket: 'تذكرة ورقية', badge: 'شارة', plaque: 'قراءة لوحة الترقيم', qr: 'رمز QR على الهاتف', gardien: 'حارس معه هاتف' },
};
export const ARN = {
  fr: { boue: 'plaque couverte de boue', etrangere: 'plaque étrangère', eteint: 'téléphone éteint', oubli: 'badge resté à la maison', premiere: 'première visite', moto: 'moto sans plaque avant', nuit: 'arrivée de nuit', pluie: 'forte pluie', change: 'abonné, autre voiture', fauteuil: 'enfant en fauteuil roulant' },
  en: { boue: 'plate covered in mud', etrangere: 'foreign plate', eteint: 'phone switched off', oubli: 'badge left at home', premiere: 'first visit', moto: 'motorbike, no front plate', nuit: 'arrival at night', pluie: 'heavy rain', change: 'subscriber, other car', fauteuil: 'child in a wheelchair' },
  ar: { boue: 'لوحة يغطيها الطين', etrangere: 'لوحة أجنبية', eteint: 'هاتف مطفأ', oubli: 'شارة منسيّة في البيت', premiere: 'زيارة أولى', moto: 'دراجة نارية بلا لوحة أمامية', nuit: 'وصول ليلاً', pluie: 'مطر غزير', change: 'مشترك بسيارة أخرى', fauteuil: 'طفل على كرسي متحرك' },
};
export const WHY = {
  fr: { ticket: { moto: 'borne pour voitures', pluie: 'papier mouillé', fauteuil: 'borne trop loin' }, badge: { oubli: 'aucun badge à montrer', premiere: 'pas encore de badge' }, plaque: { boue: 'chiffres cachés', etrangere: 'format non prévu', moto: 'rien à lire', change: 'plaque non déclarée' }, qr: { eteint: 'écran noir', premiere: 'page jamais ouverte', moto: 'gants à retirer', pluie: 'écran mouillé', fauteuil: 'mains occupées' }, gardien: { change: 'bureau à appeler' } },
  en: { ticket: { moto: 'made for cars', pluie: 'wet paper', fauteuil: 'terminal too far' }, badge: { oubli: 'no badge to show', premiere: 'no badge yet' }, plaque: { boue: 'hidden digits', etrangere: 'format not planned', moto: 'nothing to read', change: 'plate not declared' }, qr: { eteint: 'black screen', premiere: 'page never opened', moto: 'gloves to take off', pluie: 'wet screen', fauteuil: 'hands busy' }, gardien: { change: 'office to call' } },
  ar: { ticket: { moto: 'الجهاز مصمَّم لسيارة', pluie: 'ورقة مبلّلة', fauteuil: 'الجهاز بعيد' }, badge: { oubli: 'لا شارة لإظهارها', premiere: 'لا شارة بعد' }, plaque: { boue: 'أرقام مخفية', etrangere: 'شكل غير متوقَّع', moto: 'لا شيء يُقرأ', change: 'لوحة غير مصرَّح بها' }, qr: { eteint: 'شاشة سوداء', premiere: 'صفحة لم تُفتح من قبل', moto: 'قفازات يجب نزعها', pluie: 'شاشة مبلّلة', fauteuil: 'اليدان مشغولتان' }, gardien: { change: 'اتصال بالمكتب' } },
};
// the failure that belongs to one method only
export const WEAK = {
  fr: { ticket: 'le papier se perd avant la sortie', badge: 'le badge sert à deux voitures', plaque: 'un chiffre est pris pour un autre', qr: 'la batterie est vide à la sortie', gardien: 'deux arrivées au même instant' },
  en: { ticket: 'the paper is lost before the exit', badge: 'one badge serves two cars', plaque: 'one digit is taken for another', qr: 'the battery is flat at the exit', gardien: 'two arrivals at the same moment' },
  ar: { ticket: 'تضيع الورقة قبل الخروج', badge: 'شارة واحدة تخدم سيارتين', plaque: 'رقم يُقرأ مكان رقم آخر', qr: 'تفرغ البطارية عند الخروج', gardien: 'وصولان في اللحظة نفسها' },
};
const leSay = (l) => (k) => { const q = lecture(k); const h = q.help.length; const J = q.help.map((a) => `${ARN[l][a]} (${WHY[l][k][a]})`).join(semi(l));
  if (l === 'fr') return `${MEN.fr[k]} : ${q.n} arrivées sur ${AR.length} passent sans aide. ${h} ${s2(l, h, 'demande quelqu’un', 'demandent quelqu’un')} : ${J}. Panne propre à cette méthode : ${WEAK.fr[k]}. ${EX.fr}`;
  if (l === 'en') return `${MEN.en[k]}: ${q.n} arrivals out of ${AR.length} pass without help. ${h} ${s2(l, h, 'needs somebody', 'need somebody')}: ${J}. The failure of this method only: ${WEAK.en[k]}. ${EX.en}`;
  return `${MEN.ar[k]}: الحالات التي تمرّ بلا مساعدة: ${arF(q.n)} من عشر. والحالات التي تحتاج إلى شخص: ${arF(h)}، وهي: ${J}. العطل الخاص بهذه الطريقة: ${WEAK.ar[k]}. ${EX.ar}`; };

// ── 3. subscriptions for one hundred spaces ───────────────────────────────
export const AB = { min: 60, max: 160, step: 10, def: 120 };
export const HOURS = span(8, 20);
// share of the subscribers present at each hour (per cent), and visitors present at the same hour
export const PRES = [38, 62, 70, 72, 60, 52, 66, 68, 64, 44, 24, 12, 8];
export const VISIT = [6, 12, 18, 20, 16, 14, 18, 22, 26, 34, 38, 28, 16];
export const abonnes = (n) => { const rows = HOURS.map((h, i) => { const subs = Math.round((n * PRES[i]) / 100); const all = subs + VISIT[i]; return { h, subs, visit: VISIT[i], all, left: Math.max(0, SPACES - all), out: Math.max(0, all - SPACES) }; }); const busy = rows.reduce((a, r) => (r.all > a.all ? r : a)); const quiet = rows.reduce((a, r) => (r.all < a.all ? r : a)); return { rows, busy, quiet, over: rows.filter((r) => r.out > 0).length }; };
const abSay = (l) => (n) => { const q = abonnes(n); const b = q.busy; const z = q.quiet;
  if (l === 'fr') return `${n} abonnements acceptés pour ${SPACES} places. L’heure la plus chargée est ${clock(l, b.h * 60)} : ${b.subs} abonnés et ${b.visit} visiteurs, soit ${b.all} véhicules. ${b.out ? `${b.out} ${s2(l, b.out, 'véhicule fait', 'véhicules font')} demi-tour, et ${q.over} ${s2(l, q.over, 'heure dépasse', 'heures dépassent')} ${SPACES}.` : `Il reste ${b.left} ${s2(l, b.left, 'place', 'places')}.`} À ${clock(l, z.h * 60)}, l’heure la plus calme, ${z.left} places sont vides. ${EX.fr}`;
  if (l === 'en') return `${n} subscriptions accepted for ${SPACES} spaces. The busiest hour is ${clock(l, b.h * 60)}: ${b.subs} subscribers and ${b.visit} visitors, ${b.all} vehicles in all. ${b.out ? `${b.out} ${s2(l, b.out, 'vehicle turns', 'vehicles turn')} back, and ${q.over} ${s2(l, q.over, 'hour goes', 'hours go')} over ${SPACES}.` : `${b.left} ${s2(l, b.left, 'space is', 'spaces are')} left.`} At ${clock(l, z.h * 60)}, the quietest hour, ${z.left} spaces are empty. ${EX.en}`;
  return `الاشتراكات المقبولة لمئة مكان: ${subAr(n)}. الساعة الأكثر ازدحاماً: ${clock(l, b.h * 60)}، وفيها ${b.subs} من المشتركين و${b.visit} من الزوار، والمجموع: ${vehAr(b.all)}. ${b.out ? `المركبات التي تعود أدراجها: ${vehAr(b.out)}. الساعات التي تتجاوز المئة: ${arF(q.over)}.` : `الباقي: ${placeAr(b.left)}.`} وعلى الساعة ${clock(l, z.h * 60)}، وهي الأهدأ، يكون الفارغ: ${placeAr(z.left)}. ${EX.ar}`; };

// ── 4. the exit ───────────────────────────────────────────────────────────
export const SO = { min: 6, max: 36, step: 3, def: 15 };
// sixty vehicles that reach the exit over twenty minutes: how many in each minute
export const RUSH = [1, 2, 3, 4, 6, 7, 6, 5, 5, 4, 4, 3, 2, 2, 1, 1, 1, 1, 1, 1];
export const COME = RUSH.flatMap((k, m) => span(0, k - 1).map((j) => 60 * m + Math.round((60 * j) / k)));
export const sortie = (s) => { let free = 0; const go = COME.map((t) => { const b = Math.max(t, free); free = b + s; return b; }); const at = (t) => COME.filter((a, i) => a <= t && go[i] > t).length; const line = COME.map(at); const max = Math.max(...line); return { go, max, when: COME[line.indexOf(max)], last: free, w30: go[29] - COME[29], curve: span(0, 37).map((m) => at(60 * m)) }; };
const soSay = (l) => (s) => { const q = sortie(s);
  if (l === 'fr') return `${s} secondes par véhicule, une seule voie, ${COME.length} véhicules en ${RUSH.length} minutes. ${q.max ? `File la plus longue : ${q.max} ${s2(l, q.max, 'véhicule', 'véhicules')}.` : 'Aucune file.'} Le dernier est dehors après ${lasts(l, q.last)}. ${q.w30 ? `Le trentième attend ${lasts(l, q.w30)}.` : 'Le trentième n’attend pas.'} Un calcul simple, pas une prévision. ${EX.fr}`;
  if (l === 'en') return `${s} seconds per vehicle, one lane, ${COME.length} vehicles in ${RUSH.length} minutes. ${q.max ? `Longest queue: ${q.max} ${s2(l, q.max, 'vehicle', 'vehicles')}.` : 'No queue.'} The last one is out after ${lasts(l, q.last)}. ${q.w30 ? `The thirtieth waits ${lasts(l, q.w30)}.` : 'The thirtieth does not wait.'} A simple computation, not a forecast. ${EX.en}`;
  return `الوقت لكل مركبة: ${secAr(s)}، في مسلك واحد، و${COME.length} مركبة خلال ${RUSH.length} دقيقة. ${q.max ? `أطول طابور: ${vehAr(q.max)}.` : 'لا يوجد طابور.'} تخرج آخر مركبة بعد: ${lasts(l, q.last)}. ${q.w30 ? `انتظار المركبة الثلاثين: ${lasts(l, q.w30)}.` : 'المركبة الثلاثون لا تنتظر.'} حساب بسيط وليس توقعاً. ${EX.ar}`; };

// ── 5. when it goes wrong at the exit ─────────────────────────────────────
export const EV = ['ticket', 'net', 'refus', 'plaque', 'courant', 'evac']; export const EV_DEF = 'ticket';
export const EN = {
  fr: { ticket: 'Ticket perdu', net: 'Internet coupé', refus: 'Paiement refusé', plaque: 'Plaque mal lue', courant: 'Courant coupé', evac: 'Évacuation du bâtiment' },
  en: { ticket: 'Ticket lost', net: 'Internet cut', refus: 'Payment refused', plaque: 'Plate read wrongly', courant: 'Power cut', evac: 'Building evacuation' },
  ar: { ticket: 'تذكرة ضائعة', net: 'انقطاع الإنترنت', refus: 'دفع مرفوض', plaque: 'لوحة قُرئت خطأ', courant: 'انقطاع الكهرباء', evac: 'إخلاء المبنى' },
};
export const SIGN = {
  fr: { ticket: 'on cherche l’entrée', net: 'décision sur place', refus: 'un autre moyen', plaque: 'lecture corrigée', courant: 'barrière ouverte', evac: 'tout est ouvert' },
  en: { ticket: 'looking for the entry', net: 'decided on site', refus: 'another way to pay', plaque: 'reading corrected', courant: 'barrier open', evac: 'everything is open' },
  ar: { ticket: 'بحث عن الدخول', net: 'قرار في المكان', refus: 'وسيلة أخرى', plaque: 'قراءة مصحَّحة', courant: 'الحاجز مفتوح', evac: 'كل شيء مفتوح' },
};
export const HEADS = { fr: ['Au volant, on voit', 'Le poste de garde', 'Le système', 'Au journal'], en: ['The driver sees', 'The guard', 'The system', 'In the log'], ar: ['ما يراه السائق', 'ما يفعله الحارس', 'ما يفعله البرنامج', 'ما يُكتب في السجل'] };
export const DO = {
  fr: {
    ticket: [['un message calme :', '« Quelqu’un arrive »', ''], ['cherche l’entrée avec', 'la plaque, l’heure', 'ou la photo'], ['propose les entrées', 'du même moment,', 'encore ouvertes'], ['ticket perdu, entrée', 'retrouvée, et par qui', '']],
    net: [['rien de spécial :', 'la sortie continue', ''], ['continue, et prévient', 'si cela dure', ''], ['décide avec le boîtier', 'local, puis envoie', 'tout au retour'], ['l’heure du geste', 'et l’heure de l’envoi,', 'séparées']],
    refus: [['« Paiement non passé »,', 'et une autre façon', 'de régler'], ['propose un autre moyen,', 'selon la règle écrite', ''], ['garde une seule', 'opération, jamais', 'deux'], ['le refus, l’autre', 'moyen, et une seule', 'sortie']],
    plaque: [['la plaque lue, et', '« Est-ce la bonne ? »', ''], ['compare la photo,', 'corrige en un geste', ''], ['propose les plaques', 'proches, entrées', 'le même jour'], ['la lecture,', 'la correction, et', 'qui l’a faite']],
    courant: [['une barrière ouverte,', 'ou une personne', 'qui l’ouvre'], ['ouvre à la main si', 'besoin, et recompte', 'ensuite'], ['ne retient personne,', 'et reprend au dernier', 'mouvement gardé'], ['l’heure de la coupure,', 'le nouveau compte,', 'deux signatures']],
    evac: [['toutes les sorties', 'ouvertes, et rien', 'à payer'], ['suit les consignes', 'de sécurité', 'du bâtiment'], ['n’envoie aucun ordre', 'de fermeture', ''], ['l’heure d’ouverture,', 'et qui a décidé', 'de la reprise']],
  },
  en: {
    ticket: [['a calm message:', '“Somebody is coming”', ''], ['looks for the entry', 'with the plate, the', 'time or the picture'], ['proposes the entries', 'of the same moment', 'that are still open'], ['ticket lost, entry', 'found, and by whom', '']],
    net: [['nothing special:', 'the exit carries on', ''], ['carries on, and tells', 'the office if it lasts', ''], ['decides with the local', 'box, then sends', 'everything later'], ['the time of the press', 'and the time of', 'sending, kept apart']],
    refus: [['“Payment not taken”,', 'and another way', 'to pay'], ['offers another way,', 'following the written', 'rule'], ['keeps one single', 'operation, never', 'two'], ['the refusal, the other', 'way, and one single', 'exit']],
    plaque: [['the plate as read, and', '“Is this the right one?”', ''], ['compares the picture,', 'corrects in one press', ''], ['proposes the closest', 'plates that entered', 'the same day'], ['the reading,', 'the correction, and', 'who made it']],
    courant: [['an open barrier,', 'or a person', 'who opens it'], ['opens by hand if', 'needed, and counts', 'again afterwards'], ['holds nobody back,', 'and restarts from the', 'last movement kept'], ['the time of the cut,', 'the new count,', 'two signatures']],
    evac: [['every exit open,', 'and nothing to pay', ''], ['follows the safety', 'instructions of', 'the building'], ['sends no order', 'to close', ''], ['the time of opening,', 'and who decided', 'to restart']],
  },
  ar: {
    ticket: [['رسالة هادئة:', '«هناك من يأتي إليك»', ''], ['يبحث عن الدخول', 'باللوحة أو الساعة', 'أو الصورة'], ['يقترح عمليات الدخول', 'في الوقت نفسه', 'التي لم تُغلق'], ['تذكرة ضائعة،', 'والدخول الذي وُجد،', 'ومن وجده']],
    net: [['كل شيء عادي:', 'الخروج مستمر', ''], ['يواصل عمله، ويبلّغ', 'إذا طال الأمر', ''], ['يقرّر بالعلبة المحلية،', 'ثم يرسل كل شيء', 'حين تعود الشبكة'], ['ساعة الضغط', 'وساعة الإرسال،', 'كل واحدة على حدة']],
    refus: [['«لم يتمّ الدفع»،', 'وطريقة أخرى', 'للدفع'], ['يقترح وسيلة أخرى،', 'حسب القاعدة المكتوبة', ''], ['يحفظ عملية واحدة،', 'ولا يحسبها مرتين', ''], ['الرفض، والوسيلة', 'الأخرى، وخروج', 'واحد فقط']],
    plaque: [['اللوحة كما قُرئت،', '«هل هي الصحيحة؟»', ''], ['يقارن الصورة،', 'ويصحّح بضغطة', ''], ['يقترح اللوحات', 'الشبيهة التي دخلت', 'في اليوم نفسه'], ['القراءة،', 'والتصحيح،', 'ومن صحّح']],
    courant: [['حاجز مفتوح،', 'أو شخص', 'يفتحه'], ['يفتح باليد عند الحاجة،', 'ويعيد العدّ', 'بعد عودة الكهرباء'], ['لا يحبس أحداً،', 'ويستأنف من آخر', 'حركة محفوظة'], ['ساعة الانقطاع،', 'والعدد الجديد،', 'وتوقيعان']],
    evac: [['كل المخارج مفتوحة،', 'ولا شيء للدفع', ''], ['يتبع تعليمات', 'السلامة', 'الخاصة بالمبنى'], ['لا يرسل أي أمر', 'بالإغلاق', ''], ['ساعة الفتح،', 'ومن قرّر', 'استئناف العمل']],
  },
};
const evSay = (l) => (k) => { const J = (i) => DO[l][k][i].filter(Boolean).join(' '); return `${EN[l][k]}. ${[0, 1, 2, 3].map((i) => `${HEADS[l][i]}${col(l)} ${J(i)}.`).join(' ')} ${EX[l]}`; };

// ── lists for the captions and the alternative texts ──────────────────────
const upTo = (n) => Object.fromEntries(CO.slice(0, n).map((k) => [k, true]));
export const listCompteur = (l) => span(0, CO.length).map((n) => { const q = compteur(upTo(n)); return `${n}${col(l)} ${q.shown} / ${signed(q.gap)}`; }).join(semi(l));
export const listErr = (l) => CO.map((k) => `${low(l, CON[l][k])} ${signed(ERR[k])}`).join(semi(l));
export const listLecture = (l) => ME.map((k) => `${MEN[l][k]}${col(l)} ${lecture(k).n}`).join(semi(l));
export const listAbonnes = (l) => span(AB.min, AB.max, AB.step).map((n) => { const q = abonnes(n); return `${n}${col(l)} ${clock(l, q.busy.h * 60)} / ${q.busy.all} / ${q.busy.left} / ${q.busy.out}`; }).join(semi(l));
export const listSortie = (l) => span(SO.min, SO.max, SO.step).map((s) => { const q = sortie(s); return `${s}${col(l)} ${q.max} / ${watch(q.last)} / ${watch(q.w30)}`; }).join(semi(l));
export const listIncident = (l) => EV.map((k) => `${EN[l][k]}${col(l)} ${SIGN[l][k]}`).join(semi(l));

// ── reader controls ───────────────────────────────────────────────────────
const C0 = {
  fr: {
    compteur: { label: 'Le système gère', options: CON.fr, say: coSay('fr') },
    lecture: { label: 'On reconnaît par', options: MEN.fr, say: leSay('fr') },
    abonnes: { label: 'Abonnements acceptés', format: (n) => `${n}`, say: abSay('fr') },
    sortie: { label: 'Secondes par véhicule', format: (n) => `${n} s`, say: soSay('fr') },
    incident: { label: 'Ce qui arrive', options: EN.fr, say: evSay('fr') },
  },
  en: {
    compteur: { label: 'The system handles', options: CON.en, say: coSay('en') },
    lecture: { label: 'Recognised by', options: MEN.en, say: leSay('en') },
    abonnes: { label: 'Subscriptions accepted', format: (n) => `${n}`, say: abSay('en') },
    sortie: { label: 'Seconds per vehicle', format: (n) => `${n} s`, say: soSay('en') },
    incident: { label: 'What happens', options: EN.en, say: evSay('en') },
  },
  ar: {
    compteur: { label: 'البرنامج يعالج', options: CON.ar, say: coSay('ar') },
    lecture: { label: 'التعرّف عن طريق', options: MEN.ar, say: leSay('ar') },
    abonnes: { label: 'الاشتراكات المقبولة', format: (n) => `${n}`, say: abSay('ar') },
    sortie: { label: 'الثواني لكل مركبة', format: (n) => `${n} ث`, say: soSay('ar') },
    incident: { label: 'ما يحدث', options: EN.ar, say: evSay('ar') },
  },
};
export const CONTROLS = { ...C0, fr: typo(C0.fr) };

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Places · Barrière · Réservation · 2027', title: ['Application', 'parking'], titleSize: 126, subtitle: ['Le panneau dit « complet ».', 'Sept places sont vides.'] },
    compteur: { l: 'fr', title: 'Le compteur dérive', header: `${SPACES} places, un jour d’exemple, il est ${clock('fr', NOW)}`, alt: `Une dalle de pierre avec cent creux ; quatre-vingt-treize contiennent un caillou, sept sont vides. À côté, le nombre affiché par le compteur, le nombre réel, l’écart et le panneau. Dessous, six événements qui trompent le compteur : ${listErr('fr')}. Nombre d’événements pris en charge dans l’ordre, puis véhicules affichés / écart · ${listCompteur('fr')}. Exemple construit.`, shown: 'le compteur affiche', real: 'sur les places', gap: 'écart', panel: 'le panneau dit', full: 'COMPLET', free: (n) => `${n} ${n < 2 ? 'libre' : 'libres'}`, more: 'comptés, mais absents', less: 'présents, mais oubliés', lucky: 'zéro par hasard : les erreurs s’annulent', right: 'zéro, et tout est expliqué', on: 'géré', off: 'à gérer', foot: 'Un creux est une place. Un caillou est un véhicule.' },
    lecture: { l: 'fr', title: 'Dix arrivées, une méthode', header: 'Un caillou dans son creux : la personne passe sans aide', alt: `Dix lignes gravées dans la pierre, une par arrivée d’exemple. Si la méthode suffit, le caillou tombe dans son creux ; sinon il attend devant l’entrée, avec la raison. Méthode, puis arrivées qui passent sans aide sur ${AR.length} · ${listLecture('fr')}. Exemple construit.`, pass: 'passe', box: ['passent sans aide', 'demandent quelqu’un'], weak: 'Sa panne à elle', foot: 'Arrivées choisies pour être difficiles, pas une mesure.' },
    abonnes: { l: 'fr', title: 'Combien d’abonnés pour cent places ?', header: 'La dalle montre l’heure la plus chargée', alt: `Une dalle de cent creux à l’heure la plus chargée : cailloux bleus pour les abonnés, vert olive pour les visiteurs, et les véhicules refusés dehors, près du panier. Dessous, treize rainures, une par heure de 8 h à 20 h. Abonnements, puis heure la plus chargée / véhicules / places restantes / véhicules refusés · ${listAbonnes('fr')}. Exemple construit.`, unit: ['abonnements acceptés', 'pour 100 places'], subs: () => 'abonnés', visit: () => 'visiteurs', left: (n) => (n < 2 ? 'place vide' : 'places vides'), out: 'demi-tours', none: 'personne dehors', hours: 'Véhicules présents, heure par heure', line: '100', box: ['heure la plus chargée', 'places vides à 20 h'], foot: 'Parts de présence fixes, choisies pour l’exemple.' },
    sortie: { l: 'fr', title: 'La sortie, quand tout le monde part', header: `${COME.length} véhicules arrivent à la sortie en ${RUSH.length} minutes`, alt: `Une rainure en lacets mène à la sortie ; elle contient les véhicules qui attendent au pire moment. Dessous, la longueur de la file minute par minute. Secondes par véhicule, puis file la plus longue / dernier dehors / attente du trentième, en minutes et secondes · ${listSortie('fr')}. Exemple construit.`, unit: (n) => ['secondes par véhicule', 'à la barrière'], worst: 'La file au pire moment', empty: 'aucune file', curve: 'La file, minute par minute', min: 'minutes', box: ['plus longue file', 'dernier dehors', 'attente du 30e'], foot: 'Une seule voie. Un calcul simple, pas une prévision.' },
    incident: { l: 'fr', title: 'Quand la sortie se complique', header: 'Un incident, quatre réponses écrites d’avance', alt: `Une sortie taillée dans la pierre, avec sa barre, et quatre tablettes au-dessous : ce que voit la personne au volant, ce que fait la personne au poste, ce que fait le système, ce qui est écrit au journal. Incident, puis signe · ${listIncident('fr')}. Exemple construit.`, foot: 'Une personne doit toujours pouvoir ouvrir.' },
  },
  en: {
    cover: { eyebrow: 'Spaces · Barrier · Reservation · 2027', title: ['Parking', 'app'], titleSize: 150, subtitle: ['The panel says “full”.', 'Seven spaces are empty.'] },
    compteur: { l: 'en', title: 'The counter drifts', header: `${SPACES} spaces, an example day, it is ${clock('en', NOW)}`, alt: `A stone slab with one hundred hollows; ninety-three hold a pebble, seven are empty. Beside it, the number shown by the counter, the real number, the gap and the panel. Below, six events that mislead the counter: ${listErr('en')}. Number of events handled in order, then vehicles shown / gap · ${listCompteur('en')}. Constructed example.`, shown: 'the counter shows', real: 'on the spaces', gap: 'gap', panel: 'the panel says', full: 'FULL', free: (n) => `${n} free`, more: 'counted, but not there', less: 'there, but not counted', lucky: 'zero by chance: the errors cancel out', right: 'zero, and all is explained', on: 'handled', off: 'to handle', foot: 'One hollow is a space. One pebble is a vehicle.' },
    lecture: { l: 'en', title: 'Ten arrivals, one method', header: 'A pebble in its hollow: the person passes without help', alt: `Ten lines carved in the stone, one per example arrival. If the method is enough, the pebble drops in its hollow; if not, it waits at the entrance, with the reason. Method, then arrivals that pass without help out of ${AR.length} · ${listLecture('en')}. Constructed example.`, pass: 'passes', box: ['pass without help', 'need somebody'], weak: 'Its own failure', foot: 'Arrivals chosen to be difficult, not a measurement.' },
    abonnes: { l: 'en', title: 'How many subscriptions for 100 spaces?', header: 'The slab shows the busiest hour', alt: `A slab of one hundred hollows at the busiest hour: blue pebbles for subscribers, olive green for visitors, and the vehicles turned away outside, near the basket. Below, thirteen grooves, one per hour from 8:00 to 20:00. Subscriptions, then busiest hour / vehicles / spaces left / vehicles turned away · ${listAbonnes('en')}. Constructed example.`, unit: ['subscriptions accepted', 'for 100 spaces'], subs: () => 'subscribers', visit: () => 'visitors', left: (n) => (n === 1 ? 'empty space' : 'empty spaces'), out: 'turn back', none: 'nobody outside', hours: 'Vehicles present, hour by hour', line: '100', box: ['the busiest hour', 'empty spaces at 20:00'], foot: 'Fixed shares of presence, chosen for the example.' },
    sortie: { l: 'en', title: 'The exit, when everybody leaves', header: `${COME.length} vehicles reach the exit in ${RUSH.length} minutes`, alt: `A winding groove leads to the exit; it holds the vehicles that wait at the worst moment. Below, the length of the queue minute by minute. Seconds per vehicle, then longest queue / last one out / wait of the thirtieth, in minutes and seconds · ${listSortie('en')}. Constructed example.`, unit: (n) => ['seconds per vehicle', 'at the barrier'], worst: 'The queue at the worst moment', empty: 'no queue', curve: 'The queue, minute by minute', min: 'minutes', box: ['longest queue', 'last one out', 'wait of the 30th'], foot: 'One single lane. A simple computation, not a forecast.' },
    incident: { l: 'en', title: 'When the exit goes wrong', header: 'One incident, four answers written in advance', alt: `An exit cut in the stone, with its bar, and four tablets below: what the driver sees, what the guard does, what the system does, what is written in the log. Incident, then sign · ${listIncident('en')}. Constructed example.`, foot: 'A person must always be able to open.' },
  },
  ar: {
    cover: { eyebrow: 'الأماكن · الحاجز · الحجز · 2027', title: ['تطبيق مواقف', 'السيارات'], titleSize: 118, subtitle: ['اللافتة تقول «ممتلئ».', 'وسبعة أماكن فارغة.'] },
    compteur: { l: 'ar', title: 'العدّاد ينحرف', header: `مئة مكان، يوم من المثال، الساعة ${clock('ar', NOW)}`, alt: `لوح حجري فيه مئة حفرة، في ثلاث وتسعين منها حصاة، وسبع فارغة. إلى جانبه العدد الذي يُظهره العدّاد، والعدد الحقيقي، والفارق، واللافتة. وتحته ستة أحداث تخدع العدّاد: ${listErr('ar')}. عدد الأحداث المعالَجة بالترتيب، ثم المركبات الظاهرة / الفارق · ${listCompteur('ar')}. مثال مركّب.`, shown: 'العدّاد يُظهر', real: 'في الأماكن', gap: 'الفارق', panel: 'اللافتة تقول', full: 'ممتلئ', free: (n) => `أماكن فارغة: ${n}`, more: 'محسوبة، لكنها غير موجودة', less: 'موجودة، لكنها لم تُحسب', lucky: 'صفر بالصدفة: الأخطاء تلغي بعضها', right: 'صفر، ولكل حركة تفسير', on: 'معالَج', off: 'غير معالَج', foot: 'كل حفرة مكان، وكل حصاة مركبة.' },
    lecture: { l: 'ar', title: 'عشر حالات وصول، وطريقة واحدة', header: 'حصاة في حفرتها: الشخص يمرّ بلا مساعدة', alt: `عشرة أسطر منقوشة في الحجر، سطر لكل حالة وصول من المثال. إذا كفت الطريقة نزلت الحصاة في حفرتها، وإلا انتظرت أمام المدخل مع السبب. الطريقة، ثم الحالات التي تمرّ بلا مساعدة من عشر · ${listLecture('ar')}. مثال مركّب.`, pass: 'يمرّ', box: ['يمرّون بلا مساعدة', 'يحتاجون إلى شخص'], weak: 'عطلها الخاص', foot: 'حالات اختيرت لأنها صعبة، وليست قياساً.' },
    abonnes: { l: 'ar', title: 'كم اشتراكاً لمئة مكان؟', header: 'يُظهر اللوح الساعة الأكثر ازدحاماً', alt: `لوح من مئة حفرة في الساعة الأكثر ازدحاماً: حصى أزرق للمشتركين، وأخضر زيتوني للزوار، والمركبات التي لم تجد مكاناً في الخارج قرب السلة. وتحته ثلاثة عشر أخدوداً، واحد لكل ساعة من 8:00 إلى 20:00. الاشتراكات، ثم الساعة الأكثر ازدحاماً / المركبات / الأماكن الباقية / المركبات التي تعود أدراجها · ${listAbonnes('ar')}. مثال مركّب.`, unit: ['اشتراكات مقبولة', 'لمئة مكان'], subs: (n) => (n % 100 < 3 ? 'مشترك' : n % 100 <= 10 ? 'مشتركين' : 'مشتركاً'), visit: () => 'زائراً', left: (n) => (n < 2 ? 'مكان فارغ' : n <= 10 ? 'أماكن فارغة' : 'مكاناً فارغاً'), out: 'تعود أدراجها', none: 'لا أحد ينتظر في الخارج', hours: 'المركبات الموجودة، ساعة بساعة', line: '100', box: ['الساعة الأكثر ازدحاماً', 'أماكن فارغة على 20:00'], foot: 'نسب حضور ثابتة، اختيرت للمثال.' },
    sortie: { l: 'ar', title: 'المخرج، حين يغادر الجميع', header: `${COME.length} مركبة تصل إلى المخرج خلال ${RUSH.length} دقيقة`, alt: `أخدود متعرّج يؤدي إلى المخرج، وفيه المركبات المنتظرة في أصعب لحظة. وتحته طول الطابور دقيقة بدقيقة. الثواني لكل مركبة، ثم أطول طابور / خروج آخر مركبة / انتظار المركبة الثلاثين، بالدقائق والثواني · ${listSortie('ar')}. مثال مركّب.`, unit: (n) => [n <= 10 ? 'ثوانٍ لكل مركبة' : 'ثانية لكل مركبة', 'عند الحاجز'], worst: 'الطابور في أصعب لحظة', empty: 'لا طابور', curve: 'الطابور، دقيقة بدقيقة', min: 'دقائق', box: ['أطول طابور', 'خروج آخر مركبة', 'انتظار الثلاثين'], foot: 'مسلك واحد. حساب بسيط وليس توقعاً.' },
    incident: { l: 'ar', title: 'حين يتعقّد الخروج', header: 'حادث واحد، وأربعة أجوبة مكتوبة مسبقاً', alt: `مخرج منحوت في الحجر مع حاجزه، وتحته أربع لوحات صغيرة: ما يراه السائق، وما يفعله الحارس، وما يفعله البرنامج، وما يُكتب في السجل. الحادث، ثم العلامة · ${listIncident('ar')}. مثال مركّب.`, foot: 'يجب أن يستطيع شخص فتح الحاجز دائماً.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
