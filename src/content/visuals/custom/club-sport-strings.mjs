// Data and words of the figures of club-sport.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: the club, the children, the call-up, the minutes, the
// Wednesday and the documents are invented to explain how a sports club tool is built. None is a rule of a federation, a
// participation figure or a result obtained by anybody. No amount of money, no percentage.
const iso = (x) => '\u2066' + x + '\u2069';
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const num = (lang) => (x) => (lang === 'ar' ? iso(x) : String(x));

// ── 1. the call-up, on Thursday evening: sixteen players, sixty messages ──
export const CV = {
  called: 16, messages: 60, reserves: 2,
  groupe: { yes: 6, no: 1, hurt: 0, reserve: 0 },
  appli: { yes: 13, no: 1, hurt: 1, reserve: 2 },
};
export const CV_OPT = ['groupe', 'appli'];
export const CV_DEF = 'groupe';
export const known = (k) => CV[k].yes + CV[k].no + CV[k].hurt;
export const silent = (k) => CV.called - known(k);
export const sure = (k) => CV[k].yes + CV[k].reserve;
// one letter per hook: y yes, n no, h hurt, u unknown; the same children keep the same hook in both states
export const HOOKS = { groupe: 'yuuyunuyuuyuuyuy'.split(''), appli: 'yyyyynyyhyyyuyyy'.split('') };

// ── 2. minutes played: seven on the pitch, ten called, sixty minutes ──────
export const MN = { match: 60, pitch: 7, squad: 10, starters: 6, subs: 3, min: 0, max: 40, step: 10, def: 20 };
export const TOTAL = MN.match * MN.pitch;
export const starter = (v) => MN.match - (v * MN.subs) / MN.starters;
export const minutesSum = (v) => MN.match + MN.starters * starter(v) + MN.subs * v;

// ── 3. Wednesday: three teams, one pitch, one hall ────────────────────────
export const TR_OPT = ['demi', 'salle', 'tard'];
export const TR_DEF = { demi: true, salle: false, tard: false };
export const TR_COMBOS = span(0, 7).map((b) => Object.fromEntries(TR_OPT.map((o, i) => [o, !!(b & (1 << i))])));
export const trKey = (s) => TR_OPT.map((o) => (s[o] ? 1 : 0)).join('');
export function place(s) {
  const out = {}; const left = [];
  ['a', 'b', 'c'].forEach((t) => { if (t === 'a' && s.salle) out.a = 'hall'; else if (t === 'c' && s.tard) out.c = 'late'; else left.push(t); });
  const slots = s.demi ? (left.length > 1 ? ['half1', 'half2'] : ['half1']) : ['full'];
  left.forEach((t, i) => { out[t] = slots[i] || 'refused'; });
  return out;
}
export const refused = (s) => Object.values(place(s)).filter((x) => x === 'refused').length;

// ── 4. four seasons, three age groups, one file that follows ──────────────
export const SA = { seasons: ['2023–24', '2024–25', '2025–26', '2026–27'], first: 2023, visits: [48, 55, 60, 24], coach: ['A', 'B', 'B', 'C'], min: 1, max: 4, def: 3 };
export const SWIM = [{ id: 'ryma', born: 2014 }, { id: 'lina', born: 2015 }, { id: 'adam', born: 2016 }];
export const age = (born, i) => SA.first + i - born; // age reached in the second year of season i (1 to 4)
export const lane = (born, i) => Math.floor((age(born, i) - 8) / 2); // 0: 8–9, 1: 10–11, 2: 12–13
export const LANES = ['8–9', '10–11', '12–13'];
export const visits = (i) => SA.visits.slice(0, i).reduce((s, x) => s + x, 0);

// ── 5. eight players before a match ───────────────────────────────────────
export const DO = { match: '16/01', kids: ['nassim', 'sara', 'yanis', 'ines', 'walid', 'maya', 'sami', 'dounia'] };
export const FILE = { nassim: { doc: 'cert', until: '10/01', st: 'no' }, ines: { doc: 'accord', until: '', st: 'no' }, sami: { doc: 'cert', until: '30/01', st: 'soon' } };
export const DO_OPT = ['coach', 'bureau', 'parent'];
export const DO_DEF = 'coach';
export const ready = () => DO.kids.filter((k) => !FILE[k] || FILE[k].st !== 'no').length;
export const missing = () => DO.kids.length - ready();

