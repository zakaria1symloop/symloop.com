// Data, arithmetic and words of the figures of luthier.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The motor workshop, its forty requests, its rules, the dates and the seconds are constructed examples.
// The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const sum = (L) => L.reduce((a, b) => a + b, 0);
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// Arabic: small counts in words, then the right form of the noun
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, sg, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const reqAr = (n) => cnt(n, 'لا طلب', 'طلب واحد', 'طلبان', 'طلبات', 'طلباً', 'طلب', arM);
const ruleAr = (n) => cnt(n, 'لا قاعدة', 'قاعدة واحدة', 'قاعدتان', 'قواعد', 'قاعدة', 'قاعدة', arF);
export const hourAr = (n) => cnt(n, '', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة', 'ساعة', arF);
const minAr = (n) => cnt(n, '', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', 'دقيقة', arF);
const secAr = (n) => cnt(n, 'صفر', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية', 'ثانية', arF);
const infoAr = (n) => cnt(n, 'لا معلومة', 'معلومة واحدة', 'معلومتان', 'معلومات', 'معلومة', 'معلومة', arF);
const low = (l, w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1));
const list = (l, L) => L.map((w) => low(l, w)).join(l === 'ar' ? '؛ ' : ' ; ').replace(/ ; /g, l === 'fr' ? ' ; ' : '; ');
// French: a non-breaking space before : ; ? ! and inside « », and between a number and its unit, everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (h|min|s)(?![\wé’])/g, `$1${N}$2`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── the forty requests of the example month ───────────────────────────────
// kind: a urgent · b urgent with a spare motor · c food business at a standstill, nobody wrote "urgent" · C the same, without a photo
// d urgent, no photo · D not urgent, no photo · e urgent, no photo, motor already repaired here · E the same, not urgent
// f urgent, a public body with a visit to book · F the same, not urgent · g the message does not say if it is urgent · h not urgent
// then the hours of work, and whether the part is in stock
const ROW = 'a6 h3 b9 d2 h11- a4 c5 e8 h16 a3 g7 D14- b19 h6- a10 f12 C4 h22 D8 a13 E5 h17 b16- a2 g10- d7 c6 h4 a18- e1 h9 a15- C3 D12 b28- g14 a20- E11 F24 h8';
export const REQ = ROW.split(' ').map((w, i) => { const k = w[0]; return { id: i + 1, k, hours: parseInt(w.slice(1), 10), part: !w.endsWith('-'), urgent: k === 'g' ? null : 'abdef'.includes(k), food: 'cC'.includes(k), spare: k === 'b', photo: !'CdDeE'.includes(k), again: 'eE'.includes(k), visit: 'fF'.includes(k) }; });
// what the experienced person decided for each of them; a request that says nothing about urgency was settled by a call
export const chosen = (q) => (q.urgent === null ? 'call' : q.visit ? 'visit' : q.food ? 'front' : !q.photo && !q.again ? 'photo' : q.urgent && !q.spare ? 'front' : 'turn');

// ── 1. the rule and its exceptions ────────────────────────────────────────
export const RU = ['urgent', 'secours', 'photo', 'deja', 'calme', 'pain']; export const RU_DEF = { urgent: true, photo: true };
export const EXC = ['secours', 'deja', 'pain'];
// the program follows the written rules only; when none of them speaks, a person decides
export const follow = (q, s) => { if (s.pain && q.food) return 'front'; if (s.photo && !q.photo && !(s.deja && q.again)) return 'photo'; if (q.urgent) { if (s.secours && q.spare) return 'turn'; return s.urgent ? 'front' : null; } if (q.urgent === false && s.calme) return 'turn'; return null; };
export const regles = (s) => { const rows = REQ.map((q) => { const d = follow(q, s); return d === null ? 'pers' : d === chosen(q) ? 'good' : 'bad'; }); const n = (k) => rows.filter((r) => r === k).length; return { on: RU.filter((k) => !!s[k]), rows, good: n('good'), pers: n('pers'), bad: n('bad') }; };
export const RUN = {
  fr: { urgent: 'Urgent : devant', secours: 'sauf moteur de secours : à son tour', photo: 'Pas de photo : on attend la photo', deja: 'sauf moteur déjà venu : photo inutile', calme: 'Pas urgent : à son tour', pain: 'sauf alimentaire à l’arrêt : devant' },
  en: { urgent: 'Urgent: first', secours: 'except a spare motor: in turn', photo: 'No photo: wait for the photo', deja: 'except motor seen before: no need', calme: 'Not urgent: in turn', pain: 'except food business stopped: first' },
  ar: { urgent: 'مستعجل: في المقدمة', secours: 'إلا مع محرك احتياطي: حسب دوره', photo: 'بلا صورة: ننتظر الصورة', deja: 'إلا محركاً سبق إصلاحه هنا: لا تلزم', calme: 'غير مستعجل: حسب دوره', pain: 'إلا محلاً غذائياً متوقفاً: في المقدمة' },
};
const ruSay = (l) => (s) => { const q = regles(s); const k = q.on.length; const T = REQ.length; const J = q.on.map((x) => `« ${RUN[l][x]} »`).join(', ');
  if (l === 'fr') return k ? `${k} ${s2(l, k, 'règle écrite', 'règles écrites')} sur ${RU.length} : ${J}. Sur ${T} demandes, bien placées : ${q.good} ; confiées à une personne, faute de règle : ${q.pers} ; mal placées : ${q.bad}. ${q.bad ? k === RU.length ? 'Celles-ci demandaient une visite, et aucune des six règles n’en parle.' : 'Une règle s’applique là où son exception, ou une autre règle, n’est pas écrite.' : 'Rien n’est faux : là où rien n’est écrit, une personne décide.'} ${EX.fr}` : `Aucune règle écrite. Les ${T} demandes vont à une personne : bien placées par le programme : 0 ; mal placées : 0. Rien n’est faux, et rien n’est allégé. ${EX.fr}`;
  if (l === 'en') return k ? `${k} ${s2(l, k, 'rule', 'rules')} written out of ${RU.length}: ${q.on.map((x) => `“${RUN.en[x]}”`).join(', ')}. Out of ${T} requests, placed correctly: ${q.good}; handed to a person because no rule covers them: ${q.pers}; placed wrongly: ${q.bad}. ${q.bad ? k === RU.length ? 'Those needed a visit, and none of the six rules mentions one.' : 'A rule is applied where its exception, or another rule, is not written.' : 'Nothing is wrong: where nothing is written, a person decides.'} ${EX.en}` : `No rule written. All ${T} requests go to a person: placed correctly by the program: 0; placed wrongly: 0. Nothing is wrong, and nothing is lighter. ${EX.en}`;
  return k ? `القواعد المكتوبة من أصل ست: ${ruleAr(k)}: ${q.on.map((x) => `«${RUN.ar[x]}»`).join('، ')}. من بين ${T} طلباً، وُضع في مكانه الصحيح: ${reqAr(q.good)}؛ وأُحيل إلى شخص لغياب القاعدة: ${reqAr(q.pers)}؛ ووُضع في غير مكانه: ${reqAr(q.bad)}. ${q.bad ? k === RU.length ? 'وهذه كانت تحتاج إلى زيارة، ولا تذكرها أي قاعدة من الست.' : 'قاعدة تُطبَّق حيث لم يُكتب استثناؤها، أو لم تُكتب قاعدة أخرى.' : 'لا شيء خاطئ: حيث لا يوجد شيء مكتوب، يقرّر شخص.'} ${EX.ar}` : `لا قاعدة مكتوبة. تذهب الطلبات كلها، وعددها ${T}، إلى شخص. لم يضع البرنامج أي طلب، لا في مكانه الصحيح ولا في غيره. لا شيء خاطئ، ولا شيء صار أخف. ${EX.ar}`; };

// ── 2. how far the program accepts alone ──────────────────────────────────
export const LI = { min: 2, max: 20, step: 2, def: 10 };
export const EACH = 12;
// the experienced person would have changed the agreement when the part is missing or when a visit has to be booked
export const changes = (q) => !q.part || q.visit;
export const limite = (h) => { const alone = REQ.filter((q) => q.hours <= h); const pers = REQ.length - alone.length; return { alone: alone.length, pers, min: pers * EACH, bad: alone.filter(changes).length }; };
const liSay = (l) => (h) => { const q = limite(h); const T = REQ.length;
  if (l === 'fr') return `Limite : ${h} heures de travail. Sur ${T} demandes, ${q.alone} sont acceptées par le programme seul, et ${q.pers} vont à une personne : ${q.min} minutes dans le mois, à ${EACH} minutes par demande. Parmi les ${q.alone} acceptées, la personne expérimentée ${q.bad ? `en aurait changé ${q.bad}, parce qu’une pièce manque ou qu’une visite est à prévoir` : 'n’en aurait changé aucune'}. ${EX.fr}`;
  if (l === 'en') return `Limit: ${h} hours of work. Out of ${T} requests, ${q.alone} are accepted by the program alone, and ${q.pers} go to a person: ${q.min} minutes in the month, at ${EACH} minutes per request. Among the ${q.alone} accepted, the experienced person would have changed ${q.bad ? `${q.bad}, because a part is missing or a visit has to be booked` : 'none'}. ${EX.en}`;
  return `الحد: ${hourAr(h)} من العمل. من بين ${T} طلباً، قَبِل البرنامج وحده: ${reqAr(q.alone)}؛ وذهب إلى شخص: ${reqAr(q.pers)}، أي ${minAr(q.min)} في الشهر، بمعدل ${EACH} دقيقة لكل طلب. ومن بين ما قَبِله البرنامج، ما كان صاحب الخبرة سيغيّره: ${reqAr(q.bad)}${q.bad ? '، لأن قطعة ناقصة أو لأن زيارة يجب أن تُبرمج' : ''}. ${EX.ar}`; };

// ── 3. six sentences that hide a rule ─────────────────────────────────────
export const PH = ['client', 'toujours', 'trois', 'bons', 'ete', 'savoir']; export const PH_DEF = 'trois';
export const VERDICT = { client: 'prog', toujours: 'out', trois: 'prog', bons: 'pers', ete: 'prog', savoir: 'pers' };
export const PHN = {
  fr: { client: 'Ça dépend du client', toujours: 'On a toujours fait comme ça', trois: 'Normalement, c’est trois jours', bons: 'Les bons clients passent devant', ete: 'Sauf l’été', savoir: 'Demande à la personne qui sait' },
  en: { client: 'It depends on the customer', toujours: 'We have always done it this way', trois: 'Normally, it is three days', bons: 'Good customers go first', ete: 'Except in summer', savoir: 'Ask the person who knows' },
  ar: { client: 'حسب الزبون', toujours: 'هكذا كنا نعمل دائماً', trois: 'في العادة، ثلاثة أيام', bons: 'الزبائن الجيدون أولاً', ete: 'إلا في الصيف', savoir: 'اسأل من يعرف' },
};
// two questions, the written rule, three past cases
export const PW = {
  fr: {
    client: { q: [['Lequel, la dernière fois ?'], ['Qu’avait-il de différent des autres ?']], r: ['Quand le client n’a qu’une seule machine,', 'alors on le prévient le jour même', 'si la date change.'], c: ['Un puits, une seule pompe', 'Une usine, douze moteurs', 'Un hôtel, deux pompes, une en panne'] },
    toujours: { q: [['Depuis quand, et après quel événement ?'], ['Que se passerait-il si l’on arrêtait demain ?']], r: ['Quand un moteur entre, alors on imprime', 'sa fiche deux fois. Raison : un second', 'atelier, qui a fermé depuis.'], c: ['Une fiche imprimée deux fois, jamais relue', 'Une fiche perdue, retrouvée à l’écran', 'Une fiche du temps du second atelier'] },
    trois: { q: [['Trois jours à partir de quand ?'], ['Quand est-ce que ce n’est pas trois jours ?']], r: ['Quand la pièce est là, alors le moteur', 'est prêt en trois jours, sauf quand', 'il faut le revernir : cinq jours.'], c: ['Pièce en stock, moteur rendu en trois jours', 'Pièce attendue pendant une semaine', 'Moteur à revernir'] },
    bons: { q: [['Bon client, cela veut dire fidèle, régulier,', 'ou connu depuis longtemps ?'], ['Qui a attendu derrière, et que lui a-t-on dit ?']], r: ['Quand un client fidèle veut passer devant,', 'alors on montre qui reculerait, et de combien.', 'La décision revient à la direction.'], c: ['Un client de dix ans, rien à l’arrêt', 'Un nouveau client, machine à l’arrêt', 'Deux clients fidèles, le même matin'] },
    ete: { q: [['Qu’est-ce qui change en été : la chaleur,', 'l’équipe, l’arrivée des pièces ?'], ['De quelle date à quelle date ?']], r: ['Du 15 juin au 15 septembre, quand le moteur', 'est celui d’une chambre froide, alors devant,', 'sauf quand un moteur de secours tourne.'], c: ['Une chambre froide, le 2 juillet', 'Une chambre froide, le 2 janvier', 'Un ventilateur de bureau, le 10 août'] },
    savoir: { q: [['Sur quoi l’a-t-on interrogée', 'les trois dernières fois ?'], ['Que regarde-t-elle en premier ?']], r: ['Quand le bruit ne ressemble à aucun cas noté,', 'alors on réunit photo, âge et réparations,', 'et on demande à la personne expérimentée.'], c: ['Un bruit qui vient seulement à chaud', 'Une odeur de brûlé, sans panne', 'Un moteur réparé trois fois en un an'] },
  },
  en: {
    client: { q: [['Which one, last time?'], ['What was different about them?']], r: ['When the customer has only one machine,', 'then they are told the same day', 'if the date changes.'], c: ['A well with a single pump', 'A factory with twelve motors', 'A hotel, two pumps, one broken'] },
    toujours: { q: [['Since when, and after which event?'], ['What would happen if we stopped tomorrow?']], r: ['When a motor comes in, then its sheet', 'is printed twice. Reason: a second', 'workshop, which has closed since.'], c: ['A sheet printed twice, never read again', 'A lost sheet, found on the screen', 'A sheet from the days of the second workshop'] },
    trois: { q: [['Three days starting when?'], ['When is it not three days?']], r: ['When the part is here, then the motor', 'is ready in three days, except when', 'it must be revarnished: five days.'], c: ['Part in stock, returned in three days', 'Part awaited for a week', 'Motor to be revarnished'] },
    bons: { q: [['Does good mean loyal, regular,', 'or known for a long time?'], ['Who waited behind, and what were they told?']], r: ['When a loyal customer asks to go first,', 'then show who would move back, and how far.', 'The decision belongs to the management.'], c: ['A customer of ten years, nothing stopped', 'A new customer, machine stopped', 'Two loyal customers, the same morning'] },
    ete: { q: [['What changes in summer: the heat,', 'the team, the arrival of parts?'], ['From which date to which date?']], r: ['From 15 June to 15 September, when the motor', 'belongs to a cold room, then it goes first,', 'except when a spare motor is running.'], c: ['A cold room, on 2 July', 'A cold room, on 2 January', 'An office fan, on 10 August'] },
    savoir: { q: [['What were they asked about', 'the last three times?'], ['What do they look at first?']], r: ['When the noise matches no recorded case,', 'then gather photo, age and past repairs,', 'and ask the experienced person.'], c: ['A noise that only comes when hot', 'A burning smell, with no breakdown', 'A motor repaired three times in a year'] },
  },
  ar: {
    client: { q: [['أي زبون، في المرة الأخيرة؟'], ['بماذا كان يختلف عن غيره؟']], r: ['إذا كان للزبون آلة واحدة فقط،', 'فإننا نُعلمه في اليوم نفسه', 'كلما تغيّر الموعد.'], c: ['بئر بمضخة واحدة', 'مصنع فيه اثنا عشر محركاً', 'فندق بمضختين، إحداهما معطّلة'] },
    toujours: { q: [['منذ متى، وبعد أي حادثة؟'], ['ماذا يحدث لو توقفنا عن ذلك غداً؟']], r: ['إذا دخل محرك، فإننا نطبع بطاقته مرتين.', 'السبب: ورشة ثانية،', 'أُغلقت منذ ذلك الحين.'], c: ['بطاقة طُبعت مرتين ولم يقرأها أحد', 'بطاقة ضاعت ووُجدت على الشاشة', 'بطاقة من زمن الورشة الثانية'] },
    trois: { q: [['ثلاثة أيام ابتداءً من متى؟'], ['متى لا تكون المدة ثلاثة أيام؟']], r: ['إذا كانت القطعة موجودة، فالمحرك', 'جاهز بعد ثلاثة أيام، إلا إذا وجب', 'طلاؤه بالورنيش من جديد: خمسة أيام.'], c: ['قطعة في المخزن، ومحرك سُلّم بعد ثلاثة أيام', 'قطعة انتُظرت أسبوعاً', 'محرك يحتاج إلى ورنيش جديد'] },
    bons: { q: [['هل الزبون الجيد هو الوفي، أو المنتظم،', 'أو المعروف منذ زمن طويل؟'], ['من انتظر خلفه، وماذا قيل له؟']], r: ['إذا طلب زبون وفيّ أن يمرّ أولاً،', 'فإننا نُظهر من سيتأخر، وبكم يوم.', 'والقرار للإدارة.'], c: ['زبون منذ عشر سنوات، ولا شيء متوقف', 'زبون جديد، وآلته متوقفة', 'زبونان وفيّان في الصباح نفسه'] },
    ete: { q: [['ما الذي يتغيّر في الصيف: الحرارة،', 'أو الفريق، أو وصول القطع؟'], ['من أي تاريخ إلى أي تاريخ؟']], r: ['من 15 جوان إلى 15 سبتمبر، إذا كان المحرك', 'لغرفة تبريد، فإنه يوضع في المقدمة،', 'إلا إذا كان محرك احتياطي يعمل.'], c: ['غرفة تبريد، يوم 2 جويلية', 'غرفة تبريد، يوم 2 جانفي', 'مروحة مكتب، يوم 10 أوت'] },
    savoir: { q: [['عمّ سُئل في المرات', 'الثلاث الأخيرة؟'], ['إلى ماذا ينظر أولاً؟']], r: ['إذا كان الصوت لا يشبه أي حالة مسجَّلة،', 'فإننا نجمع الصورة والعمر والإصلاحات السابقة،', 'ونسأل صاحب الخبرة.'], c: ['صوت لا يظهر إلا بعد أن يسخن المحرك', 'رائحة احتراق بلا عطل', 'محرك أُصلح ثلاث مرات في سنة'] },
  },
};
const VW = { fr: { prog: 'pour le programme', pers: 'pour une personne, avec le dossier réuni', out: 'à retirer, par la direction' }, en: { prog: 'for the program', pers: 'for a person, with the file gathered', out: 'to be removed, by the management' }, ar: { prog: 'للبرنامج', pers: 'لشخص، مع ملف مجموع', out: 'تُحذف، بقرار من الإدارة' } };
const phSay = (l) => (k) => { const w = PW[l][k]; const [a, b] = w.q.map((x) => x.join(' ')); const r = w.r.join(' ');
  if (l === 'fr') return `« ${PHN.fr[k]}. » Deux questions : ${a} ${b} Règle écrite : ${r} Trois cas passés pour la vérifier : ${w.c.map((x) => low(l, x)).join(' ; ')}. Verdict : ${VW.fr[VERDICT[k]]}. ${EX.fr}`;
  if (l === 'en') return `“${PHN.en[k]}.” Two questions: ${a} ${b} Written rule: ${r} Three past cases to check it: ${w.c.map((x) => low(l, x)).join('; ')}. Verdict: ${VW.en[VERDICT[k]]}. ${EX.en}`;
  return `«${PHN.ar[k]}». سؤالان: ${a} ${b} القاعدة المكتوبة: ${r} ثلاث حالات سابقة للتحقق منها: ${w.c.join('؛ ')}. الحكم: ${VW.ar[VERDICT[k]]}. ${EX.ar}`; };

// ── 4. the day a rule changes ─────────────────────────────────────────────
export const DA = { min: 1, max: 20, step: 1, def: 10 };
export const OLD = 10; export const NEW = 14;
// twelve open requests: the day the motor came in, and the day a date was promised by phone, when there was one (March)
export const OPEN = [[2], [4, 1], [5], [7], [9, 3], [10, 6], [12], [13, 8], [15], [17, 11], [18, 14], [19, 16]];
export const ruleOf = ([came, said], d) => (came < d ? 'old' : said && said < d ? 'kept' : 'new');
export const bascule = (d) => { const rows = OPEN.map((q) => ruleOf(q, d)); const n = (k) => rows.filter((r) => r === k).length; return { rows, old: n('old'), fresh: n('new'), kept: n('kept') }; };
const daySay = (l) => (d) => { const q = bascule(d); const T = OPEN.length;
  if (l === 'fr') return `Nouvelle règle en vigueur le ${d === 1 ? '1er' : d} mars. Sur ${T} demandes ouvertes, entrées avant ce jour, sous l’ancienne règle : ${q.old} ; entrées ensuite, sous la nouvelle : ${q.fresh} ; entrées ensuite, mais avec une date déjà promise, que l’on tient : ${q.kept}. ${q.old + q.kept ? `Changer tout le monde ce matin-là toucherait ${q.old + q.kept} ${s2(l, q.old + q.kept, 'demande déjà engagée', 'demandes déjà engagées')}.` : 'Aucune demande n’était encore engagée.'} ${EX.fr}`;
  if (l === 'en') return `New rule in force on ${d} March. Out of ${T} open requests, in before that day, under the old rule: ${q.old}; in afterwards, under the new one: ${q.fresh}; in afterwards, but with a date already promised, which is kept: ${q.kept}. ${q.old + q.kept ? `Switching everybody that morning would touch ${q.old + q.kept} ${s2(l, q.old + q.kept, 'request', 'requests')} already under way.` : 'No request was under way yet.'} ${EX.en}`;
  return `تُطبَّق القاعدة الجديدة ${d === 1 ? 'في أول' : `يوم ${d}`} مارس. من بين ${T} طلباً مفتوحاً، دخل قبل هذا اليوم وبقي على القاعدة القديمة: ${reqAr(q.old)}؛ ودخل بعده ويتبع الجديدة: ${reqAr(q.fresh)}؛ ودخل بعده لكن بموعد وُعد به من قبل، فنفي به: ${reqAr(q.kept)}. ${q.old + q.kept ? `ولو غيّرنا الجميع في ذلك الصباح، لمسّ التغيير ما بدأ الالتزام به: ${reqAr(q.old + q.kept)}.` : 'ولم يكن أي طلب قد بدأ الالتزام به.'} ${EX.ar}`; };

// ── 5. what is asked when a request arrives ───────────────────────────────
export const IN = ['photo', 'arret', 'secours', 'activite', 'deja', 'adresse', 'commande', 'connu']; export const IN_DEF = { adresse: true, commande: true, connu: true };
export const SEC = { photo: 40, arret: 10, secours: 10, activite: 15, deja: 10, adresse: 25, commande: 20, connu: 15 };
// the requests, among the forty, that cannot go forward without each piece of information: a fixed list
export const NEED = { photo: [2, 4, 5, 9, 12, 14, 18, 19, 22, 26, 28, 31, 34, 37, 40], arret: [3, 7, 11, 14, 17, 20, 25, 27, 31, 33, 36, 40], secours: [3, 10, 13, 15, 23, 29, 35, 37], activite: [7, 11, 17, 22, 24, 27, 33], deja: [8, 21, 30, 38], adresse: [16, 39], commande: [32], connu: [] };
export const porte = (s) => { const on = IN.filter((k) => !!s[k]); const stop = REQ.map((q) => IN.some((k) => !s[k] && NEED[k].includes(q.id))); return { on, sec: sum(on.map((k) => SEC[k])), stop, n: stop.filter(Boolean).length }; };
export const INN = {
  fr: { photo: 'Photo de la plaque', arret: 'Machine à l’arrêt ?', secours: 'Moteur de secours ?', activite: 'Activité du client', deja: 'Moteur déjà venu ici ?', adresse: 'Adresse et accès', commande: 'Numéro de commande', connu: 'Qui vous a parlé de nous ?' },
  en: { photo: 'Photo of the nameplate', arret: 'Machine stopped?', secours: 'Spare motor?', activite: 'Business of the customer', deja: 'Motor been here before?', adresse: 'Address and access', commande: 'Order number', connu: 'Who told you about us?' },
  ar: { photo: 'صورة اللوحة', arret: 'هل الآلة متوقفة؟', secours: 'هل يوجد محرك احتياطي؟', activite: 'نشاط الزبون', deja: 'هل سبق إصلاحه هنا؟', adresse: 'العنوان والدخول', commande: 'رقم الطلبية', connu: 'من حدّثك عنا؟' },
};
const inSay = (l) => (s) => { const q = porte(s); const k = q.on.length; const T = REQ.length; const F = IN.length; const J = q.on.map((x) => (l === 'fr' ? `« ${INN.fr[x]} »` : l === 'en' ? `“${INN.en[x]}”` : `«${INN.ar[x]}»`)).join(l === 'ar' ? '، ' : ', ');
  if (l === 'fr') return `${k ? `Demandé à l’arrivée, en plus du nom et du téléphone : ${k} ${s2(l, k, 'information', 'informations')} sur ${F} : ${J}.` : 'Rien n’est demandé à l’arrivée, sauf le nom et le téléphone.'} Saisie : ${q.sec} secondes par demande. Arrêtées plus tard, faute d’une information : ${q.n === 0 ? 'aucune demande' : `${q.n} ${s2(l, q.n, 'demande', 'demandes')}`} sur ${T}. ${EX.fr}`;
  if (l === 'en') return `${k ? `Asked on arrival, on top of name and phone: ${k} ${s2(l, k, 'piece', 'pieces')} of information out of ${F}: ${J}.` : 'Nothing is asked on arrival, except name and phone.'} Entry: ${q.sec} seconds per request. Stopped later for missing information: ${q.n === 0 ? 'no request' : `${q.n} ${s2(l, q.n, 'request', 'requests')}`} out of ${T}. ${EX.en}`;
  return `${k ? `المطلوب عند الوصول، إضافة إلى الاسم والهاتف: ${infoAr(k)} من أصل ثمانٍ: ${J}.` : 'لا يُطلب شيء عند الوصول، سوى الاسم والهاتف.'} الإدخال لكل طلب: ${secAr(q.sec)}. وما يتوقف لاحقاً لنقص معلومة، من بين ${T} طلباً: ${reqAr(q.n)}. ${EX.ar}`; };

// ── captions: every number comes from the functions above ─────────────────
const one = (...k) => Object.fromEntries(k.map((x) => [x, true]));
const colon = (l) => (l === 'fr' ? ' :' : ':');
const HOW = { fr: ['rien', 'la page du remplacement', 'les trois règles générales', 'les six'], en: ['nothing', 'the page for the replacement', 'the three general rules', 'all six'], ar: ['لا شيء', 'ورقة التعويض', 'القواعد العامة الثلاث', 'القواعد الست'] };
export const listRegles = (l) => [{}, RU_DEF, one('urgent', 'photo', 'calme'), one(...RU)].map((s, i) => { const q = regles(s); return `${HOW[l][i]}${colon(l)} ${q.good} / ${q.pers} / ${q.bad}`; }).join(' · ');
export const listLimite = (l) => [2, 6, 10, 14, 20].map((h) => { const q = limite(h); return `${h}${colon(l)} ${q.alone} / ${q.pers} / ${q.min} / ${q.bad}`; }).join(' · ');
export const listPhrases = (l) => PH.map((k) => `${PHN[l][k]}${colon(l)} ${VW[l][VERDICT[k]]}`).join(' · ');
export const listBascule = (l) => [1, 5, 10, 15, 20].map((d) => { const q = bascule(d); return `${d}${colon(l)} ${q.old} / ${q.fresh} / ${q.kept}`; }).join(' · ');
export const listPorte = (l) => IN.map((k) => `${INN[l][k]}${colon(l)} ${SEC[k]} / ${NEED[k].length}`).join(' · ');

// ── words drawn in the figures ────────────────────────────────────────────
const D = {
  fr: {
    cover: { eyebrow: 'Logiciel métier · Algérie · 2027', title: ['Développement', 'logiciel métier'], titleSize: 88, subtitle: ['La règle, tout le monde l’a.', 'Le métier est dans l’exception.'] },
    regles: { l: 'fr', title: 'La règle, puis son exception', header: 'Quarante demandes d’un atelier de moteurs', alt: 'Six cordes tendues sur une table d’harmonie : trois règles générales, et l’exception de chacune. On les écrit une à une. Quarante marques montrent les demandes bien placées, confiées à une personne ou mal placées.', on: 'écrite', off: 'non écrite', people: 'Les quarante demandes du mois', key: ['bien placée', 'à une personne', 'mal placée'], box: ['Bien placées', 'À une personne', 'Mal placées'], foot: 'Règles et demandes d’exemple. Exemple construit.' },
    limite: { l: 'fr', title: 'Jusqu’où le programme accepte seul ?', header: 'Quarante demandes, rangées par heures de travail', alt: 'Une cheville règle le nombre d’heures jusqu’auquel une demande est acceptée sans personne. Les demandes sont des points posés sur une touche graduée en heures.', unit: ['heures de travail :', 'accepté sans personne'], axis: 'Heures de travail estimées', key: ['programme seul', 'une personne', 'aurait été changée'], box: ['Programme seul', 'À une personne', 'Minutes de cette personne', 'Décisions qui auraient changé'], foot: '12 minutes par demande confiée. Exemple construit.' },
    phrases: { l: 'fr', title: 'Une phrase qui cache une règle', header: 'Entendue sur place, puis écrite', alt: 'Six phrases entendues dans un atelier. Pour chacune : deux questions, la règle écrite, trois cas passés et un verdict parmi trois : pour le programme, pour une personne, à retirer.', heads: ['Deux questions à poser', 'La règle écrite', 'Trois cas passés pour la vérifier'], verdict: 'Verdict', v: { prog: ['Pour le', 'programme'], pers: ['Une personne,', 'dossier réuni'], out: ['À retirer,', 'par la direction'] }, foot: 'Un atelier d’exemple. Exemple construit.' },
    bascule: { l: 'fr', title: 'Le jour où la règle change', header: `Ancienne : prêt en ${OLD} jours. Nouvelle : ${NEW} jours.`, alt: 'Douze demandes ouvertes, chacune avec son jour d’entrée et, pour sept d’entre elles, le jour où une date a été promise. Un trait marque le jour où la nouvelle règle commence.', day: ['mars : la nouvelle', 'règle commence'], key: ['moteur entré', 'date promise'], s: { old: 'ancienne', new: 'nouvelle', kept: 'promesse' }, box: ['Ancienne règle', 'Nouvelle règle', 'Promesse tenue'], foot: 'Douze demandes, dates fixes. Exemple construit.' },
    porte: { l: 'fr', title: 'Que demander à l’arrivée ?', header: 'Huit informations, huit côtes de la caisse', alt: 'Le dos arrondi d’un oud, fait de huit côtes. Chaque côte est une information demandée à l’arrivée. Une côte absente est une information que l’on devra chercher plus tard.', cols: ['Secondes', 'Arrête, sinon'], on: 'demandée', off: 'plus tard', people: 'Les quarante demandes : avance, ou arrêtée', box: ['Secondes par demande', 'Arrêtées plus tard'], foot: 'Secondes et listes fixes. Exemple construit.' },
  },
  en: {
    cover: { eyebrow: 'Business software · Algeria · 2027', title: ['Custom business', 'software'], titleSize: 92, subtitle: ['Everybody has the rule.', 'Your trade is in the exception.'] },
    regles: { l: 'en', title: 'The rule, then its exception', header: 'Forty requests of a motor workshop', alt: 'Six strings stretched over a soundboard: three general rules, and the exception to each. They are written one by one. Forty marks show the requests placed correctly, handed to a person or placed wrongly.', on: 'written', off: 'not written', people: 'The forty requests of the month', key: ['placed correctly', 'to a person', 'placed wrongly'], box: ['Placed correctly', 'To a person', 'Placed wrongly'], foot: 'Example rules and requests. Constructed example.' },
    limite: { l: 'en', title: 'How far does the program accept alone?', header: 'Forty requests, sorted by hours of work', alt: 'A peg sets the number of hours up to which a request is accepted without a person. The requests are dots on a fingerboard marked in hours.', unit: ['hours of work:', 'accepted without a person'], axis: 'Estimated hours of work', key: ['program alone', 'a person', 'would have changed'], box: ['Program alone', 'To a person', 'Minutes of that person', 'Decisions that would change'], foot: '12 minutes per request handed over. Constructed example.' },
    phrases: { l: 'en', title: 'A sentence that hides a rule', header: 'Heard on the spot, then written', alt: 'Six sentences heard in a workshop. For each: two questions, the written rule, three past cases and one verdict out of three: for the program, for a person, to be removed.', heads: ['Two questions to ask', 'The written rule', 'Three past cases to check it'], verdict: 'Verdict', v: { prog: ['For the', 'program'], pers: ['For a person,', 'file gathered'], out: ['To be removed,', 'by management'] }, foot: 'An example workshop. Constructed example.' },
    bascule: { l: 'en', title: 'The day the rule changes', header: `Old: ready in ${OLD} days. New: ${NEW} days.`, alt: 'Twelve open requests, each with the day it came in and, for seven of them, the day a date was promised. A line marks the day the new rule starts.', day: ['March: the new', 'rule starts'], key: ['motor came in', 'date promised'], s: { old: 'old rule', new: 'new rule', kept: 'promise' }, box: ['Old rule', 'New rule', 'Promise kept'], foot: 'Twelve requests, fixed dates. Constructed example.' },
    porte: { l: 'en', title: 'What to ask on arrival?', header: 'Eight pieces of information, eight ribs', alt: 'The rounded back of an oud, made of eight ribs. Each rib is a piece of information asked on arrival. A missing rib is a piece of information to be looked for later.', cols: ['Seconds', 'Stops, if not'], on: 'asked', off: 'later', people: 'The forty requests: moving, or stopped', box: ['Seconds per request', 'Stopped later'], foot: 'Fixed seconds and lists. Constructed example.' },
  },
  ar: {
    cover: { eyebrow: 'برنامج مهني · الجزائر · 2027', title: ['تطوير برنامج', 'خاص بمهنتك'], titleSize: 100, subtitle: ['القاعدة عند الجميع،', 'والمهنة في الاستثناء.'] },
    regles: { l: 'ar', title: 'القاعدة، ثم استثناؤها', header: 'أربعون طلباً في ورشة محركات', alt: 'ستة أوتار مشدودة على وجه عود: ثلاث قواعد عامة، واستثناء لكل منها. تُكتب واحدة بعد أخرى. وأربعون علامة تُظهر الطلبات الموضوعة في مكانها، أو المحالة إلى شخص، أو الموضوعة في غير مكانها.', on: 'مكتوبة', off: 'غير مكتوبة', people: 'طلبات الشهر الأربعون', key: ['في مكانه', 'إلى شخص', 'في غير مكانه'], box: ['في مكانها', 'إلى شخص', 'في غير مكانها'], foot: 'قواعد وطلبات للمثال. مثال مركّب.' },
    limite: { l: 'ar', title: 'إلى أي حد يقبل البرنامج وحده؟', header: 'أربعون طلباً، مرتبة حسب ساعات العمل', alt: 'مفتاح يضبط عدد الساعات التي يُقبل الطلب دونها بلا تدخل شخص. والطلبات نقاط على لوحة مدرّجة بالساعات.', unit: ['ساعات العمل:', 'يُقبل بلا تدخل شخص'], axis: 'ساعات العمل المقدَّرة', key: ['البرنامج وحده', 'شخص', 'كان سيتغيّر'], box: ['البرنامج وحده', 'إلى شخص', 'دقائق هذا الشخص', 'قرارات كانت ستتغيّر'], foot: '12 دقيقة لكل طلب محال. مثال مركّب.' },
    phrases: { l: 'ar', title: 'جملة تخفي قاعدة', header: 'سُمعت في المكان، ثم كُتبت', alt: 'ست جمل سُمعت في ورشة. ولكل منها: سؤالان، والقاعدة المكتوبة، وثلاث حالات سابقة، وحكم من ثلاثة: للبرنامج، أو لشخص، أو تُحذف.', heads: ['سؤالان نطرحهما', 'القاعدة المكتوبة', 'ثلاث حالات سابقة للتحقق منها'], verdict: 'الحكم', v: { prog: ['للبرنامج', ''], pers: ['لشخص،', 'مع ملف مجموع'], out: ['تُحذف،', 'بقرار من الإدارة'] }, foot: 'ورشة للمثال. مثال مركّب.' },
    bascule: { l: 'ar', title: 'يوم تتغيّر القاعدة', header: `القديمة: جاهز بعد ${OLD} أيام. الجديدة: ${NEW} يوماً.`, alt: 'اثنا عشر طلباً مفتوحاً، لكل منها يوم دخوله، ولسبعة منها يوم وُعد فيه بموعد. وخط يحدد اليوم الذي تبدأ فيه القاعدة الجديدة.', day: ['مارس: تبدأ', 'القاعدة الجديدة'], key: ['دخل المحرك', 'وُعد بموعد'], s: { old: 'القديمة', new: 'الجديدة', kept: 'الوعد' }, box: ['القاعدة القديمة', 'القاعدة الجديدة', 'وعد نفي به'], foot: 'اثنا عشر طلباً بتواريخ ثابتة. مثال مركّب.' },
    porte: { l: 'ar', title: 'ماذا نسأل عند الوصول؟', header: 'ثماني معلومات، وثماني أضلاع لظهر العود', alt: 'ظهر عود مستدير من ثماني أضلاع. كل ضلع معلومة تُطلب عند الوصول. والضلع الغائبة معلومة سنبحث عنها لاحقاً.', cols: ['ثوانٍ', 'يتوقف دونها'], on: 'تُطلب', off: 'لاحقاً', people: 'الطلبات الأربعون: تتقدّم، أو توقفت', box: ['ثوانٍ لكل طلب', 'تتوقف لاحقاً'], foot: 'ثوانٍ وقوائم ثابتة. مثال مركّب.' },
  },
};
export const DRAWN = { ...D, fr: typo(D.fr) };

const C = {
  fr: {
    regles: { label: 'Règles écrites', options: RUN.fr, say: ruSay('fr') },
    limite: { label: 'Accepter seul jusqu’à', format: (v) => `${v} h`, say: liSay('fr') },
    phrases: { label: 'La phrase entendue', options: PHN.fr, say: phSay('fr') },
    bascule: { label: 'Jour de la nouvelle règle, en mars', format: (v) => String(v), say: daySay('fr') },
    porte: { label: 'Demandé à l’arrivée', options: INN.fr, say: inSay('fr') },
  },
  en: {
    regles: { label: 'Rules written', options: RUN.en, say: ruSay('en') },
    limite: { label: 'Accept alone up to', format: (v) => `${v} h`, say: liSay('en') },
    phrases: { label: 'The sentence heard', options: PHN.en, say: phSay('en') },
    bascule: { label: 'Day of the new rule, in March', format: (v) => String(v), say: daySay('en') },
    porte: { label: 'Asked on arrival', options: INN.en, say: inSay('en') },
  },
  ar: {
    regles: { label: 'القواعد المكتوبة', options: RUN.ar, say: ruSay('ar') },
    limite: { label: 'يقبل وحده إلى غاية', format: (v) => `${v} سا`, say: liSay('ar') },
    phrases: { label: 'الجملة المسموعة', options: PHN.ar, say: phSay('ar') },
    bascule: { label: 'يوم القاعدة الجديدة، في مارس', format: (v) => String(v), say: daySay('ar') },
    porte: { label: 'يُطلب عند الوصول', options: INN.ar, say: inSay('ar') },
  },
};
export const CONTROLS = { ...C, fr: typo(C.fr) };
