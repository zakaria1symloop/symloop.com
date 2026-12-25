// Data, arithmetic and words of the figures of corde-a-linge.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: 18 messages of one morning, one person with four tasks of two days, a
// check that comes back in 2027, 24 late tasks, 40 events of one day for 12 people. The figures, the sentences under them and the check
// script all use the functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; return n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${n} ${few}` : r >= 11 ? `${n} ${many}` : `${n} ${sg}`; };
const taskAr = (n) => arN(n, 'مهمة', 'مهمة واحدة', 'مهمتان', 'مهام', 'مهمة');
const alertAr = (n) => arN(n, 'تنبيه', 'تنبيه واحد', 'تنبيهان', 'تنبيهات', 'تنبيهاً');
export const dec = (l, v) => (l === 'fr' ? String(v).replace('.', ',') : String(v));
const sep = (l) => (l === 'ar' ? '، ' : ', ');
const andList = (l, A) => (A.length < 2 || l === 'ar' ? A.join(' و') : `${A.slice(0, -1).join(sep(l))}${{ fr: ' et ', en: ' and ' }[l]}${A.at(-1)}`);

// ── 1. eighteen messages, nine requests ───────────────────────────────────
export const ME_OPT = ['nom', 'date', 'res']; export const ME_DEF = { nom: true, date: false, res: false };
// what each request says: one person's name, a day or an hour that a calendar can place, a result that can be seen
export const ASK = [
  { nom: 1, date: 1, res: 1 }, { nom: 1, date: 1, res: 0 }, { nom: 1, date: 0, res: 1 }, { nom: 1, date: 0, res: 1 }, { nom: 0, date: 1, res: 1 },
  { nom: 1, date: 0, res: 0 }, { nom: 0, date: 1, res: 0 }, { nom: 0, date: 0, res: 1 }, { nom: 0, date: 0, res: 0 },
];
export const MSG = {
  fr: ['Nadia, envoie le devis signé de la pharmacie au client avant mardi 12 h.', 'Samir, occupe-toi de la vitrine pour jeudi.', 'Karim, il faut six charnières neuves posées sur les portes du fond.', 'Lina, mets les teintes choisies dans le dossier du café avant le week-end.', 'Il nous faut une photo du plafond terminé, demain à 10 h.', 'Walid, tu peux voir ça avec le menuisier ?', 'Quelqu’un peut passer au dépôt lundi à 8 h ?', 'Quelqu’un devrait appeler le fournisseur et commander douze spots.', 'Il faudrait ranger un peu l’entrepôt, dès que possible.'],
  en: ['Nadia, send the pharmacy’s signed quote to the client by Tuesday 12:00.', 'Samir, take care of the shop window for Thursday.', 'Karim, we need six new hinges fitted on the back doors.', 'Lina, put the chosen paints in the café’s folder before the weekend.', 'We need a photo of the finished ceiling, tomorrow at 10:00.', 'Walid, can you see about that with the carpenter?', 'Can someone go by the depot on Monday at 8:00?', 'Someone should call the supplier and order twelve spotlights.', 'The warehouse needs a bit of tidying, as soon as possible.'],
  ar: ['نادية، أرسلي عرض السعر الموقّع إلى زبون الصيدلية قبل الثلاثاء الساعة 12.', 'سمير، اهتم بالواجهة ليوم الخميس.', 'كريم، نحتاج إلى ست مفصلات جديدة مركّبة على الأبواب الخلفية.', 'لينا، ضعي الألوان المختارة في ملف المقهى قبل نهاية الأسبوع.', 'نحتاج إلى صورة للسقف بعد انتهائه، غداً الساعة 10.', 'وليد، هل ترى هذا الأمر مع النجار؟', 'هل يمرّ أحد على المستودع يوم الاثنين الساعة 8؟', 'على أحدهم أن يتصل بالمورّد ويطلب اثني عشر مصباحاً.', 'يجب ترتيب المخزن قليلاً، في أقرب وقت.'],
};
export const TALK = {
  fr: ['Bonjour à tous', 'Photo du comptoir', 'Merci Nadia !', 'C’est quelle rue ?', 'Je suis en route', 'Beau carrelage !', 'Réunion finie', 'Moi aussi, blanc', 'Bon courage'],
  en: ['Good morning all', 'Photo: the counter', 'Thank you, Nadia!', 'Which street?', 'I am on my way', 'Lovely tiles!', 'Meeting over', 'White for me too', 'Good luck'],
  ar: ['صباح الخير للجميع', 'صورة لطاولة البيع', 'شكراً يا نادية!', 'في أي شارع؟', 'أنا في الطريق', 'بلاط جميل!', 'انتهى الاجتماع', 'وأنا أيضاً، بالأبيض', 'بالتوفيق'],
};
export const lacks = (s, i) => ME_OPT.filter((k) => s[k] && !ASK[i][k]);
export const sorted = (s) => { const ix = span(0, ASK.length - 1); const keep = ix.filter((i) => !lacks(s, i).length); return { on: ME_OPT.filter((k) => s[k]), keep, fall: ix.filter((i) => lacks(s, i).length), n: keep.length }; };
const MEW = { fr: { nom: 'un nom', date: 'une date', res: 'un résultat' }, en: { nom: 'a name', date: 'a date', res: 'a result' }, ar: { nom: 'اسم', date: 'موعد', res: 'نتيجة' } };
// the examples said aloud: the weakest request that still holds, the best one that slips
const says = (i) => ME_OPT.reduce((a, k) => a + ASK[i][k], 0);
const quote = (l, i) => (l === 'en' ? `“${MSG.en[i]}”` : l === 'fr' ? `« ${MSG.fr[i]} »` : `«${MSG.ar[i]}»`);
const meSay = (l) => (s) => { const q = sorted(s); const n = q.on.length; const w = (L) => andList(l, L.map((k) => MEW[l][k])); const p = n ? ` (${q.on.map((k) => MEW[l][k]).join(sep(l))})` : ''; const h = q.keep.reduce((a, b) => (says(b) < says(a) ? b : a)); const f = q.fall.reduce((a, b) => (a === undefined || says(b) > says(a) ? b : a), undefined); const miss = f === undefined ? '' : w(lacks(s, f)); const last = ASK.length - 1;
  if (l === 'fr') return `${n} ${s2(l, n, 'condition exigée', 'conditions exigées')} sur 3${p} : ${q.n} ${s2(l, q.n, 'demande tient', 'demandes tiennent')} sur ${ASK.length}. ${f === undefined ? `Rien ne glisse, pas même ${quote(l, last)}, sans nom, sans date, sans résultat.` : `Celle-ci tient : ${quote(l, h)} Celle-là glisse : ${quote(l, f)} Il manque ${miss}.`} ${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'condition', 'conditions')} required out of 3${p}: ${q.n} ${s2(l, q.n, 'request holds', 'requests hold')} out of ${ASK.length}. ${f === undefined ? `Nothing slips, not even ${quote(l, last)} with no name, no date and no result.` : `This one holds: ${quote(l, h)} This one slips: ${quote(l, f)} Missing: ${miss}.`} ${EX.en}`;
  return `الشروط المطلوبة: ${n} من 3${p}. الطلبات التي ثبتت: ${q.n} من ${ASK.length}. ${f === undefined ? `لا شيء ينزلق، ولا حتى ${quote(l, last)} وهو بلا اسم ولا موعد ولا نتيجة.` : `هذا الطلب ثابت: ${quote(l, h)} وهذا انزلق: ${quote(l, f)} ما ينقصه: ${miss}.`} ${EX.ar}`; };

