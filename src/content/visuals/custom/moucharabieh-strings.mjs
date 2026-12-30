// Data, arithmetic and words of the figures of moucharabieh.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The practice, its people, the arrivals, the answers and the table of who sees what are constructed
// examples. The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const N = '\u00a0';
// Arabic: a counted noun after a number (one, two, 3 to 10, 11 to 99, then hundreds)
export const arN = (n, sg, one, two, few, many) => (n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':'); const comma = (l) => (l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », and between a number and its hour, everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) h(?![\wé’])/g, `$1${N}h`).replace(/h (\d\d)(?!\d)/g, `h${N}$1`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
// a time of day, from minutes
export const hm = (l, m) => { const h = Math.floor(m / 60); const q = String(m % 60).padStart(2, '0'); return l === 'fr' ? (m % 60 ? `${h} h ${q}` : `${h} h`) : `${h}:${q}`; };

// ── 1. twelve pieces of a file, six people who look ───────────────────────
export const PC = ['nom', 'heure', 'lieu', 'psy', 'demande', 'notes', 'docs', 'lettre', 'montant', 'urgence', 'accord', 'journal'];
export const VW = ['psy', 'coll', 'sec', 'compta', 'tech', 'soi']; export const VW_DEF = 'sec';
// 2 = visible, 1 = in part, 0 = closed; the order is that of PC. A proposal, to be settled by each practice.
export const SEE = { psy: [2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2], coll: [0, 2, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0], sec: [2, 2, 2, 2, 0, 0, 1, 1, 2, 2, 1, 0], compta: [1, 1, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0], tech: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], soi: [2, 2, 2, 2, 2, 0, 2, 2, 2, 2, 2, 1] };
export const volets = (k) => { const pick = (v) => PC.filter((_, i) => SEE[k][i] === v); return { open: pick(2), half: pick(1), shut: pick(0) }; };
export const PN = {
  fr: { nom: 'nom et téléphone', heure: 'heure de la séance', lieu: 'salle ou lien', psy: 'nom du psychologue', demande: 'première demande', notes: 'notes de séance', docs: 'documents reçus', lettre: 'lettre de synthèse', montant: 'montants réglés', urgence: 'proche à prévenir', accord: 'accord signé', journal: 'journal des ouvertures' },
  en: { nom: 'name and phone', heure: 'time of the session', lieu: 'room or link', psy: 'which psychologist', demande: 'first request', notes: 'session notes', docs: 'documents received', lettre: 'summary letter', montant: 'amounts paid', urgence: 'emergency contact', accord: 'signed consent', journal: 'log of openings' },
  ar: { nom: 'الاسم والهاتف', heure: 'ساعة الجلسة', lieu: 'القاعة أو الرابط', psy: 'اسم الأخصائي', demande: 'الطلب الأول', notes: 'ملاحظات الجلسة', docs: 'الوثائق المستلمة', lettre: 'رسالة الخلاصة', montant: 'المبالغ المدفوعة', urgence: 'شخص نتصل به', accord: 'الموافقة الموقّعة', journal: 'سجل الفتح' },
};
export const VN = {
  fr: { psy: 'Psychologue en charge', coll: 'Collègue du cabinet', sec: 'Secrétariat', compta: 'Comptabilité', tech: 'Technicien du logiciel', soi: 'La personne suivie' },
  en: { psy: 'Psychologist in charge', coll: 'Colleague in the practice', sec: 'Secretary', compta: 'Accountant', tech: 'Software technician', soi: 'The client' },
  ar: { psy: 'الأخصائي المتابِع', coll: 'زميل في العيادة', sec: 'السكرتارية', compta: 'المحاسبة', tech: 'تقني البرنامج', soi: 'الشخص المتابَع' },
};
// what "in part" means, for each viewer
export const HALF = {
  fr: { psy: { montant: 'réglé ou non, sans la somme' }, coll: { lieu: 'la salle prise, pas le lien' }, sec: { docs: 'un document est arrivé, sans l’ouvrir', lettre: 'à envoyer, sans la lire', accord: 'signé ou non' }, compta: { nom: 'un numéro à la place du nom', heure: 'la date, pas l’heure' }, tech: { journal: 'des lignes techniques, sans nom' }, soi: { journal: 'un rôle et une date' } },
  en: { psy: { montant: 'paid or not, without the sum' }, coll: { lieu: 'the room taken, not the link' }, sec: { docs: 'a document has arrived, without opening it', lettre: 'to be sent, without reading it', accord: 'signed or not' }, compta: { nom: 'a number instead of the name', heure: 'the date, not the time' }, tech: { journal: 'technical lines, without names' }, soi: { journal: 'a role and a date' } },
  ar: { psy: { montant: 'مدفوع أو لا، من دون المبلغ' }, coll: { lieu: 'القاعة المشغولة، لا الرابط' }, sec: { docs: 'وصلت وثيقة، من دون فتحها', lettre: 'تُرسَل من دون قراءتها', accord: 'موقّعة أو لا' }, compta: { nom: 'رقم مكان الاسم', heure: 'التاريخ، لا الساعة' }, tech: { journal: 'أسطر تقنية بلا أسماء' }, soi: { journal: 'دور وتاريخ' } },
};
const voSay = (l) => (k) => { const q = volets(k); const n = [q.open.length, q.half.length, q.shut.length]; const J = (L) => L.map((p) => PN[l][p]).join(comma(l)); const half = q.half.map((p) => `${PN[l][p]} (${HALF[l][k][p]})`).join(comma(l));
  // the shorter of the two lists is written out
  const listed = q.open.length && q.open.length <= 6 ? 'open' : 'shut';
  if (l === 'fr') return `${VN.fr[k]} : ${n[0]} ${s2(l, n[0], 'volet ouvert', 'volets ouverts')}, ${n[1]} ${s2(l, n[1], 'entrouvert', 'entrouverts')}, ${n[2]} ${s2(l, n[2], 'fermé', 'fermés')}, sur ${PC.length}. ${n[1] ? `En partie : ${half}. ` : ''}${k === 'tech' ? 'Rien du dossier n’est lisible.' : listed === 'open' ? `Visible : ${J(q.open)}.` : n[2] ? `Fermé : ${J(q.shut)}.` : 'Rien n’est fermé.'} Proposition à régler par le cabinet. ${EX.fr}`;
  if (l === 'en') return `${VN.en[k]}: ${n[0]} ${s2(l, n[0], 'shutter', 'shutters')} open, ${n[1]} half open, ${n[2]} closed, out of ${PC.length}. ${n[1] ? `In part: ${half}. ` : ''}${k === 'tech' ? 'Nothing in the file can be read.' : listed === 'open' ? `Visible: ${J(q.open)}.` : n[2] ? `Closed: ${J(q.shut)}.` : 'Nothing is closed.'} A proposal, for the practice to settle. ${EX.en}`;
  return `من ينظر: ${VN.ar[k]}. نوافذ مفتوحة: ${n[0]}، ونصف مفتوحة: ${n[1]}، ومغلقة: ${n[2]}، والمجموع ${PC.length}. ${n[1] ? `جزئياً: ${half}. ` : ''}${k === 'tech' ? 'لا شيء من الملف يُقرأ.' : listed === 'open' ? `الظاهر: ${J(q.open)}.` : n[2] ? `المغلق: ${J(q.shut)}.` : 'لا شيء مغلق.'} هذا اقتراح تضبطه العيادة. ${EX.ar}`; };