// ── the sentences under the controls ──────────────────────────────────────
function cvSay(lang, k) {
  const N = num(lang); const v = CV[k]; const a = known(k); const u = silent(k);
  if (k === 'groupe') {
    if (lang === 'fr') return `Jeudi soir, dans le groupe : ${CV.messages} messages, dont ${a} réponses utiles (${v.yes} oui, ${v.no} non). ${CV.called} − ${a} = ${u} joueurs dont on ne sait rien, et la réserve n’est pas prévenue. ${EX.fr}`;
    if (lang === 'en') return `Thursday evening, in the group: ${CV.messages} messages, ${a} of them useful answers (${v.yes} yes, ${v.no} no). ${CV.called} − ${a} = ${u} players nobody knows about, and the reserve has not been told. ${EX.en}`;
    return `مساء الخميس في المجموعة: ${N(CV.messages)} رسالة، منها ${N(a)} أجوبة مفيدة (${N(v.yes)} نعم و${N(v.no)} لا). ${iso(`${CV.called} − ${a} = ${u}`)}: هذا عدد اللاعبين الذين لا نعرف عنهم شيئاً، والاحتياط لم يُخبَر. ${EX.ar}`;
  }
  if (lang === 'fr') return `Jeudi soir, dans l’application : ${v.yes} oui + ${v.no} non + ${v.hurt} blessé = ${a} réponses sur ${CV.called}. ${u} joueur n’a pas répondu : l’écran dit qui appeler. Les ${CV.reserves} remplaçants appelés ont dit oui : ${v.yes} + ${v.reserve} = ${sure(k)} joueurs sûrs. ${EX.fr}`;
  if (lang === 'en') return `Thursday evening, in the app: ${v.yes} yes + ${v.no} no + ${v.hurt} injured = ${a} answers out of ${CV.called}. ${u} player has not answered: the screen says who to phone. The ${CV.reserves} reserves called said yes: ${v.yes} + ${v.reserve} = ${sure(k)} players for certain. ${EX.en}`;
  return `مساء الخميس في التطبيق: ${N(v.yes)} نعم، و${N(v.no)} لا، و${N(v.hurt)} مصاب، أي ${N(a)} جواباً من ${N(CV.called)}. بقي لاعب واحد لم يجب، والشاشة تقول بمن نتّصل. وقد وافق اللاعبان الاحتياطيان: ${iso(`${v.yes} + ${v.reserve} = ${sure(k)}`)} لاعباً مؤكّداً. ${EX.ar}`;
}
export const sumText = (v) => `${MN.match} + ${MN.starters} × ${starter(v)} + ${MN.subs} × ${v} = ${minutesSum(v)}`;
function mnSay(lang, v) {
  const N = num(lang); const s = starter(v); const eq = v === s;
  if (lang === 'fr') return `${v} minutes pour chaque remplaçant : les six titulaires en jouent ${s}, le gardien ${MN.match}. ${sumText(v)} minutes de jeu, comme toujours. ${eq ? 'Les neuf joueurs de champ jouent autant.' : v === 0 ? 'Trois enfants sont venus et n’ont pas joué.' : `L’écart entre un titulaire et un remplaçant est de ${s - v} minutes.`} ${EX.fr}`;
  if (lang === 'en') return `${v} minutes for each substitute: the six starters play ${s}, the goalkeeper ${MN.match}. ${sumText(v)} playing minutes, as always. ${eq ? 'The nine outfield players play the same time.' : v === 0 ? 'Three children came and did not play.' : `The gap between a starter and a substitute is ${s - v} minutes.`} ${EX.en}`;
  return `${N(v)} دقيقة لكل بديل: يلعب كل أساسي من الستة ${N(s)} دقيقة، والحارس ${N(MN.match)}. ${iso(sumText(v))} دقيقة لعب، كما هو الحال دائماً. ${eq ? 'اللاعبون التسعة يلعبون الوقت نفسه.' : v === 0 ? 'ثلاثة أطفال حضروا ولم يلعبوا.' : `والفارق بين الأساسي والبديل ${N(s - v)} دقيقة.`} ${EX.ar}`;
}
const TEAM = {
  fr: { a: 'les petits', b: 'les moyens', c: 'les grands' },
  en: { a: 'the little ones', b: 'the middle group', c: 'the older ones' },
  ar: { a: 'الصغار', b: 'المتوسطون', c: 'الكبار' },
};
const SPOT = {
  fr: { full: 'tout le terrain à 17 h', half1: 'un demi-terrain à 17 h', half2: 'l’autre demi-terrain à 17 h', hall: 'la salle à 17 h', late: 'le terrain à 18 h 30', refused: 'refusés, le terrain est déjà pris' },
  en: { full: 'the whole pitch at 17:00', half1: 'one half of the pitch at 17:00', half2: 'the other half at 17:00', hall: 'the hall at 17:00', late: 'the pitch at 18:30', refused: 'refused, the pitch is already taken' },
  ar: { full: 'الملعب كله على 17:00', half1: 'نصف الملعب على 17:00', half2: 'النصف الآخر على 17:00', hall: 'القاعة على 17:00', late: 'الملعب على 18:30', refused: 'مرفوض، الملعب محجوز' },
};
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function trSay(lang, s) {
  const p = place(s); const r = refused(s); const T = TEAM[lang]; const free = s.demi && Object.values(p).filter((x) => x.startsWith('half')).length === 1;
  const list = ['a', 'b', 'c'].map((t) => `${T[t]}${lang === 'fr' ? ' : ' : ': '}${lang === 'ar' ? SPOT.ar[p[t]].replace(/\d\d:\d\d/, (h) => iso(h)) : SPOT[lang][p[t]]}`);
  if (lang === 'fr') return `${cap(list.join(' ; '))}. ${r ? `${r} équipe${r > 1 ? 's' : ''} sans place : on le sait le jour où l’on réserve, pas le mercredi.` : `Aucun double.${free ? ' Il reste même un demi-terrain libre pour un match reporté.' : ''}`} ${EX.fr}`;
  if (lang === 'en') return `${cap(list.join('; '))}. ${r ? `${r} team${r > 1 ? 's' : ''} with no place: you know it on the day you book, not on Wednesday.` : `No double booking.${free ? ' There is even half a pitch left for a postponed match.' : ''}`} ${EX.en}`;
  return `${list.join('؛ ')}. ${r ? `${r > 1 ? 'فريقان' : 'فريق واحد'} دون مكان: نعرف ذلك يوم الحجز، لا يوم الأربعاء.` : `لا حجز مزدوج.${free ? ' ويبقى نصف ملعب شاغراً لمباراة مؤجَّلة.' : ''}`} ${EX.ar}`;
}
function saSay(lang, i) {
  const N = num(lang); const s = SA.seasons[i - 1]; const g = LANES[lane(2015, i)]; const parts = SA.visits.slice(0, i); const sum = parts.length > 1 ? `${parts.join(' + ')} = ${visits(i)}` : `${visits(i)}`;
  const up = i > 1 && lane(2015, i) !== lane(2015, i - 1);
  if (lang === 'fr') return `Saison ${s} : Lina, née en 2015, est dans le groupe des ${g} ans${up ? ' : elle vient de changer de groupe' : ''}. Son dossier compte ${sum} présences, avec l’entraîneur ${SA.coach[i - 1]}. Personne n’a rien retapé. ${EX.fr}`;
  if (lang === 'en') return `Season ${s}: Lina, born in 2015, is in the ${g} age group${up ? ': she has just changed group' : ''}. Her file holds ${sum} sessions attended, with coach ${SA.coach[i - 1]}. Nobody typed anything again. ${EX.en}`;
  return `موسم ${iso(s)}: لينا، المولودة سنة ${N(2015)}، في مجموعة ${iso(g)} ${lane(2015, i) ? 'سنة' : 'سنوات'}${up ? '، وقد انتقلت إليها للتوّ' : ''}. في ملفّها ${iso(sum)} حضوراً، مع المدرّب ${N(SA.coach[i - 1])}. ولم يُعِد أحد كتابة شيء. ${EX.ar}`;
}
function doSay(lang, k) {
  const N = num(lang); const n = DO.kids.length; const r = ready(); const m = missing();
  const T = {
    fr: {
      coach: `L’entraîneur voit ${n} joueurs : ${r} prêts, ${m} pas prêts. Il ne voit ni le document en cause, ni sa date : il sait seulement qui ne peut pas être aligné pour l’instant.`,
      bureau: `Le secrétariat voit quoi réclamer : le certificat de Nassim, fini le 10/01, et l’accord parental d’Inès, jamais reçu. Celui de Sami finit le 30/01 : il est prêt pour le 16/01, et le rappel part déjà.`,
      parent: `Le parent de Nassim voit son enfant, et seulement lui : le certificat est à renouveler avant le 16/01. Les ${n - 1} autres familles restent invisibles pour lui.`,
    },
    en: {
      coach: `The coach sees ${n} players: ${r} ready, ${m} not ready. Neither the document nor its date is shown: only who cannot be lined up for now.`,
      bureau: `The office sees what to ask for: Nassim’s certificate, ended on 10/01, and Ines’s parental consent, never received. Sami’s certificate ends on 30/01: he is ready for 16/01, and the reminder is already on its way.`,
      parent: `Nassim’s parent sees their own child, and nobody else: the certificate has to be renewed before 16/01. The other ${n - 1} families stay invisible to them.`,
    },
    ar: {
      coach: `يرى المدرّب ${N(n)} لاعبين: ${N(r)} جاهزون و${N(m)} غير جاهزين. لا يرى الوثيقة المعنيّة ولا تاريخها، بل يعرف فقط من لا يمكن إشراكه الآن.`,
      bureau: `ترى الأمانة ما يجب طلبه: شهادة نسيم التي انتهت يوم ${iso('10/01')}، وموافقة وليّ إيناس التي لم تصل قط. أما شهادة سامي فتنتهي يوم ${iso('30/01')}: هو جاهز لمباراة ${iso('16/01')}، والتذكير في الطريق.`,
      parent: `يرى وليّ نسيم ابنه وحده: يجب تجديد الشهادة قبل ${iso('16/01')}. أما العائلات الـ${N(n - 1)} الأخرى فلا يراها.`,
    },
  };
  return `${T[lang][k]} ${EX[lang]}`;
}