// ── 2. how many tasks open at once ────────────────────────────────────────
export const SI = { min: 1, max: 4, step: 1, def: 4 }; export const JOBS = 4; export const NEED = 4; // half-days in one task
// one person, one half-day at a time, taking the open tasks in turn; a finished task lets the next one in, at the end of the turn
export const simulate = (k) => { const left = Array(JOBS).fill(NEED); const open = span(0, k - 1); const from = open.map(() => 0); let next = k; const work = []; const end = [];
  for (let h = 1; open.length; h += 1) { const t = open.shift(); work.push(t); left[t] -= 1; if (left[t]) open.push(t); else { end[t] = h / 2; if (next < JOBS) { open.push(next); from[next] = h; next += 1; } } }
  return { work, end, from, days: work.length / 2, avg: end.reduce((a, x) => a + x, 0) / JOBS, first: Math.min(...end) }; };
export const moment = (l, d) => { const day = Math.ceil(d); const full = d === day; return { fr: `${full ? 'fin' : 'milieu'} du jour ${day}`, en: `${full ? 'end' : 'middle'} of day ${day}`, ar: `${full ? 'نهاية' : 'منتصف'} اليوم ${day}` }[l]; };
const siSay = (l) => (k) => { const q = simulate(k); const w = q.end.map((d) => moment(l, d)); const a = dec(l, q.avg);
  if (l === 'fr') return `${k} ${s2(l, k, 'tâche ouverte', 'tâches ouvertes')} à la fois. Livraisons : ${andList(l, w)}. En moyenne ${a} jours, pour les mêmes ${q.days} jours de travail. ${EX.fr}`;
  if (l === 'en') return `${k} ${s2(l, k, 'task', 'tasks')} open at a time. Deliveries: ${andList(l, w)}. On average ${a} days, for the same ${q.days} days of work. ${EX.en}`;
  return `المهام المفتوحة معاً: ${k}. التسليم: ${w.join('، ')}. المتوسط: ${a} ${Number.isInteger(q.avg) ? 'أيام' : 'يوم'}، والعمل نفسه في كل الحالات: ${q.days} أيام. ${EX.ar}`; };