// ── 2. a pause between two sessions ───────────────────────────────────────
// the day of one psychologist, in minutes: two halves, sessions of 50 minutes
export const PZ = { min: 0, max: 30, step: 5, def: 10 }; export const HALVES = [[540, 750], [810, 1020]]; export const LEN = 50;
// minutes of early arrival and of late departure, for the first, second, ... session of the day
export const EARLY = [5, 8, 12, 10, 5, 15, 5, 10]; export const LATE = [4, 6, 2, 3, 7, 5, 3, 4];
export const couloir = (p) => { const S = []; HALVES.forEach(([a, b], h) => { for (let t = a; t + LEN <= b; t += LEN + p) S.push({ h, a: t, b: t + LEN }); }); const gaps = S.slice(1).map((s, i) => ({ i, h: s.h, same: s.h === S[i].h, from: S[i].b, to: s.a, meet: s.h === S[i].h && LATE[i] + EARLY[i + 1] > s.a - S[i].b })).filter((g) => g.same); return { S, gaps, n: S.length, meet: gaps.filter((g) => g.meet).length, end: S[S.length - 1].b }; };
export const MOST = couloir(0).n;
const coSay = (l) => (p) => { const q = couloir(p); const less = MOST - q.n;
  if (l === 'fr') return `${p ? `${p} minutes de pause` : 'Aucune pause'} : ${q.n} séances dans la journée${less ? `, soit ${less} de moins que sans pause` : ''}, ${q.meet} ${s2(l, q.meet, 'croisement', 'croisements')} dans le couloir, dernière séance finie à ${hm(l, q.end)}. ${EX.fr}`;
  if (l === 'en') return `${p ? `A pause of ${p} minutes` : 'No pause'}: ${q.n} sessions in the day${less ? `, ${less} fewer than with no pause` : ''}, ${q.meet} ${s2(l, q.meet, 'crossing', 'crossings')} in the corridor, last session over at ${hm(l, q.end)}. ${EX.en}`;
  return `${p ? `مدة الاستراحة: ${arN(p, 'دقيقة', '', '', 'دقائق', 'دقيقة')}` : 'بلا استراحة'}. جلسات اليوم: ${q.n}${less ? '، أي أقل بجلستين مما لو لم تكن هناك استراحة' : ''}. مرات التلاقي في الممر: ${q.meet}. نهاية آخر جلسة: ${hm(l, q.end)}. ${EX.ar}`; };