export const CONTROLS = {
  fr: {
    convocation: { label: 'La convocation part par', options: ['Un groupe de messages', 'L’application du club'], say: (k) => cvSay('fr', k) },
    minutes: { label: 'Minutes par remplaçant', format: (v) => `${v} min`, say: (v) => mnSay('fr', v) },
    terrains: { label: 'Le calendrier sait', options: ['partager le terrain en deux', 'envoyer les petits en salle', 'décaler les grands à 18 h 30'], say: (s) => trSay('fr', s) },
    saison: { label: 'Saison', format: (v) => SA.seasons[v - 1], say: (v) => saSay('fr', v) },
    dossier: { label: 'Qui regarde', options: ['L’entraîneur', 'Le secrétariat', 'Le parent de Nassim'], say: (k) => doSay('fr', k) },
  },
  en: {
    convocation: { label: 'The call-up goes out by', options: ['A messaging group', 'The club’s app'], say: (k) => cvSay('en', k) },
    minutes: { label: 'Minutes per substitute', format: (v) => `${v} min`, say: (v) => mnSay('en', v) },
    terrains: { label: 'The calendar can', options: ['split the pitch in two', 'send the little ones to the hall', 'move the older ones to 18:30'], say: (s) => trSay('en', s) },
    saison: { label: 'Season', format: (v) => SA.seasons[v - 1], say: (v) => saSay('en', v) },
    dossier: { label: 'Who is looking', options: ['The coach', 'The office', 'Nassim’s parent'], say: (k) => doSay('en', k) },
  },
  ar: {
    convocation: { label: 'يُرسَل الاستدعاء عبر', options: ['مجموعة رسائل', 'تطبيق النادي'], say: (k) => cvSay('ar', k) },
    minutes: { label: 'دقائق كل بديل', format: (v) => iso(v), say: (v) => mnSay('ar', v) },
    terrains: { label: 'يستطيع الجدول', options: ['قسمة الملعب نصفين', 'إرسال الصغار إلى القاعة', `تأخير الكبار إلى ${iso('18:30')}`], say: (s) => trSay('ar', s) },
    saison: { label: 'الموسم', format: (v) => iso(SA.seasons[v - 1]), say: (v) => saSay('ar', v) },
    dossier: { label: 'من ينظر', options: ['المدرّب', 'الأمانة', 'وليّ نسيم'], say: (k) => doSay('ar', k) },
  },
};