// ── 3. a task that comes back, in 2027 ────────────────────────────────────
export const RE_OPT = ['prevu', 'fait', 'dimanche', 'ouvrable']; export const RE_DEF = 'prevu';
const D = (m, d) => new Date(Date.UTC(2027, m - 1, d)); const plus = (x, n) => new Date(x.getTime() + n * 864e5);
export const PLANNED = D(2, 1); export const DONE = D(2, 9); export const LATE = (DONE - PLANNED) / 864e5; export const EVERY = 30;
export const off = (x) => x.getUTCDay() === 5 || x.getUTCDay() === 6; // constructed company: Friday and Saturday are the weekend
const nextWork = (x) => { let y = x; while (off(y)) y = plus(y, 1); return y; };
const move = (x) => { const to = nextWork(x); return { at: to, was: to - x ? x : null }; };
const firstSunday = (m) => { let x = D(m, 1); while (x.getUTCDay() !== 0) x = plus(x, 1); return x; };
const lastWork = (m) => { const end = plus(D(m + 1, 1), -1); let x = end; while (off(x)) x = plus(x, -1); return { at: x, was: end - x ? end : null }; };
export const NEXT = 4;
export const dates = (k) => ({
  prevu: () => span(1, NEXT).map((i) => move(plus(PLANNED, i * EVERY))),
  fait: () => span(1, NEXT).map((i) => move(plus(DONE, i * EVERY))),
  dimanche: () => span(3, 2 + NEXT).map((m) => ({ at: firstSunday(m), was: null })),
  ouvrable: () => span(2, 1 + NEXT).map((m) => lastWork(m)),
}[k]());
const DAYS = { fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] };
export const MONTHS = { fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin'], en: ['January', 'February', 'March', 'April', 'May', 'June'], ar: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان'] };
export const dow = (l, x) => DAYS[l][x.getUTCDay()]; const dd = (l, x) => (l === 'fr' && x.getUTCDate() === 1 ? '1er' : `${x.getUTCDate()}`);
export const shortDay = (l, x) => `${dow(l, x)} ${dd(l, x)}`; export const longDay = (l, x) => `${shortDay(l, x)} ${MONTHS[l][x.getUTCMonth()]}`;
export const dated = (l, q) => longDay(l, q.at) + (q.was ? { fr: ` (au lieu du ${shortDay(l, q.was)})`, en: ` (instead of ${shortDay(l, q.was)})`, ar: ` (بدلاً من ${shortDay(l, q.was)})` }[l] : '');
const REH = {
  fr: { prevu: 'Tous les 30 jours, comptés depuis la date prévue', fait: '30 jours après le jour où c’est fait', dimanche: 'Le premier dimanche du mois', ouvrable: 'Le dernier jour ouvré du mois' },
  en: { prevu: 'Every 30 days, counted from the planned date', fait: '30 days after the day it is done', dimanche: 'The first Sunday of the month', ouvrable: 'The last working day of the month' },
  ar: { prevu: 'كل 30 يوماً، من التاريخ المخطَّط', fait: 'بعد 30 يوماً من يوم الإنجاز', dimanche: 'أول أحد من الشهر', ouvrable: 'آخر يوم عمل في الشهر' },
};
const REG = {
  fr: { prevu: 'Le retard ne déplace pas la suite : bon pour ce qui doit garder son calendrier', fait: 'Le retard déplace la suite : bon pour ce qui s’use en servant', dimanche: 'Facile à retenir : bon pour une habitude d’équipe', ouvrable: 'La règle recule quand le mois finit un week-end : bon pour ce qui clôt un mois' },
  en: { prevu: 'The delay does not move the rest: good for what must keep its calendar', fait: 'The delay moves the rest: good for what wears out with use', dimanche: 'Easy to remember: good for a team habit', ouvrable: 'The rule steps back when the month ends on a weekend: good for what closes a month' },
  ar: { prevu: 'التأخر لا يحرّك ما بعده: يصلح لما يجب أن يحفظ مواعيده', fait: 'التأخر يحرّك ما بعده: يصلح لما يبلى بالاستعمال', dimanche: 'سهلة التذكر: تصلح لعادة الفريق', ouvrable: 'تتراجع القاعدة حين ينتهي الشهر بعطلة: تصلح لما يختم الشهر' },
};
const reSay = (l) => (k) => { const w = dates(k).map((q) => dated(l, q)).join(sep(l));
  return l === 'ar' ? `${REH.ar[k]}. المواعيد الأربعة التالية: ${w}. ${REG.ar[k]}. ${EX.ar}` : l === 'fr' ? `${REH.fr[k]}. Les quatre dates suivantes : ${w}. ${REG.fr[k]}. ${EX.fr}` : `${REH.en[k]}. The next four dates: ${w}. ${REG.en[k]}. ${EX.en}`; };