// ── 3. a reminder on a locked phone ───────────────────────────────────────
export const PM = ['cab', 'mot', 'prenom', 'heure', 'adr', 'motif']; export const PM_DEF = { cab: false, mot: true, prenom: false, heure: true, adr: false, motif: true };
// what each piece answers for the client (when, where, what for) and what it teaches somebody else
export const ASK = ['quand', 'ou', 'quoi']; export const TELL = { quand: ['heure'], ou: ['adr', 'cab'], quoi: ['mot', 'motif'] };
export const FACT = ['rdv', 'h', 'lieu', 'psy', 'qui', 'pourquoi']; export const LEAK = { rdv: ['cab', 'mot', 'heure', 'adr', 'motif'], h: ['heure'], lieu: ['adr', 'cab'], psy: ['cab', 'mot', 'motif'], qui: ['prenom'], pourquoi: ['motif'] };
export const rappel = (s) => { const on = PM.filter((k) => !!s[k]); return { on, ask: ASK.filter((a) => TELL[a].some((k) => s[k])), fact: FACT.filter((f) => LEAK[f].some((k) => s[k])) }; };
export const MN = {
  fr: { cab: 'Nom du cabinet', mot: 'Le mot « psychologue »', prenom: 'Prénom', heure: 'Heure', adr: 'Adresse', motif: 'Motif de la séance' },
  en: { cab: 'Name of the practice', mot: 'The word “psychologist”', prenom: 'First name', heure: 'Time', adr: 'Address', motif: 'Reason for the session' },
  ar: { cab: 'اسم العيادة', mot: 'كلمة «أخصائي نفسي»', prenom: 'الاسم الأول', heure: 'الساعة', adr: 'العنوان', motif: 'سبب الجلسة' },
};
export const AN = { fr: { quand: 'quand', ou: 'où', quoi: 'pour quoi' }, en: { quand: 'when', ou: 'where', quoi: 'what for' }, ar: { quand: 'متى', ou: 'أين', quoi: 'لماذا' } };
export const FN = {
  fr: { rdv: 'il y a un rendez-vous', h: 'à quelle heure', lieu: 'à quel endroit', psy: 'chez un psychologue', qui: 'pour qui', pourquoi: 'pour quel motif' },
  en: { rdv: 'there is an appointment', h: 'at what time', lieu: 'in what place', psy: 'with a psychologist', qui: 'for whom', pourquoi: 'for what reason' },
  ar: { rdv: 'هناك موعد', h: 'في أي ساعة', lieu: 'في أي مكان', psy: 'عند أخصائي نفسي', qui: 'لمن', pourquoi: 'لأي سبب' },
};
const raSay = (l) => (s) => { const q = rappel(s); const J = (L) => (L.length ? ` (${L.join(comma(l))})` : ''); const low = (w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1)); const k = q.on.length; const a = q.ask.length; const f = q.fact.length;
  if (l === 'fr') return `${k} ${s2(l, k, 'élément coché', 'éléments cochés')} sur ${PM.length}${J(q.on.map((x) => low(MN.fr[x])))}. Sur l’écran verrouillé, la personne suivie lit ${a} ${s2(l, a, 'réponse', 'réponses')} sur ${ASK.length}${J(q.ask.map((x) => AN.fr[x]))}${a < ASK.length ? ' ; le reste l’attend après déverrouillage' : ''}. Quelqu’un d’autre apprend ${f} ${s2(l, f, 'chose', 'choses')} sur ${FACT.length}${J(q.fact.map((x) => FN.fr[x]))}. ${EX.fr}`;
  if (l === 'en') return `${k} ${s2(l, k, 'piece', 'pieces')} ticked out of ${PM.length}${J(q.on.map((x) => low(MN.en[x])))}. On the locked screen, the client reads ${a} ${s2(l, a, 'answer', 'answers')} out of ${ASK.length}${J(q.ask.map((x) => AN.en[x]))}${a < ASK.length ? '; the rest waits behind the unlocking' : ''}. Somebody else learns ${f} ${s2(l, f, 'thing', 'things')} out of ${FACT.length}${J(q.fact.map((x) => FN.en[x]))}. ${EX.en}`;
  return `العناصر المختارة: ${k} من ${PM.length}${J(q.on.map((x) => MN.ar[x]))}. ما يقرؤه الشخص المتابَع على الشاشة المقفلة: ${a} من ${ASK.length}${J(q.ask.map((x) => AN.ar[x]))}${a < ASK.length ? '، والباقي ينتظره بعد فتح القفل' : ''}. ما يعرفه شخص آخر: ${f} من ${FACT.length}${J(q.fact.map((x) => FN.ar[x]))}. ${EX.ar}`; };