const g = CV.groupe; const a = CV.appli;
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Équipes, académies · Algérie · 2027', title: ['Logiciel', 'club de sport'], titleSize: 88, subtitle: ['Convocations, matchs, terrains,', 'dossiers des joueurs, parents :', 'savoir jeudi qui sera là samedi'], when: 'Samedi, 8 h 40', hole: 'Il en manque deux' },
    convocation: {
      title: 'Jeudi soir, qui vient samedi ?',
      alt: `Le vestiaire d’une équipe construite pour l’exemple : ${CV.called} joueurs convoqués, ${CV.called} crochets. Par un groupe de messages : ${CV.messages} messages, ${known('groupe')} réponses utiles (${g.yes} oui, ${g.no} non), ${silent('groupe')} joueurs sans réponse, réserve non prévenue. Par l’application : ${a.yes} oui, ${a.no} non, ${a.hurt} blessé, ${silent('appli')} sans réponse, et ${CV.reserves} remplaçants appelés qui ont dit oui, soit ${sure('appli')} joueurs sûrs. Exemple construit.`,
      header: 'Choisissez par où part l’appel · exemple construit', top: { groupe: `${CV.messages} messages, ${known('groupe')} réponses`, appli: 'Une fiche, une question' },
      card: ['Samedi, 9 h 30', 'terrain du club'], btn: ['Oui', 'Non', 'Blessé'], close: 'liste close jeudi 20 h', reserve: { groupe: 'la réserve n’est pas prévenue', appli: 'deux remplaçants appelés : oui' },
      count: 'réponses connues', legend: { y: 'oui', n: 'non', h: 'blessé', u: { groupe: 'inconnus', appli: 'inconnu' } },
      line1: 'Le crochet vide se voit deux jours avant, pas le jour même.', foot: 'Exemple construit : équipe, messages et réponses inventés.',
    },
    minutes: {
      title: 'Qui a joué, et combien de minutes',
      alt: `Un petit terrain dont les bandes de pelouse servent de mesure : ${MN.pitch} joueurs sur le terrain pendant ${MN.match} minutes font ${TOTAL} minutes à partager entre ${MN.squad} joueurs. ${MN.step === 10 ? span(MN.min, MN.max, MN.step).map((v) => `Remplaçants à ${v} : ${sumText(v)}`).join('. ') : ''}. Exemple construit.`,
      header: 'Donnez des minutes aux remplaçants · exemple construit', axis: 'minutes', who: ['gardien', 'six titulaires', 'trois remplaçants'], total: `${TOTAL} minutes à partager, ni plus ni moins`,
      line1: 'Un nombre pour en parler. L’entraîneur reste maître du choix.', foot: `Exemple construit : ${MN.pitch} joueurs × ${MN.match} minutes = ${TOTAL}.`,
    },
    terrains: {
      title: 'Mercredi : trois équipes, un terrain',
      alt: 'Vue du dessus d’un club construit pour l’exemple, un mercredi. Trois équipes veulent le terrain à 17 h. Sans rien d’autre, une seule est placée et deux sont refusées. Chaque possibilité que le calendrier connaît, partager le terrain, ouvrir la salle, décaler à 18 h 30, trouve une place de plus. Avec deux possibilités, plus aucune équipe n’est refusée. Exemple construit.',
      header: 'Activez ce que le calendrier sait faire · exemple construit', t1: '17 h', t2: '18 h 30', pitch: 'terrain', hall: 'salle', gate: 'devant la grille', empty: 'libre, personne ne le voit', idle: 'libre', nobody: 'personne n’attend', team: { a: 'petits', b: 'moyens', c: 'grands' },
      res: ['trois équipes placées', 'deux placées, une refusée', 'une placée, deux refusées'],
      line1: 'Le refus arrive à la réservation, pas devant la grille.', foot: 'Exemple construit : équipes, terrain et heures inventés.',
    },
    saison: {
      title: 'Les enfants grandissent, le dossier suit',
      alt: `Un bassin vu du dessus : trois lignes d’eau sont trois groupes d’âge, quatre colonnes sont quatre saisons. Lina, née en 2015, nage avec les 8–9 ans, puis deux saisons avec les 10–11 ans, puis avec les 12–13 ans. Son dossier la suit : ${SA.visits.join(' + ')} = ${visits(4)} présences, trois entraîneurs, rien de retapé. Exemple construit.`,
      header: 'Faites avancer les saisons · exemple construit', years: 'ans', names: { ryma: 'Ryma', lina: 'Lina', adam: 'Adam' }, file: 'Le dossier de Lina', seen: 'présences', coach: (x) => `entraîneur ${x}`, sum: 'présences en tout', typed: 'Lignes retapées : 0',
      line1: 'On change la saison une fois, pas trois cents fiches.', foot: 'Exemple construit : enfants, groupes et présences inventés.',
    },
    dossier: {
      title: 'Prêts pour samedi ? Un album, trois regards',
      alt: `Un album de ${DO.kids.length} joueurs construits pour l’exemple, avant un match le 16 janvier 2027. ${ready()} sont prêts, ${missing()} ne le sont pas : le certificat de Nassim est fini le 10/01 et l’accord parental d’Inès n’a jamais été reçu. L’entraîneur voit seulement « prêt » ou « pas prêt » ; le secrétariat voit le document et la date ; le parent de Nassim ne voit que Nassim. Exemple construit.`,
      header: 'Choisissez qui regarde · exemple construit', match: 'Match du samedi 16 janvier',
      names: { nassim: 'Nassim', sara: 'Sara', yanis: 'Yanis', ines: 'Inès', walid: 'Walid', maya: 'Maya', sami: 'Sami', dounia: 'Dounia' },
      ok: 'prêt', no: 'pas prêt', full: 'complet', doc: { cert: 'certificat', accord: 'accord parent' }, until: (d) => `finit le ${d}`, ended: (d) => `fini le ${d}`, never: 'jamais reçu', todo: ['certificat', 'à renouveler'],
      res: { coach: `${ready()} prêts, ${missing()} pas prêts`, bureau: 'deux papiers à demander', parent: 'un papier pour son enfant' },
      line1: 'L’entraîneur sait qui est prêt. Il ne lit jamais le certificat.', foot: 'Exemple construit : enfants, documents et dates inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Teams and academies · Algeria · 2027', title: ['Sports club', 'software'], titleSize: 92, subtitle: ['Call-ups, matches, pitches,', 'player files, parents:', 'know on Thursday who comes', 'on Saturday'], when: 'Saturday, 8:40', hole: 'Two are missing' },
    convocation: {
      title: 'Thursday evening: who is coming Saturday?',
      alt: `The changing room of a team constructed for the example: ${CV.called} players called up, ${CV.called} hooks. Through a messaging group: ${CV.messages} messages, ${known('groupe')} useful answers (${g.yes} yes, ${g.no} no), ${silent('groupe')} players with no answer, reserve not told. Through the app: ${a.yes} yes, ${a.no} no, ${a.hurt} injured, ${silent('appli')} with no answer, and ${CV.reserves} reserves called who said yes, so ${sure('appli')} players for certain. Constructed example.`,
      header: 'Choose how the call goes out · constructed example', top: { groupe: `${CV.messages} messages, ${known('groupe')} answers`, appli: 'One card, one question' },
      card: ['Saturday, 9:30', 'club pitch'], btn: ['Yes', 'No', 'Injured'], close: 'list closes Thursday 20:00', reserve: { groupe: 'the reserve has not been told', appli: 'two reserves called: yes' },
      count: 'answers known', legend: { y: 'yes', n: 'no', h: 'injured', u: 'unknown' },
      line1: 'The empty hook shows two days before, not at the ground.', foot: 'Constructed example: team, messages and answers invented.',
    },
    minutes: {
      title: 'Who played, and for how many minutes',
      alt: `A small pitch whose mown stripes are used as a measure: ${MN.pitch} players on the pitch for ${MN.match} minutes make ${TOTAL} minutes to share between ${MN.squad} players. ${span(MN.min, MN.max, MN.step).map((v) => `Substitutes at ${v}: ${sumText(v)}`).join('. ')}. Constructed example.`,
      header: 'Give the substitutes minutes · constructed example', axis: 'minutes', who: ['keeper', 'six starters', 'three substitutes'], total: `${TOTAL} minutes to share, no more, no less`,
      line1: 'A number to talk about. The coach still makes the choice.', foot: `Constructed example: ${MN.pitch} players × ${MN.match} minutes = ${TOTAL}.`,
    },
    terrains: {
      title: 'Wednesday: three teams, one pitch',
      alt: 'A club constructed for the example, seen from above, on a Wednesday. Three teams want the pitch at 17:00. With nothing else, only one is placed and two are refused. Each possibility the calendar knows, splitting the pitch, opening the hall, moving to 18:30, finds one more place. With two possibilities, no team is refused any more. Constructed example.',
      header: 'Switch on what the calendar can do · constructed example', t1: '17:00', t2: '18:30', pitch: 'pitch', hall: 'hall', gate: 'outside the gate', empty: 'free, and nobody sees it', idle: 'free', nobody: 'nobody is waiting', team: { a: 'little ones', b: 'middle', c: 'older' },
      res: ['three teams placed', 'two placed, one refused', 'one placed, two refused'],
      line1: 'The refusal comes at booking time, not outside the gate.', foot: 'Constructed example: teams, pitch and hours invented.',
    },
    saison: {
      title: 'Children grow up, the file follows',
      alt: `A pool seen from above: three lanes are three age groups, four columns are four seasons. Lina, born in 2015, swims with the 8–9 group, then two seasons with the 10–11 group, then with the 12–13 group. Her file follows her: ${SA.visits.join(' + ')} = ${visits(4)} sessions attended, three coaches, nothing typed again. Constructed example.`,
      header: 'Move the seasons forward · constructed example', years: 'yrs', names: { ryma: 'Ryma', lina: 'Lina', adam: 'Adam' }, file: 'Lina’s file', seen: 'sessions', coach: (x) => `coach ${x}`, sum: 'sessions in all', typed: 'Lines typed again: 0',
      line1: 'You change the season once, not three hundred records.', foot: 'Constructed example: children, groups and sessions invented.',
    },
    dossier: {
      title: 'Ready for Saturday? One album, three views',
      alt: `An album of ${DO.kids.length} players constructed for the example, before a match on 16 January 2027. ${ready()} are ready, ${missing()} are not: Nassim’s certificate ended on 10/01 and Ines’s parental consent was never received. The coach only sees “ready” or “not ready”; the office sees the document and the date; Nassim’s parent only sees Nassim. Constructed example.`,
      header: 'Choose who is looking · constructed example', match: 'Match on Saturday 16 January',
      names: { nassim: 'Nassim', sara: 'Sara', yanis: 'Yanis', ines: 'Ines', walid: 'Walid', maya: 'Maya', sami: 'Sami', dounia: 'Dounia' },
      ok: 'ready', no: 'not ready', full: 'complete', doc: { cert: 'certificate', accord: 'consent form' }, until: (d) => `ends ${d}`, ended: (d) => `ended ${d}`, never: 'never received', todo: ['certificate', 'to renew'],
      res: { coach: `${ready()} ready, ${missing()} not ready`, bureau: 'two papers to ask for', parent: 'one paper for their child' },
      line1: 'The coach knows who is ready, and never reads the certificate.', foot: 'Constructed example: children, documents and dates invented.',
    },
  },
  ar: {
    cover: { eyebrow: `فرق وأكاديميات · الجزائر · ${iso(2027)}`, title: ['برنامج تسيير', 'نادي رياضي'], titleSize: 86, subtitle: ['الاستدعاءات والمباريات', 'والملاعب وملفات اللاعبين:', 'اعرف يوم الخميس', 'من سيحضر يوم السبت'], when: `السبت، ${iso('8:40')}`, hole: 'ينقص لاعبان' },
    convocation: {
      title: 'مساء الخميس: من سيأتي يوم السبت؟',
      alt: `غرفة ملابس فريق مركّب للمثال: ${iso(CV.called)} لاعباً مستدعى و${iso(CV.called)} علّاقة. عبر مجموعة رسائل: ${iso(CV.messages)} رسالة، و${iso(known('groupe'))} أجوبة مفيدة (${iso(g.yes)} نعم و${iso(g.no)} لا)، و${iso(silent('groupe'))} لاعبين دون جواب، والاحتياط لم يُخبَر. وعبر التطبيق: ${iso(a.yes)} نعم، و${iso(a.no)} لا، و${iso(a.hurt)} مصاب، ولاعب واحد دون جواب، ولاعبان احتياطيان وافقا، أي ${iso(sure('appli'))} لاعباً مؤكّداً. مثال مركّب.`,
      header: 'اختاروا كيف يُرسَل الاستدعاء · مثال مركّب', top: { groupe: `${iso(CV.messages)} رسالة، و${iso(known('groupe'))} أجوبة`, appli: 'بطاقة واحدة وسؤال واحد' },
      card: [`السبت، ${iso('9:30')}`, 'ملعب النادي'], btn: ['نعم', 'لا', 'مصاب'], close: `تُغلق القائمة الخميس ${iso('20:00')}`, reserve: { groupe: 'الاحتياط لم يُخبَر', appli: 'لاعبان احتياطيان: نعم' },
      count: 'أجوبة معروفة', legend: { y: 'نعم', n: 'لا', h: 'مصاب', u: 'دون جواب' },
      line1: 'العلّاقة الفارغة تُرى قبل يومين، لا عند حافة الملعب.', foot: 'مثال مركّب: الفريق والرسائل والأجوبة من الخيال.',
    },
    minutes: {
      title: 'من لعب، وكم دقيقة',
      alt: `ملعب صغير تُستعمل خطوط عشبه للقياس: ${iso(MN.pitch)} لاعبين في الملعب مدة ${iso(MN.match)} دقيقة يساوون ${iso(TOTAL)} دقيقة يتقاسمها ${iso(MN.squad)} لاعبين. ${span(MN.min, MN.max, MN.step).map((v) => `البدلاء بـ${iso(v)}: ${iso(sumText(v))}`).join('. ')}. مثال مركّب.`,
      header: 'أعطوا البدلاء دقائق · مثال مركّب', axis: 'دقيقة', who: ['حارس', 'ستة أساسيين', 'ثلاثة بدلاء'], total: `${iso(TOTAL)} دقيقة تُقسَّم، لا أكثر ولا أقلّ`,
      line1: 'رقم نتحدّث حوله، والاختيار يبقى للمدرّب.', foot: `مثال مركّب: ${iso(MN.pitch)} لاعبين مدة ${iso(MN.match)} دقيقة.`,
    },
    terrains: {
      title: 'الأربعاء: ثلاثة فرق وملعب واحد',
      alt: `نادٍ مركّب للمثال، يُرى من الأعلى يوم أربعاء. ثلاثة فرق تريد الملعب على ${iso('17:00')}. دون أي إمكانية أخرى يجد فريق واحد مكاناً ويُرفض اثنان. وكل إمكانية يعرفها الجدول، أي قسمة الملعب أو فتح القاعة أو التأخير إلى ${iso('18:30')}، تعطي مكاناً إضافياً. وبإمكانيتين لا يُرفض أي فريق. مثال مركّب.`,
      header: 'فعّلوا ما يستطيعه الجدول · مثال مركّب', t1: iso('17:00'), t2: iso('18:30'), pitch: 'الملعب', hall: 'القاعة', gate: 'أمام البوابة', empty: 'شاغر ولا أحد يراه', idle: 'شاغر', nobody: 'لا أحد ينتظر', team: { a: 'الصغار', b: 'المتوسطون', c: 'الكبار' },
      res: ['ثلاثة فرق وجدت مكاناً', 'فريقان لهما مكان وفريق مرفوض', 'فريق له مكان وفريقان مرفوضان'],
      line1: 'الرفض يأتي عند الحجز، لا أمام البوابة.', foot: 'مثال مركّب: الفرق والملعب والساعات من الخيال.',
    },
    saison: {
      title: 'الأطفال يكبرون، والملف يتبعهم',
      alt: `مسبح يُرى من الأعلى: ثلاثة أروقة هي ثلاث مجموعات عمرية، وأربعة أعمدة هي أربعة مواسم. لينا، المولودة سنة ${iso(2015)}، تسبح مع مجموعة ${iso('8–9')} سنوات، ثم موسمين مع ${iso('10–11')} سنة، ثم مع ${iso('12–13')} سنة. وملفّها يتبعها: ${iso(`${SA.visits.join(' + ')} = ${visits(4)}`)} حضوراً، وثلاثة مدرّبين، ولا شيء أُعيدت كتابته. مثال مركّب.`,
      header: 'قدّموا المواسم · مثال مركّب', years: ['سنوات', 'سنة', 'سنة'], names: { ryma: 'ريمة', lina: 'لينا', adam: 'آدم' }, file: 'ملفّ لينا', seen: 'حضوراً', coach: (x) => `المدرّب ${iso(x)}`, sum: 'مجموع الحضور', typed: `أسطر أُعيدت كتابتها: ${iso(0)}`,
      line1: 'نغيّر الموسم مرة واحدة، لا ثلاثمئة بطاقة.', foot: 'مثال مركّب: الأطفال والمجموعات والحضور من الخيال.',
    },
    dossier: {
      title: 'هل هم جاهزون ليوم السبت؟ ألبوم وثلاث نظرات',
      alt: `ألبوم من ${iso(DO.kids.length)} لاعبين مركّبين للمثال، قبل مباراة يوم ${iso(16)} جانفي ${iso(2027)}. ${iso(ready())} جاهزون و${iso(missing())} غير جاهزين: شهادة نسيم انتهت يوم ${iso('10/01')}، وموافقة وليّ إيناس لم تصل قط. المدرّب يرى فقط «جاهز» أو «غير جاهز»؛ والأمانة ترى الوثيقة والتاريخ؛ ووليّ نسيم لا يرى إلا نسيم. مثال مركّب.`,
      header: 'اختاروا من ينظر · مثال مركّب', match: `مباراة السبت ${iso(16)} جانفي`,
      names: { nassim: 'نسيم', sara: 'سارة', yanis: 'يانيس', ines: 'إيناس', walid: 'وليد', maya: 'مايا', sami: 'سامي', dounia: 'دنيا' },
      ok: 'جاهز', no: 'غير جاهز', full: 'ملفّ كامل', doc: { cert: 'شهادة', accord: 'موافقة الوليّ' }, until: (d) => `تنتهي ${iso(d)}`, ended: (d) => `انتهت ${iso(d)}`, never: 'لم تصل قط', todo: ['شهادة', 'يجب تجديدها'],
      res: { coach: `${iso(ready())} جاهزون، و${iso(missing())} غير جاهزين`, bureau: 'وثيقتان يجب طلبهما', parent: 'وثيقة واحدة تخصّ ابنه' },
      line1: 'المدرّب يعرف من هو جاهز، ولا يقرأ الشهادة أبداً.', foot: 'مثال مركّب: الأطفال والوثائق والتواريخ من الخيال.',
    },
  },
};