// ── 4. twenty-four late tasks, four ways of sorting them ──────────────────
export const SO_OPT = ['assigne', 'attendu', 'age', 'client']; export const SO_DEF = 'assigne';
export const ROLES = ['S', 'K', 'A', 'W', 'M']; // sales, stock, accounts, workshop, manager
// [role it is assigned to, role we are waiting for today, days late, a customer is waiting]
export const LATES = [
  ['S', 'S', 2, 1], ['S', 'M', 6, 1], ['S', 'M', 12, 1], ['S', 'M', 5, 1], ['K', 'K', 1, 0], ['K', 'K', 3, 0], ['K', 'S', 4, 1], ['K', 'M', 7, 0],
  ['K', 'M', 9, 1], ['K', 'M', 14, 0], ['K', 'M', 8, 1], ['K', 'W', 2, 1], ['A', 'A', 3, 0], ['A', 'M', 5, 0], ['A', 'M', 11, 0], ['W', 'W', 2, 1],
  ['W', 'W', 6, 1], ['W', 'W', 4, 0], ['W', 'K', 10, 1], ['W', 'M', 13, 1], ['W', 'M', 8, 0], ['W', 'S', 1, 1], ['M', 'M', 15, 0], ['M', 'A', 21, 0],
].map(([by, wait, days, client]) => ({ by, wait, days, client }));
const KEYOF = { assigne: (q) => q.by, attendu: (q) => q.wait, age: (q) => (q.days <= 3 ? 'a3' : q.days <= 10 ? 'a10' : 'a99'), client: (q) => (q.client ? 'c1' : 'c0') };
const ORDER = { assigne: ROLES, attendu: ROLES, age: ['a3', 'a10', 'a99'], client: ['c1', 'c0'] };
export const groups = (k) => ORDER[k].map((g) => { const ix = span(0, LATES.length - 1).filter((i) => KEYOF[k](LATES[i]) === g).sort((a, b) => LATES[b].days - LATES[a].days || a - b); return { g, ix, n: ix.length }; });
export const largest = (k) => groups(k).reduce((a, b) => (b.n > a.n ? b : a));
export const elsewhere = (g) => LATES.filter((q) => q.by === g && q.wait !== g).length; export const moved = LATES.filter((q) => q.by !== q.wait).length;
export const GN = {
  fr: { S: 'Commercial', K: 'Stock', A: 'Comptabilité', W: 'Atelier', M: 'Responsable', a3: '3 jours ou moins', a10: 'De 4 à 10 jours', a99: 'Plus de 10 jours', c1: 'Un client attend', c0: 'Interne' },
  en: { S: 'Sales', K: 'Stock', A: 'Accounts', W: 'Workshop', M: 'Manager', a3: '3 days or fewer', a10: '4 to 10 days', a99: 'More than 10 days', c1: 'A customer is waiting', c0: 'Internal' },
  ar: { S: 'المبيعات', K: 'المخزون', A: 'المحاسبة', W: 'الورشة', M: 'المسؤول', a3: '3 أيام أو أقل', a10: 'من 4 إلى 10 أيام', a99: 'أكثر من 10 أيام', c1: 'زبون ينتظر', c0: 'داخلية' },
};
const old = groups('age').at(-1).n; const oldM = groups('age').at(-1).ix.filter((i) => LATES[i].wait === 'M').length;
export const FIG4 = { old, oldM, moved, stockElse: elsewhere('K') };
const SOH = { fr: { assigne: 'Par personne assignée', attendu: 'Par personne attendue', age: 'Par âge', client: 'Par client' }, en: { assigne: 'By person assigned', attendu: 'By person we are waiting for', age: 'By age', client: 'By customer' }, ar: { assigne: 'حسب من كُلّف بالمهمة', attendu: 'حسب من ننتظره', age: 'حسب العمر', client: 'حسب الزبون' } };
// two short lines, drawn in the figure and said in the sentence
export const DOIT = {
  fr: { assigne: ['Ne pressez pas encore le stock :', `${FIG4.stockElse} de ces 8 tâches attendent quelqu’un d’autre.`], attendu: ['Commencez lundi par ces 12 réponses :', 'elles libèrent la moitié de la corde.'], age: [`Les ${old} plus vieilles servent-elles encore ?`, 'Puis une nouvelle date pour ces 11.'], client: ['Appelez d’abord pour ces 13 tâches,', 'avec une date que vous pourrez tenir.'] },
  en: { assigne: ['Do not press the stock team yet:', `${FIG4.stockElse} of these 8 tasks wait for somebody else.`], attendu: ['Start Monday with these 12 answers:', 'they free half of the line.'], age: [`Are the ${old} oldest still useful?`, 'Then a new date for these 11.'], client: ['First call about these 13 tasks,', 'with a date you can keep.'] },
  ar: { assigne: ['لا تستعجلوا المخزون الآن:', `${FIG4.stockElse} من هذه المهام الثماني تنتظر شخصاً آخر.`], attendu: ['ابدؤوا الاثنين بهذه الإجابات الاثنتي عشرة:', 'فهي تحرّر نصف الحبل.'], age: [`هل ما زالت أقدم ${old} مهام مفيدة؟`, 'ثم موعد جديد لهذه المهام الإحدى عشرة.'], client: ['اتصلوا أولاً بشأن هذه المهام الثلاث عشرة،', 'بموعد تستطيعون الوفاء به.'] },
};
const soSay = (l) => (k) => { const G = groups(k); const b = largest(k); const w = G.map((g) => `${GN[l][g.g]} (${g.n})`).join(sep(l)); const act = DOIT[l][k].join(' ');
  if (l === 'fr') return `${SOH.fr[k]}, les ${LATES.length} tâches en retard : ${w}. Le plus grand groupe : ${GN.fr[b.g]}, ${b.n} tâches. ${act} ${EX.fr}`;
  if (l === 'en') return `${SOH.en[k]}, the ${LATES.length} late tasks: ${w}. The largest group: ${GN.en[b.g]}, ${b.n} tasks. ${act} ${EX.en}`;
  return `${SOH.ar[k]}، المهام المتأخرة وعددها ${LATES.length}: ${w}. أكبر مجموعة: ${GN.ar[b.g]}، ${taskAr(b.n)}. ${act} ${EX.ar}`; };

// ── 5. forty events, twelve people ────────────────────────────────────────
export const AL_OPT = ['conc', 'soi', 'resume', 'nuit']; export const AL_DEF = { conc: false, soi: false, resume: false, nuit: false };
export const PEOPLE = 12;
// type (c created, m comment, f file, d date changed, t finished, v checked), who acts, who is concerned (people 0 to 11 written 0 to b),
// ! urgent, * outside working hours; in the order of the day
export const EVENTS = 'c606* d8238* f808!* m818a* m50a* c235a f90249 d1169 v005 m323a c22389 f505! f669ab c518a ca49a t5136 v81678 mb24b c2467 db13b! m808 t1346b m727 vb3b c9158b d55678 m94579 t8168 d115! m545b t703a t7134 m9359 d405 t61246 m5579 fb4a* m368b!* fb01ab* t60256*'
  .split(' ').map((e) => { const [, type, by, who, u, n] = e.match(/^(\w)(\w)(\w+)(!?)(\*?)$/); return { type, by: parseInt(by, 12), who: [...who].map((x) => parseInt(x, 12)), urgent: !!u, night: !!n }; });