// ── 4. a slot that comes free ─────────────────────────────────────────────
// hours before the session from which each person knows that they cannot come; null: never answers
export const FA = { min: 6, max: 72, step: 6, def: 24 }; export const KNOW = [168, 168, 120, 96, 72, 60, 36, 28, 20, 14, 5, null];
// two rules of the example: a slot can be offered again with 18 hours left; a message read more than 24 hours too soon is forgotten
export const LEFT = 18; export const HOLD = 24;
export const person = (n, k) => { if (k === null) return { st: 'non', t: 0, why: 'never' }; if (n - k > HOLD) return { st: 'non', t: 0, why: 'forgot' }; const t = Math.min(n, k); return { st: t >= LEFT ? 'ok' : 'tard', t }; };
export const facade = (n) => { const P = KNOW.map((k) => person(n, k)); const c = (s) => P.filter((p) => p.st === s).length; return { P, ok: c('ok'), late: c('tard'), none: c('non'), forgot: P.filter((p) => p.why === 'forgot').length }; };
export const hAr = (n) => arN(n, 'ساعة', 'ساعة واحدة', 'ساعتين', 'ساعات', 'ساعة');
const faSay = (l) => (n) => { const q = facade(n);
  if (l === 'fr') return `Rappel envoyé ${n} h avant la séance : ${q.ok} ${s2(l, q.ok, 'créneau libéré', 'créneaux libérés')} à temps, ${q.late} trop tard, ${q.none} sans réponse, sur ${KNOW.length}. ${s2(l, q.forgot, 'Oubli dû', 'Oublis dus')} à un message parti trop tôt : ${q.forgot}. ${EX.fr}`;
  if (l === 'en') return `Reminder sent ${n} hours before the session: ${q.ok} ${s2(l, q.ok, 'slot', 'slots')} freed in time, ${q.late} too late, ${q.none} without an answer, out of ${KNOW.length}. Messages forgotten because they left too soon: ${q.forgot}. ${EX.en}`;
  return `يُرسل التذكير قبل الجلسة بـ ${hAr(n)}. مواعيد تحرّرت في وقتها: ${q.ok} من ${KNOW.length}. بعد فوات الأوان: ${q.late}. بلا جواب: ${q.none}. رسائل نُسيت لأنها أُرسلت باكراً جداً: ${q.forgot}. ${EX.ar}`; };

// ── 5. an online session that goes wrong ──────────────────────────────────
export const EV = ['reseau', 'piece', 'batterie', 'lien', 'absent', 'malade']; export const EV_DEF = 'reseau';
export const EN = {
  fr: { reseau: 'Le réseau tombe', piece: 'Quelqu’un entre dans la pièce', batterie: 'La batterie est vide', lien: 'Le lien a été transféré', absent: 'La personne ne vient pas', malade: 'Votre psychologue est malade' },
  en: { reseau: 'The network drops', piece: 'Somebody enters the room', batterie: 'The battery is flat', lien: 'The link was forwarded', absent: 'The client does not appear', malade: 'The psychologist is ill' },
  ar: { reseau: 'الشبكة تنقطع', piece: 'شخص يدخل الغرفة', batterie: 'البطارية فارغة', lien: 'الرابط أُعيد إرساله', absent: 'الشخص المتابَع لا يحضر', malade: 'الأخصائي مريض' },
};
export const SIGN = {
  fr: { reseau: 'voix seule', piece: 'rideau tiré', batterie: 'on attend', lien: 'reste dehors', absent: 'on appelle', malade: 'reportée' },
  en: { reseau: 'voice only', piece: 'curtain drawn', batterie: 'we wait', lien: 'stays outside', absent: 'we call', malade: 'moved' },
  ar: { reseau: 'الصوت وحده', piece: 'الستار مسدل', batterie: 'ننتظر', lien: 'يبقى خارجاً', absent: 'نتصل', malade: 'تأجّلت' },
};
// four answers per event: the software alone, the psychologist, written in the file, not written; in lines short enough for a panel
export const DO = {
  fr: {
    reseau: [['passe à la voix seule et', 'garde la salle ouverte'], ['appelle le numéro', 'convenu d’avance'], ['coupure à 14 h 20,', 'reprise par téléphone'], ['les mots prononcés', 'avant la coupure']],
    piece: [['un geste de la personne', 'coupe l’image et le son'], ['s’arrête, puis demande', 'si elle veut reprendre'], ['séance en pause, puis', 'reprise ou reportée'], ['qui est entré,', 'ni pourquoi']],
    batterie: [['garde la place ; le lien', 'marche sur un autre', 'appareil'], ['attend le délai convenu,', 'puis appelle'], ['séance écourtée,', 'avec sa durée réelle'], ['une supposition sur', 'ce départ']],
    lien: [['n’ouvre pas, car le lien', 'seul ne suffit pas'], ['pose la question convenue', 'avant de faire entrer'], ['un accès refusé,', 'avec l’heure'], ['un nom deviné pour', 'cette autre personne']],
    absent: [['note « non connectée »', 'et n’envoie rien seul'], ['décide d’appeler', 'ou de laisser du temps'], ['une absence,', 'sans commentaire'], ['une raison imaginée']],
    malade: [['prépare un message neutre', 'et de nouvelles dates'], ['dit qui prévenir', 'de vive voix'], ['séance reportée', 'par le cabinet'], ['la maladie de votre', 'psychologue']],
  },
  en: {
    reseau: [['switches to voice only,', 'keeps the room open'], ['calls the number', 'agreed beforehand'], ['cut at 14:20,', 'resumed by phone'], ['the words spoken', 'before the cut']],
    piece: [['one gesture by the client', 'cuts image and sound'], ['stops, then asks whether', 'they wish to go on'], ['session paused, then', 'resumed or moved'], ['who came in,', 'or why']],
    batterie: [['keeps the place; the link', 'works on another device'], ['waits the agreed time,', 'then calls'], ['session cut short,', 'with its real length'], ['a guess about', 'why they left']],
    lien: [['does not open, as the', 'link alone is not enough'], ['asks the agreed question', 'before letting anyone in'], ['an access refused,', 'with the time'], ['a guessed name for', 'that other person']],
    absent: [['notes “not connected”', 'and sends nothing alone'], ['decides to call', 'or to leave some time'], ['an absence,', 'without comment'], ['an imagined reason']],
    malade: [['prepares a neutral', 'message and new dates'], ['says who should be', 'told by voice'], ['session moved', 'by the practice'], ['the illness of', 'the psychologist']],
  },
  ar: {
    reseau: [['ينتقل إلى الصوت وحده', 'ويُبقي القاعة مفتوحة'], ['يتصل بالرقم', 'المتفق عليه من قبل'], ['انقطاع عند 14:20،', 'ومتابعة بالهاتف'], ['الكلمات التي قيلت', 'قبل الانقطاع']],
    piece: [['حركة من الشخص المتابَع', 'تقطع الصورة والصوت'], ['يتوقف، ثم يسأله', 'هل يرغب في المتابعة'], ['جلسة متوقفة، ثم', 'استُؤنفت أو أُجّلت'], ['من دخل،', 'ولا لماذا دخل']],
    batterie: [['يحفظ المكان، والرابط', 'يعمل على جهاز آخر'], ['ينتظر المهلة المتفق', 'عليها، ثم يتصل'], ['جلسة قُصّرت،', 'مع مدتها الفعلية'], ['تخمين عن', 'سبب الخروج']],
    lien: [['لا يفتح، فالرابط', 'وحده لا يكفي'], ['يطرح السؤال المتفق عليه', 'قبل إدخال أي شخص'], ['دخول مرفوض،', 'مع الساعة'], ['اسم مخمَّن', 'لذلك الشخص الآخر']],
    absent: [['يسجّل «غير متصل»', 'ولا يرسل شيئاً وحده'], ['يقرر أن يتصل', 'أو أن يترك بعض الوقت'], ['غياب،', 'بلا تعليق'], ['سبب متخيَّل']],
    malade: [['يحضّر رسالة محايدة', 'وتواريخ جديدة'], ['يحدد من يُبلَّغ', 'بصوت إنسان'], ['جلسة أجّلتها', 'العيادة'], ['مرض الأخصائي']],
  },
};
export const HEADS = { fr: ['Le logiciel, tout seul', 'Votre psychologue', 'Écrit dans le dossier', 'Pas écrit'], en: ['The software, by itself', 'The psychologist', 'Written in the file', 'Not written'], ar: ['البرنامج وحده', 'الأخصائي', 'يُكتب في الملف', 'لا يُكتب'] };
const poSay = (l) => (k) => { const d = DO[l][k].map((x) => x.join(' ')); const h = HEADS[l]; return `${EN[l][k]}. ${h.map((w, i) => `${w}${col(l)} ${d[i]}`).join('. ')}. ${EX[l]}`; };

