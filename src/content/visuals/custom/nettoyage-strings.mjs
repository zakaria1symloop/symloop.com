// Data and words of the figures of nettoyage.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example about one cleaning company: "Site B", "Site C",
// "Site D", "Agent 1" to "Agent 4", every area, task, date, time, surface and count is an invented placeholder. The
// frequencies, the alert after 15 minutes, the next-visit deadline and the signal on two inspections are settings of the
// example: each company sets its own with its client.
// No amount of money and no percentage anywhere. No cleaning advice: tasks are names and frequencies only.
const iso = (x) => '⁦' + x + '⁩';
export const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const p2 = (n) => String(n).padStart(2, '0');
const D = (s) => new Date(`${s}T00:00:00Z`);
export const addDays = (s, n) => { const d = D(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const weekday = (s) => D(s).getUTCDay(); // 0 = Sunday … 6 = Saturday
export const dmy = (s) => `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}`;
export const dm = (s) => `${s.slice(8, 10)}/${s.slice(5, 7)}`;
// Site B is visited from Sunday to Thursday
export const isVisit = (s) => weekday(s) !== 5 && weekday(s) !== 6;
export const nextVisit = (s) => { let d = s; while (!isVisit(d)) d = addDays(d, 1); return d; };

// ── 1. the specification of Site B, April 2027: six areas, twelve tasks ──
export const DAYS = 30;
export const day = (d) => `2027-04-${p2(d)}`;
export const ZONES = ['acc', 'bur', 'reu', 'san', 'cui', 'esc'];
// [area, task, frequency (v = every visit, w = every week, m = every month), weekday or day of the month]
export const TASKS = [
  ['acc', 'sol', 'v'], ['acc', 'vitres', 'm', 5],
  ['bur', 'corb', 'v'], ['bur', 'mob', 'w', 1],
  ['reu', 'table', 'v'], ['reu', 'solreu', 'w', 2], ['reu', 'lampes', 'm', 9],
  ['san', 'lav', 'v'],
  ['cui', 'plan', 'v'], ['cui', 'plac', 'w', 3],
  ['esc', 'marches', 'w', 0], ['esc', 'rampe', 'm', 20],
];
export const isDue = ([, , f, r], d) => {
  const s = day(d);
  if (!isVisit(s)) return false;
  if (f === 'v') return true;
  if (f === 'w') return weekday(s) === r;
  return nextVisit(day(r)) === s;
};
export const dueOn = (d) => TASKS.filter((t) => isDue(t, d));
export const countOn = (d) => { const l = dueOn(d); const n = (f) => l.filter((t) => t[2] === f).length; return { v: n('v'), w: n('w'), m: n('m'), all: l.length }; };
export const PLAN_DEF = 20;
export const ALL_DAYS = Array.from({ length: DAYS }, (_, i) => i + 1);
export const VISITS = ALL_DAYS.filter((d) => isVisit(day(d)));
export const MONTH_TASKS = VISITS.reduce((a, d) => a + dueOn(d).length, 0);
// a monthly task whose date is not a visit day
export const MOVED = TASKS.filter((t) => t[2] === 'm' && !isVisit(day(t[3]))).map((t) => ({ t, from: t[3], to: Number(nextVisit(day(t[3])).slice(8, 10)) }));

// ── 2. the survey of Site D and its quote ──
// [level, m², floor type, areas, windows]
export const FLOORS = [['rdc', 180, 'car', 5, 8], ['n1', 160, 'moq', 6, 10], ['n2', 160, 'moq', 6, 10], ['n3', 120, 'par', 4, 6]];
const sum = (k, l = FLOORS) => l.reduce((a, f) => a + f[k], 0);
export const SV = { m2: sum(1), zones: sum(3), win: sum(4), v1: sum(1, FLOORS.slice(0, 3)) };
export const byType = (k) => FLOORS.filter((f) => f[2] === k).reduce((a, f) => a + f[1], 0);
export const SV_DAY = '2027-03-18';
export const SV_OK = '2027-03-25';

// ── 3. an agent absent at 06:00, Wednesday 21/04/2027 ──
export const AB_DAY = day(21);
export const AB_T0 = 330; export const AB_T1 = 570; // 05:30 → 09:30
export const AB_FROM = 360; export const AB_LEN = 120; export const AB_OPEN = 540;
export const AB_ALERT = 15; // minutes without a clock-in before the alert, a setting of the example
export const AB_TRIP = 25; // Agent 2's trip, minutes
export const AB_YES = AB_FROM + AB_ALERT + 5; // Agent 2 accepts
export const AB_OPT = ['present', 'veille', 'sans'];
export const AB_DEF = 'sans';
export const abCase = (v) => {
  const start = v === 'present' ? AB_FROM + 2 : v === 'veille' ? AB_FROM : AB_YES + AB_TRIP;
  return { who: v === 'present' ? 1 : 2, start, end: start + AB_LEN, alert: v === 'sans' ? AB_FROM + AB_ALERT : null, need: v !== 'present' };
};
export const AB_TASKS = countOn(21).all;
// candidates: [agent, knows the site, free, trip in minutes]
export const AB_CAND = [[2, 1, 1, AB_TRIP], [3, 0, 1, 10], [4, 1, 0, 15]];

// ── 4. the inspection of 13/04/2027 and the three before ──
export const IN_DATES = ['2027-03-02', '2027-03-16', '2027-03-30', '2027-04-13'];
export const IN_PAST = [6, 5, 4]; // areas "conforme" out of 6
export const IN_ON = ['san', 'esc']; // areas to redo at the start
export const IN_MIN = 5; // signal when two inspections in a row are below this count
export const IN_NEXT = nextVisit(addDays(IN_DATES[3], 1));
export const inState = (redo) => { const ok = ZONES.length - redo; return { ok, redo, signal: ok < IN_MIN && IN_PAST[2] < IN_MIN }; };

// ── 5. the April report of Site B ──
export const RP = {
  visits: VISITS.length, replaced: [8, 21], locked: 6, caught: 7,
  tasks: MONTH_TASKS, late: dueOn(6).filter((t) => t[0] === 'reu').length,
  inspections: [13, 27], redo: IN_ON.length, anomalies: 3, closed: 2,
};
RP.zones = RP.inspections.length * ZONES.length;
// the entrance windows, once a month: the 5th or the next visit, over six months
export const WIN_MONTHS = ['2026-11', '2026-12', '2027-01', '2027-02', '2027-03', '2027-04'].map((m) => nextVisit(`${m}-05`));
export const WIN_MISS = 3; // index of the month missed, then caught up at the next visit
export const WIN_CAUGHT = nextVisit(addDays(WIN_MONTHS[WIN_MISS], 1));

// ── words ────────────────────────────────────────────────────────────────
const WD = {
  fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
};
const ZN = {
  fr: { acc: 'Accueil', bur: 'Bureaux', reu: 'Réunion', san: 'Sanitaires', cui: 'Cuisine', esc: 'Escalier' },
  en: { acc: 'Entrance', bur: 'Offices', reu: 'Meeting room', san: 'Washrooms', cui: 'Kitchen', esc: 'Staircase' },
  ar: { acc: 'المدخل', bur: 'المكاتب', reu: 'قاعة الاجتماع', san: 'دورات المياه', cui: 'المطبخ', esc: 'السلّم' },
};
const TN = {
  fr: { sol: 'sol', vitres: 'vitres', corb: 'corbeilles', mob: 'mobilier', table: 'table', solreu: 'sol', lampes: 'lampes', lav: 'lavabos et sol', plan: 'plan de travail', plac: 'placards', marches: 'marches', rampe: 'rampe' },
  en: { sol: 'floor', vitres: 'windows', corb: 'bins', mob: 'furniture', table: 'table', solreu: 'floor', lampes: 'lamps', lav: 'basins and floor', plan: 'worktop', plac: 'cupboards', marches: 'steps', rampe: 'handrail' },
  ar: { sol: 'الأرضية', vitres: 'الزجاج', corb: 'سلال المهملات', mob: 'الأثاث', table: 'الطاولة', solreu: 'الأرضية', lampes: 'المصابيح', lav: 'المغاسل والأرضية', plan: 'سطح العمل', plac: 'الخزائن', marches: 'الدرجات', rampe: 'الدرابزين' },
};
export const WORDS = { WD, ZN, TN };
const L3 = (lang, fr, en, ar) => (lang === 'fr' ? fr : lang === 'en' ? en : ar);
const list = (lang, a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(lang === 'ar' ? '، ' : ', ')}${L3(lang, ' et ', ' and ', ' و')}${a[a.length - 1]}`);
const n = (lang, x) => (lang === 'ar' ? iso(x) : String(x));
// a task as drawn in its room: name, then when it is due
export const taskLabel = (lang, [, k, f, r]) => {
  const nm = TN[lang][k];
  if (f === 'v') return nm;
  if (f === 'w') return `${nm} · ${WD[lang][r]}`;
  return L3(lang, `${nm} · le ${r}`, `${nm} · on the ${r}${r === 20 || r === 9 || r === 5 ? 'th' : ''}`, `${nm} · يوم ${iso(r)}`);
};
const zoneTask = (lang, t) => `${ZN[lang][t[0]]} · ${TN[lang][t[1]]}`;
const longDay = (lang, d) => L3(lang, `${WD.fr[weekday(day(d))]} ${d === 1 ? '1er' : d} avril 2027`, `${WD.en[weekday(day(d))]} ${d} April 2027`, `${WD.ar[weekday(day(d))]} ${iso(d)} أفريل ${iso(2027)}`);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
// the line that explains a monthly task moved to the next visit, on both days
export function moveNote(lang, d) {
  const m = MOVED.find((x) => x.from === d || x.to === d);
  if (!m) return '';
  const nm = TN[lang][m.t[1]];
  if (m.from === d) return L3(lang, `${cap(nm)} : date un jour sans visite, passées au ${m.to}`, `${cap(nm)}: date on a day with no visit, moved to the ${m.to}th`, `${nm}: التاريخ يوم بلا زيارة، انتقلت إلى يوم ${iso(m.to)}`);
  return L3(lang, `${cap(nm)} : prévues le ${m.from}, un ${WD.fr[weekday(day(m.from))]}, à faire aujourd’hui`, `${cap(nm)}: planned for the ${m.from}th, a ${WD.en[weekday(day(m.from))]}, due today`, `${nm}: مبرمجة يوم ${iso(m.from)}، وهو يوم ${WD.ar[weekday(day(m.from))]}، وتُنجز اليوم`);
}
// the same, short, as drawn beside the date
export function moveShort(lang, d) {
  const m = MOVED.find((x) => x.from === d || x.to === d);
  if (!m) return '';
  const nm = TN[lang][m.t[1]];
  return L3(lang, `${cap(nm)} : date du ${m.from} passée au ${m.to}`, `${cap(nm)}: moved from the ${m.from}th to ${m.to}th`, `${nm}: من يوم ${iso(m.from)} إلى يوم ${iso(m.to)}`);
}
function planSay(lang, d) {
  const k = countOn(d); const l = dueOn(d); const note = moveNote(lang, d); const ex = L3(lang, 'Exemple construit.', 'Constructed example.', 'مثال مركّب.');
  if (!isVisit(day(d))) return `${cap(longDay(lang, d))}${L3(lang, ' : pas de visite sur Site B, aucune tâche à faire.', ': no visit at Site B, no task due.', ': لا زيارة في الموقع ب، ولا مهمة مطلوبة.')}${note ? ` ${note}.` : ''} ${ex}`;
  const names = (f) => list(lang, l.filter((t) => t[2] === f).map((t) => zoneTask(lang, t)));
  if (lang === 'fr') return `${cap(longDay('fr', d))}, visite de Site B : ${k.all} tâches dans la liste de l’agent. À chaque visite : ${k.v}. De la semaine : ${k.w}${k.w ? ` (${names('w')})` : ''}. Du mois : ${k.m}${k.m ? ` (${names('m')})` : ''}.${note ? ` ${note}.` : ''} ${ex}`;
  if (lang === 'en') return `${longDay('en', d)}, visit to Site B: ${k.all} tasks on the agent’s list. Every visit: ${k.v}. Weekly: ${k.w}${k.w ? ` (${names('w')})` : ''}. Monthly: ${k.m}${k.m ? ` (${names('m')})` : ''}.${note ? ` ${note}.` : ''} ${ex}`;
  return `${longDay('ar', d)}، زيارة الموقع ب: عدد المهام في قائمة العون ${iso(k.all)}. في كل زيارة: ${iso(k.v)}. أسبوعية: ${iso(k.w)}${k.w ? ` (${names('w')})` : ''}. شهرية: ${iso(k.m)}${k.m ? ` (${names('m')})` : ''}.${note ? ` ${note}.` : ''} ${ex}`;
}
function planAlt(lang) {
  const z = ZONES.map((k) => `${ZN[lang][k]} (${TASKS.filter((t) => t[0] === k).map((t) => `${taskLabel(lang, t)}${t[2] === 'v' ? L3(lang, ' à chaque visite', ' every visit', ' في كل زيارة') : ''}`).join(lang === 'ar' ? '، ' : ', ')})`).join(lang === 'ar' ? '؛ ' : ' ; ').replace(/ ;/g, lang === 'en' ? ';' : ' ;');
  const tot = (f) => VISITS.reduce((a, d) => a + countOn(d)[f], 0);
  return L3(lang,
    `Le plan d’un étage construit pour l’exemple, Site B : un couloir et six zones, avec leurs tâches et leur fréquence. ${z}. Site B est visité du dimanche au jeudi. Faites varier le jour d’avril 2027 : les tâches dues s’allument dans leur zone, et les compteurs disent combien sont de chaque visite, de la semaine et du mois. Une tâche du mois dont la date tombe un vendredi ou un samedi passe à la visite suivante : les lampes, prévues le 9, sont faites le 11. Sur le mois : ${VISITS.length} visites et ${MONTH_TASKS} tâches, dont ${tot('v')} de chaque visite, ${tot('w')} de la semaine et ${tot('m')} du mois. Au départ, le mardi 20 : ${countOn(20).all} tâches. Exemple construit.`,
    `The plan of one floor constructed for the example, Site B: a corridor and six areas, with their tasks and how often each is due. ${z}. Site B is visited from Sunday to Thursday. Change the day of April 2027: the tasks due light up in their area, and the counters say how many are for every visit, weekly and monthly. A monthly task whose date falls on a Friday or a Saturday moves to the next visit: the lamps, planned for the 9th, are done on the 11th. Over the month: ${VISITS.length} visits and ${MONTH_TASKS} tasks, of which ${tot('v')} for every visit, ${tot('w')} weekly and ${tot('m')} monthly. At the start, Tuesday 20: ${countOn(20).all} tasks. Constructed example.`,
    `مخطّط طابق مركّب للمثال، الموقع ب: رواق وست مناطق، بمهامها وتكرارها. ${z}. ويُزار الموقع ب من الأحد إلى الخميس. غيّروا اليوم من شهر أفريل ${iso(2027)}: تُضاء المهام المطلوبة في منطقتها، وتقول العدّادات كم منها لكل زيارة، وكم أسبوعية، وكم شهرية. والمهمة الشهرية التي يقع تاريخها يوم جمعة أو سبت تنتقل إلى الزيارة التالية: المصابيح، المبرمجة يوم ${iso(9)}، تُنجز يوم ${iso(11)}. وفي الشهر كله: ${iso(VISITS.length)} زيارة و${iso(MONTH_TASKS)} مهمة، منها ${iso(tot('v'))} لكل زيارة، و${iso(tot('w'))} أسبوعية، و${iso(tot('m'))} شهرية. في البداية، الثلاثاء ${iso(20)}: عدد المهام ${iso(countOn(20).all)}. مثال مركّب.`);
}

function abSay(lang, v) {
  const k = abCase(v); const T = (m) => n(lang, hm(m));
  if (lang === 'fr') {
    const h = `Mercredi ${dmy(AB_DAY)}, Site B, visite prévue de ${T(AB_FROM)} à ${T(AB_FROM + AB_LEN)} avec Agent 1.`;
    if (v === 'present') return `${h} Agent 1 pointe à ${T(k.start)} : aucune alerte, personne à remplacer. Le client voit la visite faite de ${T(k.start)} à ${T(k.end)}, ${AB_TASKS} tâches sur ${AB_TASKS}. Exemple construit.`;
    if (v === 'veille') return `${h} Agent 1 prévient la veille à 19:00. Le logiciel propose Agent 2, qui connaît le site et qui est libre ; le superviseur valide, Agent 2 accepte à 19:20, et le client est prévenu. Visite faite de ${T(k.start)} à ${T(k.end)}, ${AB_TASKS} tâches sur ${AB_TASKS}. Exemple construit.`;
    return `${h} Personne n’a pointé : à ${T(k.alert)}, le superviseur reçoit une alerte. Agent 2 connaît le site, est libre et se trouve à ${AB_TRIP} min ; il accepte à ${T(AB_YES)}, et le client est prévenu du décalage. Visite faite de ${T(k.start)} à ${T(k.end)}, avant l’ouverture de ${T(AB_OPEN)}. Exemple construit.`;
  }
  if (lang === 'en') {
    const h = `Wednesday ${dmy(AB_DAY)}, Site B, visit planned from ${T(AB_FROM)} to ${T(AB_FROM + AB_LEN)} with Agent 1.`;
    if (v === 'present') return `${h} Agent 1 clocks in at ${T(k.start)}: no alert, nobody to replace. The client sees the visit done from ${T(k.start)} to ${T(k.end)}, ${AB_TASKS} tasks out of ${AB_TASKS}. Constructed example.`;
    if (v === 'veille') return `${h} Agent 1 gives notice the day before at 19:00. The software suggests Agent 2, who knows the site and is free; the supervisor confirms, Agent 2 accepts at 19:20, and the client is told. Visit done from ${T(k.start)} to ${T(k.end)}, ${AB_TASKS} tasks out of ${AB_TASKS}. Constructed example.`;
    return `${h} Nobody has clocked in: at ${T(k.alert)}, the supervisor gets an alert. Agent 2 knows the site, is free and is ${AB_TRIP} min away; Agent 2 accepts at ${T(AB_YES)}, and the client is told of the delay. Visit done from ${T(k.start)} to ${T(k.end)}, before the ${T(AB_OPEN)} opening. Constructed example.`;
  }
  const h = `الأربعاء ${iso(dmy(AB_DAY))}، الموقع ب، زيارة مبرمجة من ${T(AB_FROM)} إلى ${T(AB_FROM + AB_LEN)} مع العون ${iso(1)}.`;
  if (v === 'present') return `${h} يسجّل العون ${iso(1)} حضوره على ${T(k.start)}: لا تنبيه، ولا أحد لتعويضه. ويرى الزبون الزيارة منجزة من ${T(k.start)} إلى ${T(k.end)}، والمهام ${iso(AB_TASKS)} من ${iso(AB_TASKS)}. مثال مركّب.`;
  if (v === 'veille') return `${h} يُعلم العون ${iso(1)} بغيابه عشية الموعد على ${iso('19:00')}. ويقترح البرنامج العون ${iso(2)}، الذي يعرف الموقع وهو متاح؛ فيؤكّد المشرف، ويقبل العون ${iso(2)} على ${iso('19:20')}، ويُبلَّغ الزبون. وتُنجز الزيارة من ${T(k.start)} إلى ${T(k.end)}، والمهام ${iso(AB_TASKS)} من ${iso(AB_TASKS)}. مثال مركّب.`;
  return `${h} لم يسجّل أحد حضوره: على ${T(k.alert)}، يتلقّى المشرف تنبيهاً. العون ${iso(2)} يعرف الموقع، وهو متاح، وعلى بعد ${iso(AB_TRIP)} دقيقة؛ فيقبل على ${T(AB_YES)}، ويُبلَّغ الزبون بالتأخّر. وتُنجز الزيارة من ${T(k.start)} إلى ${T(k.end)}، قبل الافتتاح على ${T(AB_OPEN)}. مثال مركّب.`;
}

function inSay(lang, st) {
  const on = ZONES.filter((z) => st[z]); const k = inState(on.length); const N = ZONES.length; const nm = list(lang, on.map((z) => ZN[lang][z]));
  if (lang === 'fr') return `Contrôle du ${dmy(IN_DATES[3])}, Site B : ${k.ok} zone${k.ok > 1 ? 's' : ''} conforme${k.ok > 1 ? 's' : ''} sur ${N}, ${k.redo} à reprendre${on.length ? ` (${nm})` : ''}. Tâches de reprise créées : ${k.redo}${on.length ? `, pour la visite du ${dmy(IN_NEXT)}` : ''}. ${k.signal ? `Deuxième contrôle de suite sous ${IN_MIN} zones conformes : le site est signalé au responsable.` : `Pas de signal : il faut deux contrôles de suite sous ${IN_MIN} zones conformes.`} Exemple construit.`;
  if (lang === 'en') return `Inspection of ${dmy(IN_DATES[3])}, Site B: ${k.ok} area${k.ok === 1 ? '' : 's'} passed out of ${N}, ${k.redo} to redo${on.length ? ` (${nm})` : ''}. Redo tasks created: ${k.redo}${on.length ? `, for the visit of ${dmy(IN_NEXT)}` : ''}. ${k.signal ? `Second inspection in a row below ${IN_MIN} areas passed: the site is flagged to the manager.` : `No flag: it takes two inspections in a row below ${IN_MIN} areas passed.`} Constructed example.`;
  return `تفتيش يوم ${iso(dmy(IN_DATES[3]))}، الموقع ب: المناطق المطابقة ${iso(k.ok)} من ${iso(N)}، والمناطق للإعادة ${iso(k.redo)}${on.length ? ` (${nm})` : ''}. ومهام الإعادة المنشأة: ${iso(k.redo)}${on.length ? `، لزيارة ${iso(dmy(IN_NEXT))}` : ''}. ${k.signal ? `ثاني تفتيش على التوالي بأقل من ${iso(IN_MIN)} مناطق مطابقة: يُنبَّه المسؤول إلى الموقع.` : `لا تنبيه: يلزم تفتيشان على التوالي بأقل من ${iso(IN_MIN)} مناطق مطابقة.`} مثال مركّب.`;
}

export const CONTROLS = {
  fr: {
    plan: { label: 'Jour d’avril 2027', format: (d) => `${d}/04`, say: (d) => planSay('fr', d) },
    absence: { label: '06:00 · Agent 1', options: ['Il pointe à 06:02', 'Absent, prévenu la veille', 'Absent, sans prévenir'], say: (v) => abSay('fr', v) },
    inspection: { label: 'Zones à reprendre', options: ZONES.map((z) => ZN.fr[z]), say: (st) => inSay('fr', st) },
  },
  en: {
    plan: { label: 'Day of April 2027', format: (d) => `${d}/04`, say: (d) => planSay('en', d) },
    absence: { label: '06:00 · Agent 1', options: ['Clocks in at 06:02', 'Absent, notice the day before', 'Absent, no notice'], say: (v) => abSay('en', v) },
    inspection: { label: 'Areas to redo', options: ZONES.map((z) => ZN.en[z]), say: (st) => inSay('en', st) },
  },
  ar: {
    plan: { label: `اليوم من أفريل ${iso(2027)}`, format: (d) => iso(`${d}/04`), say: (d) => planSay('ar', d) },
    absence: { label: `${iso('06:00')} · العون ${iso(1)}`, options: [`يسجّل حضوره على ${iso('06:02')}`, 'غائب، أعلم عشية الموعد', 'غائب دون إعلام'], say: (v) => abSay('ar', v) },
    inspection: { label: 'المناطق للإعادة', options: ZONES.map((z) => ZN.ar[z]), say: (st) => inSay('ar', st) },
  },
};

const CAND = (lang) => AB_CAND.map(([a, k, f, trip]) => ({
  name: L3(lang, `Agent ${a}`, `Agent ${a}`, `العون ${iso(a)}`),
  rows: [[k, L3(lang, 'connaît le site', 'knows the site', 'يعرف الموقع')], [f, L3(lang, f ? 'libre' : 'occupé, Site C', f ? 'free' : 'busy, Site C', f ? 'متاح' : 'مشغول، الموقع ج')], [1, L3(lang, `trajet ${trip} min`, `${trip} min away`, `الطريق ${iso(trip)} دقيقة`)]],
}));
const months = { fr: ['nov.', 'déc.', 'janv.', 'févr.', 'mars', 'avril'], en: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'], ar: ['نوفمبر', 'ديسمبر', 'جانفي', 'فيفري', 'مارس', 'أفريل'] };

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Nettoyage · propreté · Algérie · 2027', title: ['Logiciel société', 'de nettoyage'], titleSize: 62, subtitle: ['Quelle zone, quelle tâche, quel jour ;', 'le service fait, comparé au promis ;', 'un contrôle que le client peut lire'], counts: [[String(ZONES.length), 'zones'], [String(VISITS.length), 'visites'], [String(MONTH_TASKS), 'tâches en avril']], zones: ZN.fr },
    plan: {
      title: 'Un étage, six zones, un jour du mois', alt: planAlt('fr'),
      header: 'Faites varier le jour · exemple construit', lead: 'Chaque zone porte ses tâches ; chaque tâche sait quel jour elle est due.',
      zones: ZN.fr, task: (t) => taskLabel('fr', t), legend: ['à chaque visite', 'chaque semaine', 'chaque mois', 'pas de visite'],
      month: 'Avril 2027 · Site B, du dimanche au jeudi',
      dayTitle: (d) => `${cap(WD.fr[weekday(day(d))])} ${dmy(day(d))} · ${isVisit(day(d)) ? 'visite' : 'pas de visite'}`, note: (d) => moveShort('fr', d),
      counts: ['chaque visite', 'semaine', 'mois', 'à faire'],
      line1: 'La tâche du mois ne dépend plus de la mémoire de personne.', foot: 'Exemple construit : site, zones, tâches et fréquences inventés.',
    },
    releve: {
      title: 'Un relevé sur place, puis un devis',
      alt: `L’immeuble de Site D, construit pour l’exemple, vu en coupe pendant un relevé sur téléphone le ${dmy(SV_DAY)} : rez-de-chaussée 180 m², carrelage, 5 zones, 8 vitres ; 1er étage 160 m², moquette, 6 zones, 10 vitres ; 2e étage 160 m², moquette, 6 zones, 10 vitres ; 3e étage 120 m², parquet, 4 zones, 6 vitres. Total : ${SV.m2} m², ${SV.zones} zones, ${SV.win} vitres ; par type de sol : carrelage ${byType('car')} m², moquette ${byType('moq')} m², parquet ${byType('par')} m². La version 1 du devis, faite de mémoire, comptait 3 niveaux et ${SV.v1} m² : le 3e étage manquait. La version 2, faite depuis le relevé, compte 4 niveaux et ${SV.m2} m² ; le client l’a acceptée le ${dmy(SV_OK)}. Aucun montant. Exemple construit : site, surfaces et dates inventés.`,
      header: `Site D, relevé le ${dmy(SV_DAY)} · exemple construit`, lead: 'Le devis part de ce qui a été compté dans l’immeuble, étage par étage.',
      build: 'L’immeuble', levels: { rdc: 'Rez-de-chaussée', n1: '1er étage', n2: '2e étage', n3: '3e étage' }, types: { car: 'carrelage', moq: 'moquette', par: 'parquet' },
      meta: (z, w) => `${z} zones · ${w} vitres`, missed: 'absent de la version 1', phone: 'Relevé sur téléphone', totals: [[String(SV.m2), 'm²'], [String(SV.zones), 'zones'], [String(SV.win), 'vitres']], byFloor: 'm² par type de sol',
      quote: 'Le devis et ses versions', v: [['V1', `de mémoire · 3 niveaux · ${SV.v1} m²`, 'remplacée'], ['V2', `depuis le relevé · 4 niveaux · ${SV.m2} m²`, `acceptée ${dm(SV_OK)}`]],
      line1: 'Un étage oublié se voit avant la signature, pas après.', foot: 'Exemple construit : site, surfaces et dates inventés ; aucun montant.',
    },
    absence: {
      title: '06:00, un agent n’est pas là',
      alt: `Un mercredi matin construit pour l’exemple, le ${dmy(AB_DAY)}, sur Site B : visite prévue de 06:00 à 08:00 avec Agent 1, ouverture du client à 09:00. Trois situations à choisir. Agent 1 pointe à 06:02 : aucune alerte, visite de 06:02 à 08:02. Agent 1 a prévenu la veille à 19:00 : Agent 2 le remplace, visite de 06:00 à 08:00. Agent 1 est absent sans prévenir : alerte au superviseur à 06:15, Agent 2 accepte à 06:20, trajet de ${AB_TRIP} min, visite de 06:45 à 08:45, avant l’ouverture. Les remplaçants possibles : Agent 2 connaît le site et il est libre (proposé) ; Agent 3 est libre mais ne connaît pas le site ; Agent 4 connaît le site mais il est occupé sur Site C. En bas, ce que le client voit dans chaque cas. Exemple construit.`,
      header: 'Choisissez la situation · exemple construit', lead: `Site B, mercredi ${dmy(AB_DAY)} : le bureau le sait avant le client.`,
      state: { present: 'Agent 1 est arrivé', veille: 'Agent 1 a prévenu la veille à 19:00', sans: 'Agent 1 est absent, sans prévenir' },
      planned: 'prévu · Agent 1', done: (a) => `fait · Agent ${a}`, alert: `${hm(AB_FROM + AB_ALERT)} · alerte au superviseur`, noAlert: 'aucune alerte', early: 'remplacement validé la veille', open: 'ouverture',
      candTitle: { present: 'Remplaçants possibles : pas nécessaire', other: 'Remplaçants possibles' }, cand: CAND('fr'), pick: 'proposé', other: 'non proposé',
      clientTitle: 'Ce que le client voit',
      client: { present: ['Visite faite de 06:02 à 08:02', `${AB_TASKS} tâches faites sur ${AB_TASKS}`], veille: ['La veille à 19:20 : « un remplaçant viendra demain »', `Visite faite de 06:00 à 08:00 · ${AB_TASKS} tâches sur ${AB_TASKS}`], sans: ['À 06:20 : « arrivée à 06:45, visite décalée »', `Visite faite de 06:45 à 08:45 · ${AB_TASKS} tâches sur ${AB_TASKS}`] },
      line1: 'Le logiciel propose ; le superviseur décide.', foot: 'Exemple construit : site, agents, heures et trajets inventés.',
    },
    inspection: {
      title: 'Le contrôle du superviseur, zone par zone',
      alt: `Le contrôle de Site B, le ${dmy(IN_DATES[3])}, construit pour l’exemple : six zones, chacune tamponnée « conforme » ou « à reprendre ». Choisissez les zones à reprendre : une tâche de reprise se crée pour chacune, à la visite du ${dmy(IN_NEXT)}, et les compteurs changent. En dessous, la tendance du site en nombre de zones conformes sur ${ZONES.length} : ${IN_DATES.slice(0, 3).map((d, i) => `${dm(d)}, ${IN_PAST[i]}`).join(' ; ')} ; puis le contrôle du ${dm(IN_DATES[3])}. Quand deux contrôles de suite comptent moins de ${IN_MIN} zones conformes, le site est signalé au responsable. Au départ, Sanitaires et Escalier à reprendre : 4 zones conformes, 2 reprises créées, site signalé. Exemple construit.`,
      header: `Choisissez les zones à reprendre · exemple construit`, lead: `Site B, contrôle du ${dmy(IN_DATES[3])} : un résultat simple par zone.`,
      zones: ZN.fr, ok: 'CONFORME', redo: 'À REPRENDRE',
      taskTitle: 'Reprises créées', taskSub: `visite du ${dm(IN_NEXT)}`, none: 'rien à reprendre',
      trend: 'Zones conformes, quatre contrôles', dates: IN_DATES.map(dm), counts: ['conformes', 'à reprendre', 'reprises créées'],
      signal: `Deux contrôles de suite sous ${IN_MIN} : site signalé au responsable`, calm: `Pas de signal : il en faut deux de suite sous ${IN_MIN}`,
      line1: 'Trois contrôles en baisse se voient avant le départ du client.', foot: 'Exemple construit : zones, dates et résultats inventés.',
    },
    rapport: {
      title: 'Le mois du client, promis et fait',
      alt: `Le rapport d’avril 2027 de Site B, construit pour l’exemple. À gauche, le calendrier du mois : ${RP.visits} visites prévues du dimanche au jeudi, toutes faites, dont ${RP.replaced.length} par un remplaçant (le 8 et le 21) ; le 6, la salle de réunion était fermée à clé, ses ${RP.late} tâches ont été rattrapées le 7 ; deux contrôles, le 13 et le 27. À droite, les comptes : ${RP.tasks} tâches prévues, ${RP.tasks - RP.late} faites le jour prévu et ${RP.late} rattrapées ; ${RP.zones} zones contrôlées, ${RP.zones - RP.redo} conformes et ${RP.redo} reprises, comptées à part des ${RP.tasks} tâches ; ${RP.anomalies} anomalies signalées, ${RP.closed} closes et ${RP.anomalies - RP.closed} ouverte. En bas, les vitres de l’accueil, une fois par mois, le 5 ou à la visite suivante : ${WIN_MONTHS.map(dmy).join(', ')} ; celles du ${dm(WIN_MONTHS[WIN_MISS])} ont été manquées, puis rattrapées le ${dm(WIN_CAUGHT)}. Exemple construit.`,
      header: 'Rapport d’avril 2027, Site B · exemple construit', lead: 'Ce qui était prévu, ce qui a été fait, et ce qui a été rattrapé.',
      wd: ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'], calTitle: 'Avril 2027', legend: ['visite faite', 'par un remplaçant', 'salle fermée, rattrapée le 7', 'contrôle'],
      rows: [['Visites', String(RP.visits), `${RP.visits} faites, ${RP.replaced.length} par un remplaçant`], ['Tâches', String(RP.tasks), `${RP.tasks - RP.late} à la date, ${RP.late} rattrapées`], ['Zones contrôlées', String(RP.zones), `${RP.zones - RP.redo} conformes, ${RP.redo} reprises`], ['Anomalies signalées', String(RP.anomalies), `${RP.closed} closes, ${RP.anomalies - RP.closed} ouverte`]],
      winTitle: 'Vitres de l’accueil · une fois par mois, le 5 ou la visite suivante', months: months.fr, dates: WIN_MONTHS.map(dm), done: 'faites', caught: `→ ${dm(WIN_CAUGHT)}`,
      winNote: `Février : manquées le ${dm(WIN_MONTHS[WIN_MISS])}, vues sur la liste, rattrapées le ${dm(WIN_CAUGHT)}`,
      line1: 'Le mois manqué porte une date, au lieu d’un doute.', foot: 'Exemple construit : visites, tâches, dates et comptes inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Cleaning companies · Algeria · 2027', title: ['Cleaning company', 'software'], titleSize: 56, subtitle: ['Which area, which task, which day:', 'the service done, against the one', 'promised, in a report for the client'], counts: [[String(ZONES.length), 'areas'], [String(VISITS.length), 'visits'], [String(MONTH_TASKS), 'tasks in April']], zones: { ...ZN.en, reu: 'Meeting', san: 'Toilets' } },
    plan: {
      title: 'One floor, six areas, one day of the month', alt: planAlt('en'),
      header: 'Change the day · constructed example', lead: 'Each area carries its tasks; each task knows which day it is due.',
      zones: ZN.en, task: (t) => taskLabel('en', t).replace('on the ', ''), legend: ['every visit', 'every week', 'every month', 'no visit'],
      month: 'April 2027 · Site B, Sunday to Thursday',
      dayTitle: (d) => `${WD.en[weekday(day(d))]} ${dmy(day(d))} · ${isVisit(day(d)) ? 'visit' : 'no visit'}`, note: (d) => moveShort('en', d),
      counts: ['every visit', 'weekly', 'monthly', 'to do'],
      line1: 'The monthly task no longer depends on anyone’s memory.', foot: 'Constructed example: site, areas, tasks and frequencies invented.',
    },
    releve: {
      title: 'A survey on site, then a quote',
      alt: `The building of Site D, constructed for the example, seen in section during a survey on a phone on ${dmy(SV_DAY)}: ground floor 180 m², tiles, 5 areas, 8 windows; 1st floor 160 m², carpet, 6 areas, 10 windows; 2nd floor 160 m², carpet, 6 areas, 10 windows; 3rd floor 120 m², wood, 4 areas, 6 windows. Total: ${SV.m2} m², ${SV.zones} areas, ${SV.win} windows; by floor type: tiles ${byType('car')} m², carpet ${byType('moq')} m², wood ${byType('par')} m². Version 1 of the quote, made from memory, counted 3 levels and ${SV.v1} m²: the 3rd floor was missing. Version 2, made from the survey, counts 4 levels and ${SV.m2} m²; the client accepted it on ${dmy(SV_OK)}. No amount. Constructed example: site, surfaces and dates invented.`,
      header: `Site D, surveyed on ${dmy(SV_DAY)} · constructed example`, lead: 'The quote starts from what was counted in the building, floor by floor.',
      build: 'The building', levels: { rdc: 'Ground floor', n1: '1st floor', n2: '2nd floor', n3: '3rd floor' }, types: { car: 'tiles', moq: 'carpet', par: 'wood' },
      meta: (z, w) => `${z} areas · ${w} windows`, missed: 'missing from version 1', phone: 'Survey on a phone', totals: [[String(SV.m2), 'm²'], [String(SV.zones), 'areas'], [String(SV.win), 'windows']], byFloor: 'm² by floor type',
      quote: 'The quote and its versions', v: [['V1', `from memory · 3 levels · ${SV.v1} m²`, 'replaced'], ['V2', `from the survey · 4 levels · ${SV.m2} m²`, `accepted ${dm(SV_OK)}`]],
      line1: 'A forgotten floor shows before signing, not after.', foot: 'Constructed example: site, surfaces and dates invented; no amount.',
    },
    absence: {
      title: '06:00, an agent is not there',
      alt: `A Wednesday morning constructed for the example, ${dmy(AB_DAY)}, at Site B: visit planned from 06:00 to 08:00 with Agent 1, the client opens at 09:00. Three situations to choose from. Agent 1 clocks in at 06:02: no alert, visit from 06:02 to 08:02. Agent 1 gave notice the day before at 19:00: Agent 2 takes over, visit from 06:00 to 08:00. Agent 1 is absent with no notice: alert to the supervisor at 06:15, Agent 2 accepts at 06:20, a ${AB_TRIP}-minute trip, visit from 06:45 to 08:45, before opening. The possible replacements: Agent 2 knows the site and is free (suggested); Agent 3 is free but does not know the site; Agent 4 knows the site but is busy at Site C. Below, what the client sees in each case. Constructed example.`,
      header: 'Choose the situation · constructed example', lead: `Site B, Wednesday ${dmy(AB_DAY)}: the office knows before the client does.`,
      state: { present: 'Agent 1 has arrived', veille: 'Agent 1 gave notice the day before at 19:00', sans: 'Agent 1 is absent, with no notice' },
      planned: 'planned · Agent 1', done: (a) => `done · Agent ${a}`, alert: `${hm(AB_FROM + AB_ALERT)} · alert to the supervisor`, noAlert: 'no alert', early: 'replacement confirmed the day before', open: 'opening',
      candTitle: { present: 'Possible replacements: not needed', other: 'Possible replacements' }, cand: CAND('en'), pick: 'suggested', other: 'not suggested',
      clientTitle: 'What the client sees',
      client: { present: ['Visit done from 06:02 to 08:02', `${AB_TASKS} tasks done out of ${AB_TASKS}`], veille: ['The day before at 19:20: “a replacement will come tomorrow”', `Visit done from 06:00 to 08:00 · ${AB_TASKS} tasks out of ${AB_TASKS}`], sans: ['At 06:20: “arrival at 06:45, visit delayed”', `Visit done from 06:45 to 08:45 · ${AB_TASKS} tasks out of ${AB_TASKS}`] },
      line1: 'The software suggests; the supervisor decides.', foot: 'Constructed example: site, agents, times and trips invented.',
    },
    inspection: {
      title: 'The supervisor’s inspection, area by area',
      alt: `The inspection of Site B on ${dmy(IN_DATES[3])}, constructed for the example: six areas, each stamped “passed” or “to redo”. Choose the areas to redo: one redo task is created for each, for the visit of ${dmy(IN_NEXT)}, and the counters change. Below, the site’s trend as the number of areas passed out of ${ZONES.length}: ${IN_DATES.slice(0, 3).map((d, i) => `${dm(d)}, ${IN_PAST[i]}`).join('; ')}; then the inspection of ${dm(IN_DATES[3])}. When two inspections in a row count fewer than ${IN_MIN} areas passed, the site is flagged to the manager. At the start, Washrooms and Staircase to redo: 4 areas passed, 2 redo tasks created, site flagged. Constructed example.`,
      header: 'Choose the areas to redo · constructed example', lead: `Site B, inspection of ${dmy(IN_DATES[3])}: one simple result per area.`,
      zones: ZN.en, ok: 'PASSED', redo: 'TO REDO',
      taskTitle: 'Redo tasks created', taskSub: `visit of ${dm(IN_NEXT)}`, none: 'nothing to redo',
      trend: 'Areas passed, four inspections', dates: IN_DATES.map(dm), counts: ['passed', 'to redo', 'redo tasks'],
      signal: `Two inspections in a row below ${IN_MIN}: site flagged to the manager`, calm: `No flag: it takes two in a row below ${IN_MIN}`,
      line1: 'Three falling inspections show before the client leaves.', foot: 'Constructed example: areas, dates and results invented.',
    },
    rapport: {
      title: 'The client’s month, promised and done',
      alt: `The April 2027 report of Site B, constructed for the example. On the left, the month’s calendar: ${RP.visits} visits planned from Sunday to Thursday, all done, ${RP.replaced.length} of them by a replacement (on the 8th and the 21st); on the 6th, the meeting room was locked, and its ${RP.late} tasks were caught up on the 7th; two inspections, on the 13th and the 27th. On the right, the counts: ${RP.tasks} tasks planned, ${RP.tasks - RP.late} done on the planned day and ${RP.late} caught up; ${RP.zones} areas inspected, ${RP.zones - RP.redo} passed and ${RP.redo} redone, counted apart from the ${RP.tasks} tasks; ${RP.anomalies} problems reported, ${RP.closed} closed and ${RP.anomalies - RP.closed} open. Below, the entrance windows, once a month, on the 5th or at the next visit: ${WIN_MONTHS.map(dmy).join(', ')}; those of ${dm(WIN_MONTHS[WIN_MISS])} were missed, then caught up on ${dm(WIN_CAUGHT)}. Constructed example.`,
      header: 'April 2027 report, Site B · constructed example', lead: 'What was planned, what was done, and what was caught up.',
      wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], calTitle: 'April 2027', legend: ['visit done', 'by a replacement', 'room locked, done on the 7th', 'inspection'],
      rows: [['Visits', String(RP.visits), `all done, ${RP.replaced.length} by a replacement`], ['Tasks', String(RP.tasks), `${RP.tasks - RP.late} on the day, ${RP.late} caught up`], ['Areas inspected', String(RP.zones), `${RP.zones - RP.redo} passed, ${RP.redo} redone`], ['Problems reported', String(RP.anomalies), `${RP.closed} closed, ${RP.anomalies - RP.closed} open`]],
      winTitle: 'Entrance windows · once a month, on the 5th or the next visit', months: months.en, dates: WIN_MONTHS.map(dm), done: 'done', caught: `→ ${dm(WIN_CAUGHT)}`,
      winNote: `February: missed on ${dm(WIN_MONTHS[WIN_MISS])}, seen on the list, caught up on ${dm(WIN_CAUGHT)}`,
      line1: 'The missed month has a date, instead of a doubt.', foot: 'Constructed example: visits, tasks, dates and counts invented.',
    },
  },
  ar: {
    cover: { eyebrow: `شركات التنظيف · الجزائر · ${iso(2027)}`, title: ['برنامج', 'شركة التنظيف'], titleSize: 62, subtitle: ['أي منطقة، وأي مهمة، وفي أي يوم:', 'الخدمة المنجزة مقابل الخدمة الموعودة،', 'وتفتيش يستطيع الزبون قراءته'], counts: [[iso(ZONES.length), 'مناطق'], [iso(VISITS.length), 'زيارة'], [iso(MONTH_TASKS), 'مهمة في أفريل']], zones: { ...ZN.ar, reu: 'الاجتماع', san: 'المغاسل' } },
    plan: {
      title: 'طابق واحد، ست مناطق، ويوم من الشهر', alt: planAlt('ar'),
      header: 'غيّروا اليوم · مثال مركّب', lead: 'كل منطقة تحمل مهامها، وكل مهمة تعرف اليوم الذي تُطلب فيه.',
      zones: ZN.ar, task: (t) => taskLabel('ar', t), legend: ['في كل زيارة', 'كل أسبوع', 'كل شهر', 'لا زيارة'],
      month: `أفريل ${iso(2027)} · الموقع ب، من الأحد إلى الخميس`,
      dayTitle: (d) => `${WD.ar[weekday(day(d))]} ${iso(dmy(day(d)))} · ${isVisit(day(d)) ? 'زيارة' : 'لا زيارة'}`, note: (d) => moveShort('ar', d),
      counts: ['كل زيارة', 'أسبوعية', 'شهرية', 'المطلوب اليوم'],
      line1: 'المهمة الشهرية لم تعد تتوقّف على ذاكرة أحد.', foot: 'مثال مركّب: الموقع والمناطق والمهام وتكرارها مخترَعة.',
    },
    releve: {
      title: 'معاينة في المكان، ثم عرض سعر',
      alt: `مبنى الموقع د، مركّب للمثال، يظهر في مقطع أثناء معاينة على الهاتف يوم ${iso(dmy(SV_DAY))}: الطابق الأرضي ${iso(180)} م²، بلاط، ${iso(5)} مناطق، ${iso(8)} نوافذ؛ والطابق الأول ${iso(160)} م²، موكيت، ${iso(6)} مناطق، ${iso(10)} نوافذ؛ والطابق الثاني ${iso(160)} م²، موكيت، ${iso(6)} مناطق، ${iso(10)} نوافذ؛ والطابق الثالث ${iso(120)} م²، أرضية خشبية، ${iso(4)} مناطق، ${iso(6)} نوافذ. المجموع: ${iso(SV.m2)} م²، و${iso(SV.zones)} منطقة، و${iso(SV.win)} نافذة؛ وحسب نوع الأرضية: البلاط ${iso(byType('car'))} م²، والموكيت ${iso(byType('moq'))} م²، والخشب ${iso(byType('par'))} م². كانت النسخة ${iso(1)} من عرض السعر، المعدّة من الذاكرة، تعدّ ${iso(3)} مستويات و${iso(SV.v1)} م²: كان الطابق الثالث ناقصاً. والنسخة ${iso(2)}، المعدّة من المعاينة، تعدّ ${iso(4)} مستويات و${iso(SV.m2)} م²؛ وقد قبلها الزبون يوم ${iso(dmy(SV_OK))}. دون أي مبلغ. مثال مركّب: الموقع والمساحات والتواريخ مخترَعة.`,
      header: `الموقع د، معاينة يوم ${iso(dmy(SV_DAY))} · مثال مركّب`, lead: 'ينطلق عرض السعر ممّا عُدّ في المبنى، طابقاً بطابق.',
      build: 'المبنى', levels: { rdc: 'الطابق الأرضي', n1: 'الطابق الأول', n2: 'الطابق الثاني', n3: 'الطابق الثالث' }, types: { car: 'بلاط', moq: 'موكيت', par: 'خشب' },
      meta: (z, w) => `${iso(z)} مناطق · ${iso(w)} نوافذ`, missed: `غائب عن النسخة ${iso(1)}`, phone: 'معاينة على الهاتف', totals: [[iso(SV.m2), 'م²'], [iso(SV.zones), 'منطقة'], [iso(SV.win), 'نافذة']], byFloor: 'م² حسب نوع الأرضية',
      quote: 'عرض السعر ونسخه', v: [[iso('V1'), `من الذاكرة · ${iso(3)} مستويات · ${iso(SV.v1)} م²`, 'استُبدلت'], [iso('V2'), `من المعاينة · ${iso(4)} مستويات · ${iso(SV.m2)} م²`, `قُبلت ${iso(dm(SV_OK))}`]],
      line1: 'الطابق المنسيّ يظهر قبل التوقيع، لا بعده.', foot: 'مثال مركّب: الموقع والمساحات والتواريخ مخترَعة؛ دون أي مبلغ.',
    },
    absence: {
      title: `${iso('06:00')}، عون غير موجود`,
      alt: `صباح أربعاء مركّب للمثال، يوم ${iso(dmy(AB_DAY))}، في الموقع ب: زيارة مبرمجة من ${iso('06:00')} إلى ${iso('08:00')} مع العون ${iso(1)}، ويفتح الزبون على ${iso('09:00')}. ثلاث حالات للاختيار. العون ${iso(1)} يسجّل حضوره على ${iso('06:02')}: لا تنبيه، والزيارة من ${iso('06:02')} إلى ${iso('08:02')}. العون ${iso(1)} أعلم بغيابه عشية الموعد على ${iso('19:00')}: يعوّضه العون ${iso(2)}، والزيارة من ${iso('06:00')} إلى ${iso('08:00')}. العون ${iso(1)} غائب دون إعلام: تنبيه للمشرف على ${iso('06:15')}، ويقبل العون ${iso(2)} على ${iso('06:20')}، والطريق ${iso(AB_TRIP)} دقيقة، والزيارة من ${iso('06:45')} إلى ${iso('08:45')}، قبل الافتتاح. والبدلاء الممكنون: العون ${iso(2)} يعرف الموقع وهو متاح (مقترح)؛ والعون ${iso(3)} متاح لكنه لا يعرف الموقع؛ والعون ${iso(4)} يعرف الموقع لكنه مشغول في الموقع ج. وفي الأسفل، ما يراه الزبون في كل حالة. مثال مركّب.`,
      header: 'اختاروا الحالة · مثال مركّب', lead: `الموقع ب، الأربعاء ${iso(dmy(AB_DAY))}: يعرف المكتب قبل الزبون.`,
      state: { present: `وصل العون ${iso(1)}`, veille: `أعلم العون ${iso(1)} بغيابه عشية الموعد على ${iso('19:00')}`, sans: `العون ${iso(1)} غائب، دون إعلام` },
      planned: `مبرمج · العون ${iso(1)}`, done: (a) => `منجز · العون ${iso(a)}`, alert: `${iso(hm(AB_FROM + AB_ALERT))} · تنبيه للمشرف`, noAlert: 'لا تنبيه', early: 'البديل مؤكَّد عشية الموعد', open: 'الافتتاح',
      candTitle: { present: 'البدلاء الممكنون: لا حاجة إليهم', other: 'البدلاء الممكنون' }, cand: CAND('ar'), pick: 'مقترح', other: 'غير مقترح',
      clientTitle: 'ما يراه الزبون',
      client: { present: [`أُنجزت الزيارة من ${iso('06:02')} إلى ${iso('08:02')}`, `المهام المنجزة: ${iso(AB_TASKS)} من ${iso(AB_TASKS)}`], veille: [`عشية الموعد على ${iso('19:20')}: «سيأتي بديل غداً»`, `أُنجزت الزيارة من ${iso('06:00')} إلى ${iso('08:00')} · المهام ${iso(AB_TASKS)} من ${iso(AB_TASKS)}`], sans: [`على ${iso('06:20')}: «الوصول على ${iso('06:45')}، الزيارة متأخّرة»`, `أُنجزت الزيارة من ${iso('06:45')} إلى ${iso('08:45')} · المهام ${iso(AB_TASKS)} من ${iso(AB_TASKS)}`] },
      line1: 'البرنامج يقترح، والمشرف يقرّر.', foot: 'مثال مركّب: الموقع والأعوان والساعات والطرق مخترَعة.',
    },
    inspection: {
      title: 'تفتيش المشرف، منطقة بمنطقة',
      alt: `تفتيش الموقع ب، يوم ${iso(dmy(IN_DATES[3]))}، مركّب للمثال: ست مناطق، على كل واحدة ختم «مطابق» أو «للإعادة». اختاروا المناطق للإعادة: تُنشأ مهمة إعادة لكل واحدة، في زيارة ${iso(dmy(IN_NEXT))}، وتتغيّر العدّادات. وتحتها، منحى الموقع بعدد المناطق المطابقة من ${iso(ZONES.length)}: ${IN_DATES.slice(0, 3).map((d, i) => `${iso(dm(d))}، ${iso(IN_PAST[i])}`).join('؛ ')}؛ ثم تفتيش ${iso(dm(IN_DATES[3]))}. وحين يعدّ تفتيشان على التوالي أقل من ${iso(IN_MIN)} مناطق مطابقة، يُنبَّه المسؤول إلى الموقع. في البداية، دورات المياه والسلّم للإعادة: ${iso(4)} مناطق مطابقة، ومهمتا إعادة، وتنبيه على الموقع. مثال مركّب.`,
      header: 'اختاروا المناطق للإعادة · مثال مركّب', lead: `الموقع ب، تفتيش يوم ${iso(dmy(IN_DATES[3]))}: نتيجة بسيطة لكل منطقة.`,
      zones: ZN.ar, ok: 'مطابق', redo: 'للإعادة',
      taskTitle: 'مهام الإعادة', taskSub: `زيارة ${iso(dm(IN_NEXT))}`, none: 'لا شيء للإعادة',
      trend: 'المناطق المطابقة في أربعة تفتيشات', dates: IN_DATES.map((d) => iso(dm(d))), counts: ['مطابقة', 'للإعادة', 'مهام الإعادة'],
      signal: `تفتيشان على التوالي بأقل من ${iso(IN_MIN)}: يُنبَّه المسؤول إلى الموقع`, calm: `لا تنبيه: يلزم تفتيشان على التوالي بأقل من ${iso(IN_MIN)}`,
      line1: 'ثلاثة تفتيشات متراجعة تُرى قبل أن يغادر الزبون.', foot: 'مثال مركّب: المناطق والتواريخ والنتائج مخترَعة.',
    },
    rapport: {
      title: 'شهر الزبون، ما وُعد به وما أُنجز',
      alt: `تقرير أفريل ${iso(2027)} للموقع ب، مركّب للمثال. في جهة، تقويم الشهر: ${iso(RP.visits)} زيارة مبرمجة من الأحد إلى الخميس، أُنجزت كلها، منها زيارتان على يد بديل (يوم ${iso(8)} ويوم ${iso(21)})؛ ويوم ${iso(6)}، كانت قاعة الاجتماع مقفلة، واستُدركت مهمتاها يوم ${iso(7)}؛ وتفتيشان، يوم ${iso(13)} ويوم ${iso(27)}. وفي الجهة الأخرى، الأعداد: ${iso(RP.tasks)} مهمة مبرمجة، ${iso(RP.tasks - RP.late)} أُنجزت في اليوم المبرمج ومهمتان استُدركتا؛ و${iso(RP.zones)} منطقة مفتَّشة، ${iso(RP.zones - RP.redo)} مطابقة ومنطقتان أُعيدتا، وتُعدّ الإعادة على حدة من المهام الـ${iso(RP.tasks)}؛ و${iso(RP.anomalies)} بلاغات، اثنان مغلقان وواحد مفتوح. وفي الأسفل، زجاج المدخل، مرة في الشهر، يوم ${iso(5)} أو في الزيارة التالية: ${WIN_MONTHS.map((d) => iso(dmy(d))).join('، ')}؛ وقد فات موعد ${iso(dm(WIN_MONTHS[WIN_MISS]))}، ثم استُدرك يوم ${iso(dm(WIN_CAUGHT))}. مثال مركّب.`,
      header: `تقرير أفريل ${iso(2027)}، الموقع ب · مثال مركّب`, lead: 'ما كان مبرمجاً، وما أُنجز، وما استُدرك.',
      wd: ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'], calTitle: `أفريل ${iso(2027)}`, legend: ['زيارة منجزة', 'على يد بديل', `قاعة مقفلة، استُدركت يوم ${iso(7)}`, 'تفتيش'],
      rows: [['الزيارات', iso(RP.visits), 'أُنجزت كلها، اثنتان على يد بديل'], ['المهام', iso(RP.tasks), `${iso(RP.tasks - RP.late)} في يومها، ومهمتان استُدركتا`], ['المناطق المفتَّشة', iso(RP.zones), `${iso(RP.zones - RP.redo)} مطابقة، ومنطقتان أُعيدتا`], ['البلاغات', iso(RP.anomalies), 'اثنان مغلقان، وواحد مفتوح']],
      winTitle: `زجاج المدخل · مرة في الشهر، يوم ${iso(5)} أو في الزيارة التالية`, months: months.ar, dates: WIN_MONTHS.map((d) => iso(dm(d))), done: 'أُنجز', caught: `← ${iso(dm(WIN_CAUGHT))}`,
      winNote: `فيفري: فات يوم ${iso(dm(WIN_MONTHS[WIN_MISS]))}، وظهر في القائمة، واستُدرك يوم ${iso(dm(WIN_CAUGHT))}`,
      line1: 'للشهر الفائت تاريخ، بدل الشك.', foot: 'مثال مركّب: الزيارات والمهام والتواريخ والأعداد مخترَعة.',
    },
  },
};