export const URG = EVENTS.filter((e) => e.urgent).length; export const NIGHT = EVENTS.filter((e) => e.night).length;
// an urgent alert always leaves at once; a summary counts for one alert, for each person who has something in it. The night rule keeps
// what is not urgent until the morning and delivers it as one summary too
export const alerts = (s) => { const box = span(1, PEOPLE).map(() => ({ urgent: 0, now: 0, held: 0 }));
  EVENTS.forEach((e) => (s.conc ? e.who : span(0, PEOPLE - 1)).filter((p) => !(s.soi && p === e.by)).forEach((p) => { box[p][e.urgent ? 'urgent' : s.resume || (s.nuit && e.night) ? 'held' : 'now'] += 1; }));
  const add = (f) => box.reduce((a, b) => a + f(b), 0); const urgent = add((b) => b.urgent); const now = add((b) => b.now); const sums = add((b) => (b.held ? 1 : 0)); const total = urgent + now + sums;
  return { on: AL_OPT.filter((k) => s[k]), box, urgent, now, sums, total, each: Math.round(total / PEOPLE), exact: total % PEOPLE === 0 }; };
const ALN = { fr: { conc: 'les personnes concernées', soi: 'pas à soi-même', resume: 'résumé à 8 h', nuit: 'nuit calme' }, en: { conc: 'people concerned', soi: 'not to oneself', resume: 'summary at 8:00', nuit: 'quiet night' }, ar: { conc: 'المعنيون فقط', soi: 'إلا صاحب الإجراء', resume: 'ملخص الساعة 8:00', nuit: 'ليل هادئ' } };
const alSay = (l) => (s) => { const q = alerts(s); const n = q.on.length; const p = n ? ` (${q.on.map((k) => ALN[l][k]).join(sep(l))})` : ''; const idle = s.resume && s.nuit;
  if (l === 'fr') return `${n} ${s2(l, n, 'règle active', 'règles actives')} sur ${AL_OPT.length}${p} : ${q.total} alertes pour ${PEOPLE} personnes, ${q.exact ? 'soit' : 'soit environ'} ${q.each} chacune${q.sums ? `, dont ${q.sums} résumés en tout` : ''}. Urgent : ${URG} événements sur ${URG} partent tout de suite, ${q.urgent} alertes.${idle ? ' La règle de nuit ne retire rien de plus : le résumé a déjà tout calmé.' : ''} ${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'rule', 'rules')} active out of ${AL_OPT.length}${p}: ${q.total} alerts for ${PEOPLE} people, ${q.exact ? '' : 'about '}${q.each} each${q.sums ? `, including ${q.sums} summaries in all` : ''}. Urgent: ${URG} events out of ${URG} leave at once, ${q.urgent} alerts.${idle ? ' The night rule removes nothing more: the summary has already calmed everything.' : ''} ${EX.en}`;
  return `القواعد المفعّلة: ${n} من ${AL_OPT.length}${p}. المجموع: ${alertAr(q.total)} لعدد ${PEOPLE} شخصاً، أي ${q.exact ? '' : 'نحو '}${q.each} لكل شخص${q.sums ? `، ومنها ملخصات عددها ${q.sums}` : ''}. العاجل: ${URG} أحداث من ${URG} تصل فوراً، في ${alertAr(q.urgent)}.${idle ? ' قاعدة الليل لا تنقص شيئاً هنا، فالملخص هدّأ كل شيء.' : ''} ${EX.ar}`; };

export const CONTROLS = {
  fr: {
    messages: { label: 'Avant de devenir une tâche, il faut', options: { nom: 'Un nom', date: 'Une date', res: 'Un résultat' }, say: meSay('fr') },
    seche: { label: 'Tâches ouvertes à la fois', format: (v) => `${v}`, say: siSay('fr') },
    revient: { label: 'Cela revient', options: { prevu: '30 jours après la date prévue', fait: '30 jours après le jour fait', dimanche: 'Premier dimanche', ouvrable: 'Dernier jour ouvré' }, say: reSay('fr') },
    attente: { label: 'Trier les 24 tâches', options: { assigne: 'Par personne assignée', attendu: 'Par personne attendue', age: 'Par âge', client: 'Client ou interne' }, say: soSay('fr') },
    sonne: { label: 'Règles', options: { conc: 'Les personnes concernées', soi: 'Pas à soi-même', resume: 'Résumé à 8 h', nuit: 'Nuit calme' }, say: alSay('fr') },
  },
  en: {
    messages: { label: 'Before it becomes a task, it needs', options: { nom: 'A name', date: 'A date', res: 'A result' }, say: meSay('en') },
    seche: { label: 'Tasks open at a time', format: (v) => `${v}`, say: siSay('en') },
    revient: { label: 'It comes back', options: { prevu: '30 days after the planned date', fait: '30 days after the day done', dimanche: 'First Sunday', ouvrable: 'Last working day' }, say: reSay('en') },
    attente: { label: 'Sort the 24 tasks', options: { assigne: 'By person assigned', attendu: 'By person awaited', age: 'By age', client: 'Customer or internal' }, say: soSay('en') },
    sonne: { label: 'Rules', options: { conc: 'People concerned', soi: 'Not to oneself', resume: 'Summary at 8:00', nuit: 'Quiet night' }, say: alSay('en') },
  },
  ar: {
    messages: { label: 'قبل أن يصبح مهمة، يلزمه', options: { nom: 'اسم', date: 'موعد', res: 'نتيجة' }, say: meSay('ar') },
    seche: { label: 'المهام المفتوحة معاً', format: (v) => `${v}`, say: siSay('ar') },
    revient: { label: 'متى تعود', options: { prevu: '30 يوماً بعد التاريخ المخطَّط', fait: '30 يوماً بعد يوم الإنجاز', dimanche: 'أول أحد', ouvrable: 'آخر يوم عمل' }, say: reSay('ar') },
    attente: { label: 'ترتيب المهام الـ24', options: { assigne: 'حسب المكلَّف', attendu: 'حسب من ننتظره', age: 'حسب العمر', client: 'زبون أو داخلية' }, say: soSay('ar') },
    sonne: { label: 'القواعد', options: { conc: 'المعنيون فقط', soi: 'إلا صاحب الإجراء', resume: 'ملخص الساعة 8:00', nuit: 'ليل هادئ' }, say: alSay('ar') },
  },
};