// ── lists used by the captions and the descriptions ───────────────────────
export const listVolets = (l) => VW.map((k) => { const q = volets(k); return `${VN[l][k]}${col(l)} ${q.open.length} / ${q.half.length} / ${q.shut.length}`; }).join(semi(l));
export const listCouloir = (l) => span(PZ.min, PZ.max, PZ.step).map((p) => { const q = couloir(p); return `${p}${col(l)} ${q.n} / ${q.meet} / ${hm(l, q.end)}`; }).join(semi(l));
const T = (...a) => Object.fromEntries(PM.map((k) => [k, a.includes(k)]));
export const SETS = [T(), T('heure'), T('heure', 'adr'), PM_DEF, T(...PM)];
const SN = { fr: ['rien', 'l’heure seule', 'heure et adresse', 'le message de la scène', 'tout'], en: ['nothing', 'the time alone', 'time and address', 'the message of the scene', 'everything'], ar: ['لا شيء', 'الساعة وحدها', 'الساعة والعنوان', 'رسالة المشهد', 'كل شيء'] };
export const listRappel = (l) => SETS.map((s, i) => { const q = rappel(s); return `${SN[l][i]}${col(l)} ${q.ask.length} / ${q.fact.length}`; }).join(semi(l));
export const listFacade = (l) => [6, 18, 24, 36, 48, 60, 72].map((n) => { const q = facade(n); return `${n}${col(l)} ${q.ok} / ${q.late} / ${q.none}`; }).join(semi(l));
export const listPorte = (l) => EV.map((k) => `${EN[l][k]}${col(l)} ${SIGN[l][k]}`).join(semi(l));