// ── what is drawn ─────────────────────────────────────────────────────────
const A5 = (s) => alerts(s); const NONE = A5(AL_DEF); const FULL = A5({ conc: 1, soi: 1, resume: 1, nuit: 1 }); const CONC = A5({ conc: 1 });
const av = (l) => span(1, 4).map((k) => dec(l, simulate(k).avg));
const cnt = (s) => sorted(s).n;
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Équipes, magasins, chantiers · 2027', title: ['Application', 'gestion', 'des tâches'], titleSize: 100, subtitle: ['Une tâche, c’est du linge sur une corde.', 'La pince, c’est le nom écrit dessus.'] },
    messages: { l: 'fr', title: 'Un matin dans le groupe', header: '18 messages inventés, dont 9 demandes', alt: `Neuf demandes écrites sur neuf draps, trois cordes. Une pince ronde : un nom. Une pince carrée : une date. Une pince triangulaire : un résultat. Un drap à qui il manque une pince exigée glisse. Avec un nom, ${cnt({ nom: 1 })} demandes tiennent sur 9 ; une date, ${cnt({ date: 1 })} ; un résultat, ${cnt({ res: 1 })} ; les trois ensemble, ${cnt({ nom: 1, date: 1, res: 1 })}. En bas, une bassine avec les neuf messages qui ne demandent rien. Exemple construit.`, peg: { nom: 'un nom', date: 'une date', res: 'un résultat' }, held: ['demande tient', 'demandes tiennent'], of: 'sur 9', on: ['condition exigée', 'conditions exigées'], basin: '9 messages qui ne demandent rien', foot: 'Exemple construit. Messages et prénoms inventés.' },
    seche: { l: 'fr', title: 'Une personne, quatre tâches', header: '2 jours de travail chacune, reçues le même matin', alt: `Une corde et quatre draps, le temps va du jour 1 au jour 8. Un carré numéroté : une demi-journée travaillée, sèche. Un carré à goutte : la tâche est ouverte mais attend, mouillée. Tâches ouvertes à la fois et livraison moyenne : 1, ${av('fr')[0]} jours ; 2, ${av('fr')[1]} ; 3, ${av('fr')[2]} ; 4, ${av('fr')[3]}. Le travail total reste de 8 jours. Exemple construit.`, day: 'Jour', task: 'Tâche', done: 'livrée', wait: 'dans la bassine', cards: ['ouvertes', 'première livraison', 'livraison moyenne'], days: ['jours', 'jours'], leg: ['une demi-journée faite', 'ouverte, mais elle attend'], foot: 'Exemple construit. Toujours 8 jours de travail.' },
    revient: { l: 'fr', title: 'La tâche qui revient', header: 'Vérifier l’éclairage de secours du magasin, en 2027', alt: `Cinq cordes, de février à juin 2027. Prévu lundi 1er février, fait mardi 9 février, 8 jours de retard. Quatre règles. Depuis la date prévue : ${dates('prevu').map((q) => dated('fr', q)).join(', ')}. Depuis le jour fait : ${dates('fait').map((q) => dated('fr', q)).join(', ')}. Premier dimanche : ${dates('dimanche').map((q) => dated('fr', q)).join(', ')}. Dernier jour ouvré : ${dates('ouvrable').map((q) => dated('fr', q)).join(', ')}. Exemple construit.`, way: REH.fr, plan: 'prévu', made: 'fait', late: '8 jours de retard', next: 'Les quatre dates suivantes', good: { prevu: 'Pour ce qui doit garder son calendrier', fait: 'Pour ce qui s’use en servant', dimanche: 'Pour une habitude d’équipe', ouvrable: 'Pour ce qui clôt un mois' }, band: 'vendredi et samedi', foot: 'Exemple construit. Week-end : vendredi et samedi.' },
    attente: { l: 'fr', title: 'Les mêmes 24 chaussettes', header: '24 tâches en retard, quatre façons de les trier', alt: `Vingt-quatre chaussettes, une par tâche en retard, avec le nombre de jours de retard. ${SO_OPT.map((k) => `${SOH.fr[k]} : ${groups(k).map((g) => `${GN.fr[g.g]} (${g.n})`).join(', ')}.`).join(' ')} Exemple construit.`, tasks: ['tâche', 'tâches'], big: 'Le plus grand groupe', leg: 'Motif : à qui la tâche est assignée', star: 'un client attend', num: 'le nombre : jours de retard', foot: 'Exemple construit. 24 tâches, toujours les mêmes.' },
    sonne: { l: 'fr', title: 'Ce qui fait sonner les téléphones', header: `40 événements en un jour, ${PEOPLE} personnes`, alt: `Douze cordes, une par personne, et une pince par alerte. Sans règle : ${NONE.total} alertes, ${NONE.each} par personne. Aux seules personnes concernées : ${CONC.total}. Avec les quatre règles : ${FULL.total}, dont ${FULL.urgent} urgentes et ${FULL.sums} résumés. Les urgences partent toujours tout de suite. Exemple construit.`, all: ['alerte', 'alertes'], each: 'par personne', about: 'environ', urg: 'urgentes, tout de suite', rule: { conc: 'Seulement les personnes concernées', soi: 'Pas celle qui a fait l’action', resume: 'Le reste dans un résumé à 8 h', nuit: 'Rien la nuit, sauf l’urgent' }, leg: ['urgente', 'ordinaire', 'résumé'], foot: 'Exemple construit. Une pince : une alerte.' },
  },
  en: {
    cover: { eyebrow: 'Teams, shops, sites · 2027', title: ['Task', 'management', 'app'], titleSize: 100, subtitle: ['A task is laundry on a line.', 'The peg is the name written on it.'] },
    messages: { l: 'en', title: 'One morning in the group', header: '18 invented messages, 9 of them requests', alt: `Nine requests written on nine sheets, three lines. A round peg: a name. A square peg: a date. A triangular peg: a result. A sheet that lacks a required peg slips. With a name, ${cnt({ nom: 1 })} requests hold out of 9; a date, ${cnt({ date: 1 })}; a result, ${cnt({ res: 1 })}; all three together, ${cnt({ nom: 1, date: 1, res: 1 })}. Below, a basin with the nine messages that ask for nothing. Constructed example.`, peg: { nom: 'a name', date: 'a date', res: 'a result' }, held: ['request holds', 'requests hold'], of: 'out of 9', on: ['condition required', 'conditions required'], basin: '9 messages that ask for nothing', foot: 'Constructed example. Invented messages and names.' },
    seche: { l: 'en', title: 'One person, four tasks', header: '2 days of work each, received the same morning', alt: `One line and four sheets, time runs from day 1 to day 8. A numbered square: a half-day worked, dry. A square with a drop: the task is open but waits, wet. Tasks open at a time and average delivery: 1, ${av('en')[0]} days; 2, ${av('en')[1]}; 3, ${av('en')[2]}; 4, ${av('en')[3]}. The total work stays 8 days. Constructed example.`, day: 'Day', task: 'Task', done: 'delivered', wait: 'in the basin', cards: ['open', 'first delivery', 'average delivery'], days: ['days', 'days'], leg: ['a half-day done', 'open, but waiting'], foot: 'Constructed example. Always 8 days of work.' },
    revient: { l: 'en', title: 'The task that comes back', header: 'Check the shop’s emergency lighting, in 2027', alt: `Five lines, from February to June 2027. Planned Monday 1 February, done Tuesday 9 February, 8 days late. Four rules. From the planned date: ${dates('prevu').map((q) => dated('en', q)).join(', ')}. From the day done: ${dates('fait').map((q) => dated('en', q)).join(', ')}. First Sunday: ${dates('dimanche').map((q) => dated('en', q)).join(', ')}. Last working day: ${dates('ouvrable').map((q) => dated('en', q)).join(', ')}. Constructed example.`, way: REH.en, plan: 'planned', made: 'done', late: '8 days late', next: 'The next four dates', good: { prevu: 'For what must keep its calendar', fait: 'For what wears out with use', dimanche: 'For a team habit', ouvrable: 'For what closes a month' }, band: 'Friday and Saturday', foot: 'Constructed example. Weekend: Friday and Saturday.' },
    attente: { l: 'en', title: 'The same 24 socks', header: '24 late tasks, four ways of sorting them', alt: `Twenty-four socks, one per late task, with the number of days late. ${SO_OPT.map((k) => `${SOH.en[k]}: ${groups(k).map((g) => `${GN.en[g.g]} (${g.n})`).join(', ')}.`).join(' ')} Constructed example.`, tasks: ['task', 'tasks'], big: 'The largest group', leg: 'Pattern: who the task is assigned to', star: 'a customer waits', num: 'the number: days late', foot: 'Constructed example. 24 tasks, always the same.' },
    sonne: { l: 'en', title: 'What makes the phones ring', header: `40 events in one day, ${PEOPLE} people`, alt: `Twelve lines, one per person, and one peg per alert. With no rule: ${NONE.total} alerts, ${NONE.each} per person. Only to the people concerned: ${CONC.total}. With all four rules: ${FULL.total}, including ${FULL.urgent} urgent and ${FULL.sums} summaries. Urgent ones always leave at once. Constructed example.`, all: ['alert', 'alerts'], each: 'per person', about: 'about', urg: 'urgent, at once', rule: { conc: 'Only the people concerned', soi: 'Not the person who did the action', resume: 'The rest in one summary at 8:00', nuit: 'Nothing at night, except urgent' }, leg: ['urgent', 'ordinary', 'summary'], foot: 'Constructed example. One peg: one alert.' },
  },
  ar: {
    cover: { eyebrow: 'فرق ومحلات وورشات · 2027', title: ['تطبيق', 'إدارة المهام'], titleSize: 112, subtitle: ['المهمة غسيل على حبل.', 'والمشبك هو الاسم المكتوب عليها.'] },
    messages: { l: 'ar', title: 'صباح واحد في المجموعة', header: '18 رسالة من نسج الخيال، منها 9 طلبات', alt: `تسعة طلبات مكتوبة على تسع قطع قماش وثلاثة حبال. مشبك دائري: اسم. مشبك مربع: موعد. مشبك مثلث: نتيجة. القطعة التي ينقصها مشبك مطلوب تنزلق. مع شرط الاسم يثبت ${cnt({ nom: 1 })} من 9، ومع الموعد ${cnt({ date: 1 })}، ومع النتيجة ${cnt({ res: 1 })}، ومع الثلاثة معاً ${cnt({ nom: 1, date: 1, res: 1 })}. وفي الأسفل طست فيه الرسائل التسع التي لا تطلب شيئاً. مثال مركّب.`, peg: { nom: 'اسم', date: 'موعد', res: 'نتيجة' }, held: ['طلب ثابت', 'طلبات ثابتة'], of: 'من 9', on: ['شرط مطلوب', 'شروط مطلوبة'], basin: '9 رسائل لا تطلب شيئاً', foot: 'مثال مركّب. الرسائل والأسماء من نسج الخيال.' },
    seche: { l: 'ar', title: 'شخص واحد وأربع مهام', header: 'يومان من العمل لكل مهمة، وصلت كلها في صباح واحد', alt: `حبل وأربع قطع قماش، والزمن من اليوم 1 إلى اليوم 8 من اليمين إلى اليسار. مربع عليه رقم: نصف يوم من العمل، جاف. مربع فيه قطرة: المهمة مفتوحة لكنها تنتظر، مبللة. عدد المهام المفتوحة معاً ومتوسط التسليم بالأيام: 1 ثم ${av('ar')[0]}، و2 ثم ${av('ar')[1]}، و3 ثم ${av('ar')[2]}، و4 ثم ${av('ar')[3]}. ومجموع العمل يبقى 8 أيام. مثال مركّب.`, day: 'اليوم', task: 'المهمة', done: 'سُلّمت', wait: 'في الطست', cards: ['مفتوحة معاً', 'أول تسليم', 'متوسط التسليم'], days: ['أيام', 'يوم'], leg: ['نصف يوم أُنجز', 'مفتوحة لكنها تنتظر'], foot: 'مثال مركّب. العمل دائماً 8 أيام.' },
    revient: { l: 'ar', title: 'المهمة التي تعود', header: 'فحص إنارة الطوارئ في المحل، سنة 2027', alt: `خمسة حبال من فيفري إلى جوان 2027، من اليمين إلى اليسار. كان الموعد الاثنين 1 فيفري، وأُنجز الفحص الثلاثاء 9 فيفري، بتأخر 8 أيام. أربع قواعد. من التاريخ المخطَّط: ${dates('prevu').map((q) => dated('ar', q)).join('، ')}. من يوم الإنجاز: ${dates('fait').map((q) => dated('ar', q)).join('، ')}. أول أحد: ${dates('dimanche').map((q) => dated('ar', q)).join('، ')}. آخر يوم عمل: ${dates('ouvrable').map((q) => dated('ar', q)).join('، ')}. مثال مركّب.`, way: REH.ar, plan: 'الموعد', made: 'أُنجز', late: 'تأخر 8 أيام', next: 'المواعيد الأربعة التالية', good: { prevu: 'لما يجب أن يحفظ مواعيده', fait: 'لما يبلى بالاستعمال', dimanche: 'لعادة الفريق', ouvrable: 'لما يختم الشهر' }, band: 'الجمعة والسبت', foot: 'مثال مركّب. العطلة: الجمعة والسبت.' },
    attente: { l: 'ar', title: 'الجوارب الـ24 نفسها', header: '24 مهمة متأخرة، وأربع طرق لترتيبها', alt: `أربعة وعشرون جورباً، جورب لكل مهمة متأخرة، وعليه عدد أيام التأخر. ${SO_OPT.map((k) => `${SOH.ar[k]}: ${groups(k).map((g) => `${GN.ar[g.g]} (${g.n})`).join('، ')}.`).join(' ')} مثال مركّب.`, tasks: ['مهمة', 'مهام'], big: 'أكبر مجموعة', leg: 'النقش: من كُلّف بالمهمة', star: 'زبون ينتظر', num: 'العدد: أيام التأخر', foot: 'مثال مركّب. المهام الـ24 نفسها دائماً.' },
    sonne: { l: 'ar', title: 'ما الذي يجعل الهواتف ترنّ؟', header: `40 حدثاً في يوم واحد، و${PEOPLE} شخصاً`, alt: `اثنا عشر حبلاً، حبل لكل شخص، ومشبك لكل تنبيه. بلا أي قاعدة: ${alertAr(NONE.total)}، أي ${NONE.each} لكل شخص. للمعنيين فقط: ${CONC.total}. ومع القواعد الأربع: ${FULL.total}، منها ${FULL.urgent} عاجلة وملخصات عددها ${FULL.sums}. والعاجل يصل دائماً فوراً. مثال مركّب.`, all: ['تنبيه', 'تنبيه'], each: 'لكل شخص', about: 'نحو', urg: 'عاجلة، تصل فوراً', rule: { conc: 'للمعنيين فقط', soi: 'إلا صاحب الإجراء', resume: 'والباقي في ملخص الساعة 8:00', nuit: 'لا شيء ليلاً إلا العاجل' }, leg: ['عاجل', 'عادي', 'ملخص'], foot: 'مثال مركّب. كل مشبك: تنبيه واحد.' },
  },
};