const C0 = {
  fr: {
    volets: { label: 'Qui regarde', options: VN.fr, say: voSay('fr') },
    couloir: { label: 'Pause entre deux séances, en minutes', format: (v) => `${v} min`, say: coSay('fr') },
    rappel: { label: 'Dans le message', options: MN.fr, say: raSay('fr') },
    facade: { label: 'Rappel envoyé avant la séance', format: (v) => `${v} h`, say: faSay('fr') },
    porte: { label: 'Ce qui arrive', options: EN.fr, say: poSay('fr') },
  },
  en: {
    volets: { label: 'Who looks', options: VN.en, say: voSay('en') },
    couloir: { label: 'Pause between two sessions, in minutes', format: (v) => `${v} min`, say: coSay('en') },
    rappel: { label: 'In the message', options: MN.en, say: raSay('en') },
    facade: { label: 'Reminder sent before the session', format: (v) => `${v} h`, say: faSay('en') },
    porte: { label: 'What happens', options: EN.en, say: poSay('en') },
  },
  ar: {
    volets: { label: 'من ينظر', options: VN.ar, say: voSay('ar') },
    couloir: { label: 'الاستراحة بين جلستين بالدقائق', format: (v) => String(v), say: coSay('ar') },
    rappel: { label: 'في الرسالة', options: MN.ar, say: raSay('ar') },
    facade: { label: 'كم ساعة قبل الجلسة يُرسل التذكير', format: (v) => String(v), say: faSay('ar') },
    porte: { label: 'ما الذي يحدث', options: EN.ar, say: poSay('ar') },
  },
};
export const CONTROLS = { ...C0, fr: typo(C0.fr) };

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Cabinets, centres, plateformes · 2027', title: ['Logiciel', 'psychologue'], titleSize: 122, subtitle: ['Le bois ajouré laisse passer l’air', 'et la lumière, pas les visages.'] },
    volets: { l: 'fr', title: 'Douze volets, un seul dossier', header: 'Chaque volet s’ouvre selon la tâche de qui regarde', alt: `Un écran de bois tourné avec 12 petits volets, un par élément du dossier. Selon la personne qui regarde, chaque volet est ouvert, entrouvert ou fermé, et un mot le dit. Volets ouverts / entrouverts / fermés · ${listVolets('fr')}. Exemple construit.`, st: ['fermé', 'en partie', 'visible'], cell: { nom: ['nom et', 'téléphone'], heure: ['heure de', 'la séance'], lieu: ['salle', 'ou lien'], psy: ['nom du', 'psychologue'], demande: ['première', 'demande'], notes: ['notes', 'de séance'], docs: ['documents', 'reçus'], lettre: ['lettre de', 'synthèse'], montant: ['montants', 'réglés'], urgence: ['proche', 'à prévenir'], accord: ['accord', 'signé'], journal: ['journal des', 'ouvertures'] }, box: ['Ouverts', 'En partie', 'Fermés'], foot: 'Une proposition à régler par le cabinet, et non une règle.' },
    couloir: { l: 'fr', title: 'Un jour de séances dans le couloir', header: 'Lumière : une séance. Bois sombre : la pause', alt: `Deux longs couloirs, le matin et l’après-midi. Chaque séance est une tache de lumière ajourée, chaque pause un fuseau de bois sombre. Un signe et le mot « croisement » marquent l’endroit où deux personnes sont ensemble. Minutes de pause, puis séances / croisements / fin · ${listCouloir('fr')}. Exemple construit.`, unit: (p) => (p ? 'minutes de pause' : 'aucune pause'), half: ['Matin', 'Après-midi'], range: ['9 h – 12 h 30', '13 h 30 – 17 h'], meet: 'croisement', box: ['Séances', 'Croisements', 'Fin de journée'], foot: 'Un seul agenda, des arrivées et des départs fixés d’avance.' },
    rappel: { l: 'fr', title: 'Le même message, vu des deux côtés', header: 'Expéditeur : un nom neutre, choisi avec la personne', alt: `Deux côtés du même écran de bois. À l’intérieur, la personne suivie lit trois réponses : quand, où, pour quoi. Dans la rue, quelqu’un voit l’écran verrouillé et peut apprendre six choses. Contenu du message, puis réponses lues sur l’écran / choses apprises par un tiers · ${listRappel('fr')}. Exemple construit.`, side: ['De l’intérieur', 'Depuis la rue'], sub: ['la personne suivie', 'quelqu’un d’autre'], opt: { cab: 'nom du cabinet', mot: '« psychologue »', prenom: 'prénom', heure: 'heure', adr: 'adresse', motif: 'motif' }, ask: { quand: 'Quand ?', ou: 'Où ?', quoi: 'Pour quoi ?' }, yes: 'sur l’écran', later: 'une fois déverrouillé', fact: { rdv: 'un rendez-vous', h: 'son heure', lieu: 'son lieu', psy: 'le métier', qui: 'le prénom', pourquoi: 'le motif' }, seen: 'appris', not: 'caché', box: ['Réponses lues, sur 3', 'Choses apprises, sur 6'], foot: 'Une heure et un nom neutre suffisent. Le reste est derrière.' },
    facade: { l: 'fr', title: 'Douze fenêtres, un même rappel', header: 'Une fenêtre par personne qui ne pourra pas venir', alt: `Une façade de 12 fenêtres, une par personne de l’exemple qui ne pourra pas venir. Selon l’heure du rappel, la fenêtre est rallumée à temps, allumée trop tard, ou reste sombre sans réponse. Heures avant la séance, puis à temps / trop tard / sans réponse · ${listFacade('fr')}. Exemple construit.`, lead: 'heures avant la séance', st: { ok: 'à temps', tard: 'trop tard', non: 'sans réponse' }, knows: 'le sait', before: (h) => `${h} h avant`, never: ['ne répond à', 'aucun message'], ans: (h) => `${h} h`, box: ['À temps', 'Trop tard', 'Sans réponse'], foot: `À temps : au moins ${LEFT} heures pour proposer le créneau.` },
    porte: { l: 'fr', title: 'La séance en ligne, et l’imprévu', header: 'Ce qui bouge dans la pièce, et qui fait quoi', alt: `Une pièce fraîche avec une fenêtre de bois ajouré, un rideau, une porte à deux battants, un banc et une cruche. Selon l’événement, la fenêtre, le rideau ou la porte change, et un mot le dit. Événement, puis signe · ${listPorte('fr')}. Exemple construit.`, foot: 'Le numéro à appeler se convient avant la première séance.' },
  },
  en: {
    cover: { eyebrow: 'Practices, centres, platforms · 2027', title: ['Psychologist', 'software'], titleSize: 112, subtitle: ['The lattice lets air and light', 'through, and shows no faces.'] },
    volets: { l: 'en', title: 'Twelve shutters, one file', header: 'Each shutter opens according to the task of who looks', alt: `A turned-wood screen with 12 small shutters, one per piece of the file. Depending on who looks, each shutter is open, half open or closed, and a word says so. Shutters open / half open / closed · ${listVolets('en')}. Constructed example.`, st: ['closed', 'in part', 'visible'], cell: { nom: ['name', 'and phone'], heure: ['time of', 'the session'], lieu: ['room', 'or link'], psy: ['which', 'psychologist'], demande: ['first', 'request'], notes: ['session', 'notes'], docs: ['documents', 'received'], lettre: ['summary', 'letter'], montant: ['amounts', 'paid'], urgence: ['emergency', 'contact'], accord: ['signed', 'consent'], journal: ['log of', 'openings'] }, box: ['Open', 'In part', 'Closed'], foot: 'A proposal for the practice to settle, not a rule.' },
    couloir: { l: 'en', title: 'A day of sessions along the corridor', header: 'Light: a session. Dark wood: the pause', alt: `Two long corridors, morning and afternoon. Each session is a patch of latticed light, each pause a spindle of dark wood. A sign and the word "crossing" mark the place where two people are together. Minutes of pause, then sessions / crossings / end · ${listCouloir('en')}. Constructed example.`, unit: (p) => (p ? 'minutes of pause' : 'no pause'), half: ['Morning', 'Afternoon'], range: ['9:00 – 12:30', '13:30 – 17:00'], meet: 'crossing', box: ['Sessions', 'Crossings', 'Last one ends'], foot: 'One diary, with arrivals and departures fixed in advance.' },
    rappel: { l: 'en', title: 'The same message, from both sides', header: 'Sender: a neutral name, chosen with the client', alt: `Two sides of the same wooden screen. Inside, the client reads three answers: when, where, what for. In the street, somebody sees the locked screen and can learn six things. Content of the message, then answers read on the screen / things learned by somebody else · ${listRappel('en')}. Constructed example.`, side: ['From inside', 'From the street'], sub: ['the client', 'somebody else'], opt: { cab: 'practice name', mot: '“psychologist”', prenom: 'first name', heure: 'time', adr: 'address', motif: 'reason' }, ask: { quand: 'When?', ou: 'Where?', quoi: 'What for?' }, yes: 'on the screen', later: 'once unlocked', fact: { rdv: 'an appointment', h: 'its time', lieu: 'its place', psy: 'the profession', qui: 'the first name', pourquoi: 'the reason' }, seen: 'learned', not: 'hidden', box: ['Answers read, out of 3', 'Things learned, out of 6'], foot: 'A time and a neutral name are enough. The rest is behind.' },
    facade: { l: 'en', title: 'Twelve windows, one reminder', header: 'One window per person who will not be able to come', alt: `A façade of 12 windows, one per person of the example who will not be able to come. Depending on the hour of the reminder, the window is lit again in time, lit too late, or stays dark without an answer. Hours before the session, then in time / too late / no answer · ${listFacade('en')}. Constructed example.`, lead: 'hours before the session', st: { ok: 'in time', tard: 'too late', non: 'no answer' }, knows: 'they know', before: (h) => `${h} h before`, never: ['answers', 'no message'], ans: (h) => `${h} h`, box: ['In time', 'Too late', 'No answer'], foot: `In time: at least ${LEFT} hours left to offer the slot again.` },
    porte: { l: 'en', title: 'When an online session goes off plan', header: 'What moves in the room, and who does what', alt: `A cool room with a latticed window, a curtain, a door with two leaves, a bench and a water jug. Depending on the event, the window, the curtain or the door changes, and a word says so. Event, then sign · ${listPorte('en')}. Constructed example.`, foot: 'The number to call is agreed before the first session.' },
  },
  ar: {
    cover: { eyebrow: 'عيادات ومراكز ومنصات · 2027', title: ['برنامج', 'للأخصائي النفسي'], titleSize: 98, subtitle: ['المشربية تُدخل الهواء والضوء،', 'ولا تُظهر الوجوه.'] },
    volets: { l: 'ar', title: 'اثنتا عشرة نافذة وملف واحد', header: 'كل نافذة تُفتح بحسب مهمة من ينظر', alt: `مشربية من الخشب المخروط فيها 12 نافذة صغيرة، نافذة لكل عنصر من الملف. بحسب من ينظر تكون كل نافذة مفتوحة أو نصف مفتوحة أو مغلقة، وكلمة تقول ذلك. النوافذ المفتوحة / نصف المفتوحة / المغلقة · ${listVolets('ar')}. مثال مركّب.`, st: ['مغلق', 'جزئياً', 'ظاهر'], cell: { nom: ['الاسم', 'والهاتف'], heure: ['ساعة', 'الجلسة'], lieu: ['القاعة', 'أو الرابط'], psy: ['اسم', 'الأخصائي'], demande: ['الطلب', 'الأول'], notes: ['ملاحظات', 'الجلسة'], docs: ['الوثائق', 'المستلمة'], lettre: ['رسالة', 'الخلاصة'], montant: ['المبالغ', 'المدفوعة'], urgence: ['شخص', 'نتصل به'], accord: ['الموافقة', 'الموقّعة'], journal: ['سجل', 'الفتح'] }, box: ['مفتوحة', 'جزئياً', 'مغلقة'], foot: 'اقتراح تضبطه العيادة، وليس قاعدة.' },
    couloir: { l: 'ar', title: 'يوم من الجلسات في الممر', header: 'الضوء: جلسة. والخشب الداكن: استراحة', alt: `ممران طويلان، للصباح وبعد الظهر. كل جلسة بقعة ضوء مخرّمة، وكل استراحة عمود من الخشب الداكن. وعلامة مع كلمة «تلاقٍ» تدل على المكان الذي يجتمع فيه شخصان. دقائق الاستراحة، ثم الجلسات / مرات التلاقي / النهاية · ${listCouloir('ar')}. مثال مركّب.`, unit: (p) => (!p ? 'بلا استراحة' : p <= 10 ? 'دقائق استراحة' : 'دقيقة استراحة'), half: ['الصباح', 'بعد الظهر'], range: ['من 9:00 إلى 12:30', 'من 13:30 إلى 17:00'], meet: 'تلاقٍ', box: ['الجلسات', 'مرات التلاقي', 'نهاية آخر جلسة'], foot: 'جدول واحد، ومواعيد وصول ومغادرة محددة مسبقاً.' },
    rappel: { l: 'ar', title: 'الرسالة نفسها من الجهتين', header: 'المرسل: اسم محايد يُختار مع الشخص المتابَع', alt: `جهتان لمشربية واحدة. من الداخل يقرأ الشخص المتابَع ثلاثة أجوبة: متى، وأين، ولماذا. ومن الشارع يرى شخص آخر الشاشة المقفلة وقد يعرف ستة أشياء. محتوى الرسالة، ثم الأجوبة على الشاشة / ما يعرفه شخص آخر · ${listRappel('ar')}. مثال مركّب.`, side: ['من الداخل', 'من الشارع'], sub: ['الشخص المتابَع', 'شخص آخر'], opt: { cab: 'اسم العيادة', mot: '«أخصائي نفسي»', prenom: 'الاسم الأول', heure: 'الساعة', adr: 'العنوان', motif: 'السبب' }, ask: { quand: 'متى؟', ou: 'أين؟', quoi: 'لماذا؟' }, yes: 'على الشاشة', later: 'بعد فتح القفل', fact: { rdv: 'وجود موعد', h: 'ساعته', lieu: 'مكانه', psy: 'المهنة', qui: 'الاسم الأول', pourquoi: 'السبب' }, seen: 'معروف', not: 'مخفي', box: ['أجوبة مقروءة، من 3', 'أشياء معروفة، من 6'], foot: 'ساعة واسم محايد يكفيان. والباقي خلف القفل.' },
    facade: { l: 'ar', title: 'اثنتا عشرة نافذة وتذكير واحد', header: 'نافذة لكل شخص لن يستطيع الحضور', alt: `واجهة من 12 نافذة، نافذة لكل شخص في المثال لن يستطيع الحضور. بحسب ساعة التذكير تُضاء النافذة في وقتها، أو تُضاء بعد فوات الأوان، أو تبقى مظلمة بلا جواب. الساعات قبل الجلسة، ثم في الوقت / بعد الفوات / بلا جواب · ${listFacade('ar')}. مثال مركّب.`, lead: 'ساعة قبل الجلسة', leadOf: (n) => (n <= 10 ? 'ساعات قبل الجلسة' : 'ساعة قبل الجلسة'), st: { ok: 'في الوقت', tard: 'فات الأوان', non: 'بلا جواب' }, knows: 'يعلم قبل', before: (h) => hAr(h), never: ['لا يجيب عن', 'أي رسالة'], ans: (h) => hAr(h), box: ['في الوقت', 'فات الأوان', 'بلا جواب'], foot: `في الوقت: بقيت ${LEFT} ساعة على الأقل لعرض الموعد.` },
    porte: { l: 'ar', title: 'الجلسة عن بعد حين يحدث طارئ', header: 'ما يتحرك في الغرفة، ومن يفعل ماذا', alt: `غرفة منعشة فيها نافذة بمشربية، وستار، وباب بمصراعين، ومقعد، وجرّة ماء. بحسب الحدث تتغيّر النافذة أو الستار أو الباب، وكلمة تقول ذلك. الحدث، ثم العلامة · ${listPorte('ar')}. مثال مركّب.`, foot: 'الرقم الذي يُتصل به يُتفق عليه قبل الجلسة الأولى.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
