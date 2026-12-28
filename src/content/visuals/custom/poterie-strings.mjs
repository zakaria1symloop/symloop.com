// Data, arithmetic and words of the figures of poterie.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The radio, its hour, the journey, the person who listens and the six searches are constructed
// examples; the weight of the sound is real arithmetic. The figures, the sentences under them, the captions and the check script all
// use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const N = '\u00a0';
// Arabic: a counted noun after a number (one, two, 3 to 10, 11 to 99, then hundreds)
export const arN = (n, sg, one, two, few, many) => (n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':'); const comma = (l) => (l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », and between a number and its hour, everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) h(?![\wé’])/g, `$1${N}h`).replace(/h (\d\d)(?!\d)/g, `h${N}$1`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
// a decimal number, one place at most, with the sign of each language
export const dec = (l, v) => { const [a, b] = String(Math.round(v * 10 + 1e-9) / 10).split('.'); const t = a.replace(/\B(?=(\d{3})+$)/g, l === 'en' ? ',' : l === 'fr' ? N : ''); return b ? `${t}${l === 'fr' ? ',' : '.'}${b}` : t; };

// ── 1. the hour that passes ───────────────────────────────────────────────
export const HR = { min: 0, max: 55, step: 5, def: 20 };
// one hour from 8:00, cut into six pieces, in minutes
export const PIECES = ['infos', 'entretien', 'chanson', 'question', 'reportage', 'fin']; export const LENS = [6, 14, 5, 15, 12, 8];
export const STARTS = LENS.map((_, i) => LENS.slice(0, i).reduce((a, b) => a + b, 0)); export const HOUR = LENS.reduce((a, b) => a + b, 0);
export const heure = (n) => { const st = PIECES.map((_, i) => (STARTS[i] + LENS[i] <= n ? 'manque' : STARTS[i] < n ? 'milieu' : 'entier')); const pick = (v) => PIECES.filter((_, i) => st[i] === v); const mid = pick('milieu')[0] || null; return { st, missed: pick('manque'), mid, gone: mid ? n - STARTS[PIECES.indexOf(mid)] : 0, left: HOUR - n, jar: PIECES.filter((_, i) => STARTS[i] < n) }; };
export const clock = (l, m) => (l === 'fr' ? (m ? `8 h ${String(m).padStart(2, '0')}` : '8 h') : `8:${String(m).padStart(2, '0')}`);
export const PNAME = {
  fr: { infos: 'infos', entretien: 'entretien', chanson: 'chanson', question: 'question des auditeurs', reportage: 'reportage', fin: 'météo et fin' },
  en: { infos: 'news', entretien: 'interview', chanson: 'song', question: 'listeners’ question', reportage: 'report', fin: 'weather and close' },
  ar: { infos: 'الأخبار', entretien: 'المقابلة', chanson: 'الأغنية', question: 'سؤال المستمعين', reportage: 'الروبورتاج', fin: 'الطقس والختام' },
};
const heSay = (l) => (n) => { const q = heure(n); const J = (L) => (L.length ? ` (${L.map((p) => PNAME[l][p]).join(comma(l))})` : ''); const a = q.missed.length; const j = q.jar.length;
  if (l === 'fr') return `Arrivée à ${clock(l, n)}. ${a} ${s2(l, a, 'partie manquée', 'parties manquées')} en entier${J(q.missed)}. ${q.mid ? `Prise en route : ${PNAME.fr[q.mid]}, après ${q.gone} ${s2(l, q.gone, 'minute', 'minutes')}. ` : ''}En direct, il reste ${q.left} minutes sur ${HOUR}. Dans la jarre : ${j} ${s2(l, j, 'partie', 'parties')} à reprendre du début${J(q.jar)}. ${EX.fr}`;
  if (l === 'en') return `Arrival at ${clock(l, n)}. ${a} ${s2(l, a, 'piece', 'pieces')} missed entirely${J(q.missed)}. ${q.mid ? `Joined halfway: ${PNAME.en[q.mid]}, after ${q.gone} ${s2(l, q.gone, 'minute', 'minutes')}. ` : ''}Live, ${q.left} minutes are left out of ${HOUR}. In the jar: ${j} ${s2(l, j, 'piece', 'pieces')} to start again from the beginning${J(q.jar)}. ${EX.en}`;
  return `الوصول على الساعة ${clock(l, n)}. فقرات فاتت كلها: ${a}${J(q.missed)}. ${q.mid ? `فقرة سُمعت من وسطها: ${PNAME.ar[q.mid]}، بعد ${arN(q.gone, 'دقيقة', 'دقيقة واحدة', 'دقيقتين', 'دقائق', 'دقيقة')} من بدايتها. ` : ''}ما بقي من البث المباشر: ${arN(q.left, 'دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة')} من ${HOUR}. في الجرّة، من البداية: ${j}${J(q.jar)}. ${EX.ar}`; };

// ── 2. the weight of the sound (real arithmetic) ──────────────────────────
export const RATES = [24, 48, 64, 96, 128, 192]; export const RATE_DEF = '64'; export const CROWD = 500; export const PER = 40; export const DAYS = 22; export const PACK = 1000;
// one megabyte is one million bytes; kbit/s × 3600 s ÷ 8 ÷ 1000
export const poids = (k) => { const h = (Number(k) * 3600) / 8 / 1000; return { h, hours: PACK / h, min: PER * DAYS, month: (h * PER * DAYS) / 60, flow: (Number(k) * CROWD) / 1000 }; };
const poSay = (l) => (k) => { const q = poids(k); const D = (v) => dec(l, v);
  if (l === 'fr') return `À ${k} kbit/s, une heure de son pèse ${D(q.h)} Mo ; ${D(PACK)} Mo contiennent ${D(q.hours)} heures. L’écoute de l’exemple, ${PER} minutes sur chacun de ${DAYS} jours, pèse ${D(q.month)} Mo. Pour ${CROWD} personnes en même temps, il part ${D(q.flow)} Mbit/s, son seul, sans ce que le réseau ajoute. Calcul réel, écoute construite.`;
  if (l === 'en') return `At ${k} kbit/s, one hour of sound weighs ${D(q.h)} MB; ${D(PACK)} MB hold ${D(q.hours)} hours. The listening of the example, ${PER} minutes on each of ${DAYS} days, weighs ${D(q.month)} MB. For ${CROWD} people at the same time, ${D(q.flow)} Mbit/s go out, sound alone, without what the network adds. Real arithmetic, constructed listening.`;
  return `عند ${k} كيلوبت في الثانية، تزن ساعة الصوت ${D(q.h)} ميغابايت. وفي ${D(PACK)} ميغابايت: ${D(q.hours)} ساعة. واستماع المثال، ${PER} دقيقة في كل يوم من ${DAYS} يوماً، يزن ${D(q.month)} ميغابايت. وعند ${CROWD} شخص في الوقت نفسه يخرج ${D(q.flow)} ميغابت في الثانية، للصوت وحده، من دون ما تضيفه الشبكة. حساب حقيقي، واستماع مركّب للمثال.`; };

// ── 3. the reserve ────────────────────────────────────────────────────────
export const RE = { min: 0, max: 60, step: 5, def: 15 };
// the holes of one journey, in seconds, in the order of the road
export const HOLES = [4, 41, 15, 35, 7, 55, 12, 22];
export const reserve = (r) => { const cut = HOLES.map((h) => Math.max(0, h - r)); return { cut, heard: cut.filter((c) => c > 0).length, silence: cut.reduce((a, b) => a + b, 0), delay: r }; };
export const secAr = (n) => arN(n, 'ثانية', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية');
const reSay = (l) => (r) => { const q = reserve(r);
  if (l === 'fr') return `${r ? `${r} secondes gardées d’avance` : 'Aucune réserve'} : ${q.heard} ${s2(l, q.heard, 'trou entendu', 'trous entendus')} sur ${HOLES.length}, ${q.silence} ${s2(l, q.silence, 'seconde', 'secondes')} de silence en tout, et au moins ${q.delay} ${s2(l, q.delay, 'seconde', 'secondes')} de retard sur le direct. ${EX.fr}`;
  if (l === 'en') return `${r ? `${r} seconds kept in advance` : 'No reserve'}: ${q.heard} ${s2(l, q.heard, 'hole', 'holes')} heard out of ${HOLES.length}, ${q.silence} ${s2(l, q.silence, 'second', 'seconds')} of silence in all, and at least ${q.delay} ${s2(l, q.delay, 'second', 'seconds')} behind the live programme. ${EX.en}`;
  return `${r ? `الاحتياطي المحفوظ مسبقاً: ${secAr(r)}` : 'بلا احتياطي'}. انقطاعات مسموعة: ${q.heard} من ${HOLES.length}. مجموع الصمت: ${secAr(q.silence)}. أقل تأخر عن البث المباشر: ${secAr(q.delay)}. ${EX.ar}`; };

// ── 4. what makes an episode findable ─────────────────────────────────────
export const LB = ['titre', 'date', 'resume', 'noms', 'chap', 'texte']; export const LB_DEF = { titre: true, date: true, resume: false, noms: false, chap: false, texte: false };
export const WHO = ['inv', 'que', 'sou', 'bru', 'out', 'sem'];
// what each search needs, all of it: a fixed table of the example
export const NEED = { inv: ['noms'], que: ['titre', 'chap'], sou: ['texte'], bru: ['titre', 'resume'], out: ['titre', 'date', 'resume'], sem: ['date'] };
export const etiquettes = (s) => { const on = LB.filter((k) => !!s[k]); const ok = WHO.filter((w) => NEED[w].every((k) => s[k])); return { on, ok, no: WHO.filter((w) => !ok.includes(w)) }; };
export const LN = {
  fr: { titre: 'Titre clair', date: 'Date', resume: 'Résumé écrit', noms: 'Noms des voix', chap: 'Chapitres', texte: 'Texte complet' },
  en: { titre: 'Clear title', date: 'Date', resume: 'Written summary', noms: 'Names of the voices', chap: 'Chapters', texte: 'Full text' },
  ar: { titre: 'عنوان واضح', date: 'التاريخ', resume: 'ملخص مكتوب', noms: 'أسماء المتحدثين', chap: 'فصول', texte: 'النص الكامل' },
};
export const WN = {
  fr: { inv: 'le nom de l’invité', que: 'une question précise', sou: 'une personne sourde ou malentendante', bru: 'quelqu’un qui lit dans le bruit', out: 'un outil qui lit le texte et non le son', sem: 'quelqu’un qui se souvient seulement de la semaine' },
  en: { inv: 'the name of the guest', que: 'one precise question', sou: 'a deaf or hard-of-hearing person', bru: 'somebody who reads in a noisy place', out: 'a tool that reads text and not sound', sem: 'somebody who only remembers the week' },
  ar: { inv: 'اسم الضيف', que: 'سؤال محدد', sou: 'شخص أصم أو ضعيف السمع', bru: 'شخص يقرأ وسط الضجيج', out: 'أداة تقرأ النص لا الصوت', sem: 'شخص يتذكر الأسبوع فقط' },
};
const etSay = (l) => (s) => { const q = etiquettes(s); const J = (L) => (L.length ? ` (${L.join(comma(l))})` : ''); const low = (w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1)); const k = q.on.length; const a = q.ok.length; const b = q.no.length;
  if (l === 'fr') return `${k} ${s2(l, k, 'étiquette cochée', 'étiquettes cochées')} sur ${LB.length}${J(q.on.map((x) => low(LN.fr[x])))}. ${a} ${s2(l, a, 'recherche aboutit', 'recherches aboutissent')} sur ${WHO.length}${J(q.ok.map((x) => WN.fr[x]))}. ${b ? `Sans résultat : ${b}${J(q.no.map((x) => WN.fr[x]))}.` : 'Aucune ne reste sans résultat.'} ${EX.fr}`;
  if (l === 'en') return `${k} ${s2(l, k, 'label', 'labels')} ticked out of ${LB.length}${J(q.on.map((x) => low(LN.en[x])))}. ${a} ${s2(l, a, 'search succeeds', 'searches succeed')} out of ${WHO.length}${J(q.ok.map((x) => WN.en[x]))}. ${b ? `Without a result: ${b}${J(q.no.map((x) => WN.en[x]))}.` : 'None is left without a result.'} ${EX.en}`;
  return `البطاقات المختارة: ${k} من ${LB.length}${J(q.on.map((x) => LN.ar[x]))}. عمليات بحث ناجحة: ${a} من ${WHO.length}${J(q.ok.map((x) => WN.ar[x]))}. ${b ? `بلا نتيجة: ${b}${J(q.no.map((x) => WN.ar[x]))}.` : 'لا يبقى أي بحث بلا نتيجة.'} ${EX.ar}`; };

// ── 5. what breaks on the air ─────────────────────────────────────────────
export const EV = ['net', 'pc', 'tel', 'abs', 'ret', 'sil']; export const EV_DEF = 'net';
export const EN = {
  fr: { net: 'La connexion du studio tombe', pc: 'L’ordinateur des chansons se fige', tel: 'Le téléphone de l’invité coupe', abs: 'Personne ne vient au micro', ret: 'Un enregistrement est à retirer', sil: 'L’émission part, mais muette' },
  en: { net: 'The studio connection drops', pc: 'The song computer freezes', tel: 'The guest’s phone cuts out', abs: 'Nobody comes to present', ret: 'A recording must be withdrawn', sil: 'On the air, but silent' },
  ar: { net: 'انقطاع اتصال الاستوديو', pc: 'تجمّد حاسوب الأغاني', tel: 'انقطاع هاتف الضيف', abs: 'غياب المذيع', ret: 'تسجيل يجب سحبه', sil: 'بث يعمل بلا صوت' },
};
export const SIGN = {
  fr: { net: 'filet coupé', pc: 'filet figé', tel: 'un col à sec', abs: 'jarre vide', ret: 'bande retirée', sil: 'filet muet' },
  en: { net: 'stream cut', pc: 'stream frozen', tel: 'one neck dry', abs: 'empty jar', ret: 'band removed', sil: 'blank stream' },
  ar: { net: 'ساقية مقطوعة', pc: 'ساقية متجمّدة', tel: 'عنق جاف', abs: 'جرّة فارغة', ret: 'شريط مسحوب', sil: 'ساقية صامتة' },
};
// four answers: what is heard, what the system does alone, what a person decides, what the log keeps
export const HEADS = { fr: ['On entend', 'Le système, seul', 'Une personne', 'Le journal'], en: ['People hear', 'The system, alone', 'A person', 'The log'], ar: ['ما يُسمع', 'النظام وحده', 'قرار شخص', 'السجل'] };
export const DO = {
  fr: {
    net: [['une émission', 'de secours, puis', 'le direct revient'], ['bascule, continue', 'd’enregistrer au', 'studio, alerte'], ['appelle le studio,', 'essaie la seconde', 'connexion'], ['heure de la', 'coupure, durée,', 'heure du retour']],
    pc: [['une suite de', 'chansons gardée', 'sur le serveur'], ['voit que rien', 'n’avance, lance', 'cette suite'], ['parle au micro,', 'puis relance', 'l’ordinateur'], ['chanson arrêtée,', 'heure, reprise', 'à la main']],
    tel: [['le studio, qui dit', 'que la ligne', 'est coupée'], ['garde le studio', 'à l’antenne,', 'recompose'], ['attend, ou passe', 'à la suite', 'du programme'], ['minute du trou,', 'à enlever de', 'l’épisode']],
    abs: [['une rediffusion,', 'annoncée comme', 'rediffusion'], ['studio fermé à', 'l’heure dite :', 'il la lance'], ['appelle, remplace', 'ou déplace', 'l’émission'], ['prévu, diffusé,', 'et qui a', 'décidé']],
    ret: [['plus rien, et une', 'phrase dit que', 'c’est retiré'], ['l’enlève du site,', 'de l’application', 'et du flux'], ['lit la demande,', 'tranche, répond', 'par écrit'], ['qui a demandé,', 'qui a décidé,', 'à quelle date']],
    sil: [['un court silence,', 'puis le son', 'de secours'], ['compte le silence,', 'bascule après', 'la limite fixée'], ['cherche le bouton', 'ou le câble,', 'puis rend l’antenne'], ['début, durée,', 'cause trouvée', '']],
  },
  en: {
    net: [['a back-up show,', 'then the live', 'programme again'], ['switches over,', 'keeps recording in', 'the studio, alerts'], ['calls the studio,', 'tries the second', 'connection'], ['time of the cut,', 'length, time', 'of the return']],
    pc: [['a list of songs', 'kept on', 'the server'], ['sees that nothing', 'moves, starts', 'that list'], ['talks on the air,', 'then restarts', 'the computer'], ['song that stopped,', 'time, restarted', 'by hand']],
    tel: [['the studio, saying', 'that the line', 'was cut'], ['keeps the studio', 'on the air,', 'dials again'], ['waits, or moves on', 'to the rest of', 'the programme'], ['minute of the gap,', 'to take out of', 'the episode']],
    abs: [['a repeat,', 'announced as', 'a repeat'], ['studio closed at', 'the set time:', 'it starts one'], ['calls, replaces', 'or moves', 'the show'], ['planned, broadcast,', 'and who', 'decided']],
    ret: [['nothing, and a', 'sentence says it', 'was withdrawn'], ['takes it off the', 'site, the app', 'and the feed'], ['reads the request,', 'decides, answers', 'in writing'], ['who asked,', 'who decided,', 'on what date']],
    sil: [['a short silence,', 'then the back-up', 'sound'], ['counts the silence,', 'switches after', 'the set limit'], ['looks for the', 'button or cable,', 'then goes back live'], ['start, length,', 'cause found', '']],
  },
  ar: {
    net: [['برنامج احتياطي،', 'ثم يعود', 'البث المباشر'], ['ينتقل، ويواصل', 'التسجيل في', 'الاستوديو، وينبّه'], ['يتصل بالاستوديو', 'ويجرّب الاتصال', 'الثاني'], ['ساعة الانقطاع،', 'ومدته،', 'وساعة العودة']],
    pc: [['قائمة أغانٍ', 'محفوظة على', 'الخادم'], ['يرى أن لا شيء', 'يتقدّم، فيشغّل', 'هذه القائمة'], ['يتكلم على الهواء', 'ثم يعيد تشغيل', 'الحاسوب'], ['الأغنية المتوقفة،', 'والساعة،', 'والتشغيل اليدوي']],
    tel: [['الاستوديو يقول', 'إن الخط', 'انقطع'], ['يُبقي الاستوديو', 'على الهواء،', 'ويعيد الاتصال'], ['ينتظر، أو ينتقل', 'إلى بقية', 'البرنامج'], ['دقيقة الانقطاع،', 'لحذفها من', 'الحلقة']],
    abs: [['إعادة برنامج،', 'مع إعلان', 'أنها إعادة'], ['الاستوديو مغلق', 'في الموعد:', 'يشغّل الإعادة'], ['يتصل، أو يعوّض', 'المذيع، أو يؤجّل', 'البرنامج'], ['ما كان مقرراً،', 'وما بُثّ،', 'ومن قرّر']],
    ret: [['لا شيء، وجملة', 'تقول إن التسجيل', 'سُحب'], ['يحذفه من الموقع', 'والتطبيق', 'وخلاصة RSS'], ['يقرأ الطلب،', 'ويقرّر، ويجيب', 'كتابياً'], ['من طلب،', 'ومن قرّر،', 'وفي أي تاريخ']],
    sil: [['صمت قصير،', 'ثم الصوت', 'الاحتياطي'], ['يعدّ ثواني الصمت،', 'وينتقل بعد', 'الحدّ المقرّر'], ['يبحث عن الزر', 'أو السلك،', 'ثم يعيد البث'], ['البداية، والمدة،', 'والسبب', '']],
  },
};
const evSay = (l) => (k) => { const J = (i) => DO[l][k][i].filter(Boolean).join(' ');
  if (l === 'fr') return `${EN.fr[k]}. On entend : ${J(0)}. Le système, seul : ${J(1)}. Une personne : ${J(2)}. Le journal : ${J(3)}. ${EX.fr}`;
  if (l === 'en') return `${EN.en[k]}. People hear: ${J(0)}. The system, alone: ${J(1)}. A person: ${J(2)}. The log: ${J(3)}. ${EX.en}`;
  return `${EN.ar[k]}. ما يُسمع: ${J(0)}. النظام وحده: ${J(1)}. قرار شخص: ${J(2)}. السجل: ${J(3)}. ${EX.ar}`; };

// ── lists for the captions and the alternative texts ──────────────────────
const steps = (R) => span(R.min, R.max, R.step);
export const listHeure = (l) => steps(HR).map((n) => { const q = heure(n); return `${clock(l, n)}${col(l)} ${q.missed.length} / ${q.left} / ${q.jar.length}`; }).join(semi(l));
export const listPoids = (l) => RATES.map((k) => { const q = poids(k); return `${k}${col(l)} ${dec(l, q.h)} / ${dec(l, q.hours)} / ${dec(l, q.month)} / ${dec(l, q.flow)}`; }).join(semi(l));
export const listReserve = (l) => steps(RE).map((r) => { const q = reserve(r); return `${r}${col(l)} ${q.heard} / ${q.silence}`; }).join(semi(l));
const one = (k) => ({ [k]: true }); const upTo = (n) => Object.fromEntries(LB.slice(0, n).map((k) => [k, true]));
export const listEtiquettes = (l) => [0, 1, 2, 3, 4, 5, 6].map((n) => `${n}${col(l)} ${etiquettes(upTo(n)).ok.length}`).join(semi(l));
export const alone = (l) => LB.map((k) => `${l === 'ar' ? LN.ar[k] : LN[l][k].toLowerCase()} ${etiquettes(one(k)).ok.length}`).join(semi(l));
export const listAntenne = (l) => EV.map((k) => `${EN[l][k]}${col(l)} ${SIGN[l][k]}`).join(semi(l));

// ── reader controls ───────────────────────────────────────────────────────
const C0 = {
  fr: {
    heure: { label: 'L’application s’ouvre à', format: (n) => clock('fr', n), say: heSay('fr') },
    poids: { label: 'Débit du son', options: Object.fromEntries(RATES.map((k) => [k, `${k} kbit/s`])), say: poSay('fr') },
    reserve: { label: 'Secondes gardées d’avance', format: (n) => `${n} s`, say: reSay('fr') },
    etiquettes: { label: 'L’épisode porte', options: LN.fr, say: etSay('fr') },
    antenne: { label: 'Ce qui casse', options: EN.fr, say: evSay('fr') },
  },
  en: {
    heure: { label: 'The app is opened at', format: (n) => clock('en', n), say: heSay('en') },
    poids: { label: 'Rate of the sound', options: Object.fromEntries(RATES.map((k) => [k, `${k} kbit/s`])), say: poSay('en') },
    reserve: { label: 'Seconds kept in advance', format: (n) => `${n} s`, say: reSay('en') },
    etiquettes: { label: 'The episode carries', options: LN.en, say: etSay('en') },
    antenne: { label: 'What breaks', options: EN.en, say: evSay('en') },
  },
  ar: {
    heure: { label: 'يُفتح التطبيق على الساعة', format: (n) => clock('ar', n), say: heSay('ar') },
    poids: { label: 'معدل الصوت', options: Object.fromEntries(RATES.map((k) => [k, `${k} كيلوبت/ث`])), say: poSay('ar') },
    reserve: { label: 'ثوانٍ محفوظة مسبقاً', format: (n) => `${n} ث`, say: reSay('ar') },
    etiquettes: { label: 'الحلقة تحمل', options: LN.ar, say: etSay('ar') },
    antenne: { label: 'ما الذي يتعطّل', options: EN.ar, say: evSay('ar') },
  },
};
export const CONTROLS = { ...C0, fr: typo(C0.fr) };

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Web radio, podcast, direct · 2027', title: ['Application', 'radio'], titleSize: 118, subtitle: ['Le direct passe.', 'La jarre le garde.'] },
    heure: { l: 'fr', title: 'Une heure qui passe, une jarre qui garde', header: 'Le filet se lit de haut en bas, à partir de 8 h', alt: `Un filet peint vu du dessus, en trois lacets de 20 minutes : infos ${LENS[0]} minutes, entretien ${LENS[1]}, chanson ${LENS[2]}, question des auditeurs ${LENS[3]}, reportage ${LENS[4]}, météo et fin ${LENS[5]}. Un bol marque l’heure d’arrivée. En dessous, une jarre garde ce qui a commencé. Heure d’arrivée, puis parties manquées en entier / minutes en direct / parties dans la jarre · ${listHeure('fr')}. Exemple construit.`, come: 'heure d’arrivée', st: { manque: ['manquées', 'manqué', 'manquée', 'manquée', 'manqué', 'manquées'], milieu: ['en route'], entier: ['en entier'] }, name: { infos: 'infos', entretien: 'entretien', chanson: 'chanson', question: 'question des auditeurs', reportage: 'reportage', fin: 'météo et fin' }, min: 'min', jar: ['infos', 'entretien', 'chanson', 'question', 'reportage', 'météo, fin'], in: ['gardées', 'gardé', 'gardée', 'gardée', 'gardé', 'gardées'], out: ['à venir'], box: ['manquées en entier', 'minutes en direct', 'dans la jarre'], foot: 'La jarre suppose que les droits de la chanson sont réglés.' },
    poids: { l: 'fr', title: 'Le poids d’une heure de son', header: 'Mo pour une heure, selon le débit choisi', alt: `Six jarres côte à côte, remplies à la hauteur du poids d’une heure de son. Débit en kbit/s, puis Mo par heure / heures dans 1 000 Mo / Mo pour l’écoute de l’exemple / Mbit/s pour ${CROWD} personnes · ${listPoids('fr')}. Calcul réel, écoute construite.`, unit: 'kbit/s', mb: 'Mo', box: ['Une heure, en Mo', 'Heures dans 1 000 Mo', `${PER} min × ${DAYS} jours, en Mo`, `${CROWD} personnes, en Mbit/s`], foot: 'Son seul, sans ce que le réseau ajoute.' },
    reserve: { l: 'fr', title: 'Huit trous sur un trajet', header: 'L’eau franchit un trou si la réserve suffit', alt: `Deux étagères en coupe, percées de 8 trous de réseau : ${HOLES.join(', ')} secondes. Une cruche tient la réserve. Un filet peint franchit les trous plus courts que la réserve ou égaux, et tombe dans les autres. Secondes de réserve, puis trous entendus / secondes de silence · ${listReserve('fr')}. Exemple construit.`, unit: (r) => [r ? 'secondes' : 'seconde', 'en réserve'], sec: (n) => `${n} s`, ok: ['franchi', ''], cut: (n) => [`${n} s`, 'de silence'], box: ['Trous entendus', 'Secondes de silence', 'Secondes de retard'], foot: 'La réserve se remplit de nouveau entre deux trous.' },
    etiquettes: { l: 'fr', title: 'Six étiquettes au col d’une jarre', header: 'Un bol se remplit si toutes ses étiquettes sont là', alt: `Une jarre dont le col porte six étiquettes, et six bols, un par recherche. Un bol se remplit quand la jarre porte toutes les étiquettes dont la recherche a besoin. Étiquettes ajoutées dans l’ordre, puis recherches qui aboutissent · ${listEtiquettes('fr')}. Exemple construit.`, lab: { titre: 'titre clair', date: 'date', resume: 'résumé écrit', noms: 'noms des voix', chap: 'chapitres', texte: 'texte complet' }, who: { inv: ['le nom', 'de l’invité'], que: ['une question', 'précise'], sou: ['personne sourde', 'ou malentendante'], bru: ['lire dans', 'le bruit'], out: ['outil qui lit', 'le texte seul'], sem: ['se souvenir', 'de la semaine'] }, yes: 'trouve', no: 'rien', count: 'sur 6', foot: 'Les chiffres disent quelles étiquettes il faut à chaque bol.' },
    antenne: { l: 'fr', title: 'Quand l’antenne casse', header: 'Un incident, quatre réponses écrites d’avance', alt: `Une grande jarre au centre, un filet peint qui la remplit, et quatre réponses autour : ce que l’on entend, ce que fait le système seul, ce que décide une personne, ce que garde le journal. Selon l’incident, le filet ou la jarre change, et un mot le dit. Incident, puis signe · ${listAntenne('fr')}. Exemple construit.`, foot: 'Une seule table, relue par toute l’équipe.' },
  },
  en: {
    cover: { eyebrow: 'Online radio, podcast, live · 2027', title: ['Radio', 'app'], titleSize: 150, subtitle: ['The live programme passes.', 'The jar keeps it.'] },
    heure: { l: 'en', title: 'An hour that passes, a jar that keeps', header: 'The stream reads from top to bottom, from 8:00', alt: `A painted stream seen from above, in three bends of 20 minutes: news ${LENS[0]} minutes, interview ${LENS[1]}, song ${LENS[2]}, listeners’ question ${LENS[3]}, report ${LENS[4]}, weather and close ${LENS[5]}. A bowl marks the time of arrival. Below, a jar keeps what has begun. Time of arrival, then pieces missed entirely / minutes live / pieces in the jar · ${listHeure('en')}. Constructed example.`, come: 'time of arrival', st: { manque: ['missed'], milieu: ['halfway'], entier: ['in full'] }, name: PNAME.en, min: 'min', jar: ['news', 'interview', 'song', 'question', 'report', 'weather'], in: ['kept'], out: ['to come'], box: ['missed entirely', 'minutes live', 'in the jar'], foot: 'The jar assumes that the rights of the song are settled.' },
    poids: { l: 'en', title: 'The weight of an hour of sound', header: 'MB for one hour, at the chosen rate', alt: `Six jars side by side, filled to the height of the weight of an hour of sound. Rate in kbit/s, then MB per hour / hours in 1,000 MB / MB for the listening of the example / Mbit/s for ${CROWD} people · ${listPoids('en')}. Real arithmetic, constructed listening.`, unit: 'kbit/s', mb: 'MB', box: ['One hour, in MB', 'Hours in 1,000 MB', `${PER} min × ${DAYS} days, in MB`, `${CROWD} people, in Mbit/s`], foot: 'Sound alone, without what the network adds.' },
    reserve: { l: 'en', title: 'Eight holes on one journey', header: 'Water crosses a hole if the reserve is long enough', alt: `Two shelves in section, pierced by 8 network holes: ${HOLES.join(', ')} seconds. A pitcher holds the reserve. A painted stream crosses the holes shorter than the reserve or equal to it, and falls into the others. Seconds in reserve, then holes heard / seconds of silence · ${listReserve('en')}. Constructed example.`, unit: () => ['seconds', 'in reserve'], sec: (n) => `${n} s`, ok: ['crossed', ''], cut: (n) => [`${n} s`, 'of silence'], box: ['Holes heard', 'Seconds of silence', 'Seconds behind'], foot: 'The reserve fills up again between two holes.' },
    etiquettes: { l: 'en', title: 'Six labels on the neck of a jar', header: 'A bowl fills when all its labels are there', alt: `A jar with six labels on its neck, and six bowls, one per search. A bowl fills when the jar carries all the labels that the search needs. Labels added in order, then searches that succeed · ${listEtiquettes('en')}. Constructed example.`, lab: { titre: 'clear title', date: 'date', resume: 'summary', noms: 'names', chap: 'chapters', texte: 'full text' }, who: { inv: ['the name', 'of the guest'], que: ['one precise', 'question'], sou: ['deaf or hard-', 'of-hearing person'], bru: ['reading in a', 'noisy place'], out: ['a tool that', 'reads only text'], sem: ['only the week', 'is remembered'] }, yes: 'finds it', no: 'nothing', count: 'out of 6', foot: 'The numbers say which labels each bowl needs.' },
    antenne: { l: 'en', title: 'When something breaks on the air', header: 'One incident, four answers written in advance', alt: `A large jar in the centre, a painted stream that fills it, and four answers around it: what people hear, what the system does alone, what a person decides, what the log keeps. Depending on the incident, the stream or the jar changes, and a word says so. Incident, then sign · ${listAntenne('en')}. Constructed example.`, foot: 'One single table, read again by the whole team.' },
  },
  ar: {
    cover: { eyebrow: 'إذاعة على الإنترنت وبودكاست · 2027', title: ['تطبيق', 'راديو'], titleSize: 140, subtitle: ['البث المباشر يمرّ،', 'والجرّة تحفظه.'] },
    heure: { l: 'ar', title: 'ساعة تمرّ وجرّة تحفظ', header: 'تُقرأ الساقية من الأعلى إلى الأسفل، بدءاً من 8:00', alt: `ساقية مرسومة تُرى من فوق، في ثلاثة منعطفات من 20 دقيقة. الفقرات بالدقائق: الأخبار ${LENS[0]}، المقابلة ${LENS[1]}، الأغنية ${LENS[2]}، سؤال المستمعين ${LENS[3]}، الروبورتاج ${LENS[4]}، الطقس والختام ${LENS[5]}. وعاء صغير يدل على ساعة الوصول. وفي الأسفل جرّة تحفظ ما بدأ. ساعة الوصول، ثم الفقرات الفائتة كلها / دقائق البث المباشر / الفقرات في الجرّة · ${listHeure('ar')}. مثال مركّب.`, come: 'ساعة الوصول', st: { manque: ['فاتت', 'فاتت', 'فاتت', 'فات', 'فات', 'فات'], milieu: ['من الوسط'], entier: ['من البداية'] }, name: { ...PNAME.ar }, min: 'د', jar: ['الأخبار', 'المقابلة', 'الأغنية', 'السؤال', 'الروبورتاج', 'الطقس'], in: ['محفوظة', 'محفوظة', 'محفوظة', 'محفوظ', 'محفوظ', 'محفوظ'], out: ['لم تبدأ', 'لم تبدأ', 'لم تبدأ', 'لم يبدأ', 'لم يبدأ', 'لم يبدأ'], box: ['فاتت كلها', 'دقائق مباشرة', 'في الجرّة'], foot: 'تفترض الجرّة أن حقوق الأغنية قد سُوّيت.' },
    poids: { l: 'ar', title: 'وزن ساعة من الصوت', header: 'ميغابايت لكل ساعة، بحسب المعدل المختار', alt: `ست جرار متجاورة، امتلأت بقدر وزن ساعة من الصوت. المعدل بالكيلوبت في الثانية، ثم ميغابايت في الساعة / ساعات في 1000 ميغابايت / ميغابايت لاستماع المثال / ميغابت في الثانية عند ${CROWD} شخص · ${listPoids('ar')}. حساب حقيقي، واستماع مركّب للمثال.`, unit: 'كيلوبت/ث', mb: 'م.ب', box: ['ساعة واحدة، بالميغابايت', 'ساعات في 1000 ميغابايت', `${PER} دقيقة × ${DAYS} يوماً، ميغابايت`, `${CROWD} شخص، ميغابت/ث`], foot: 'الصوت وحده، من دون ما تضيفه الشبكة.' },
    reserve: { l: 'ar', title: 'ثمانية انقطاعات في رحلة واحدة', header: 'يعبر الماء الفجوة إذا كفى الاحتياطي', alt: `رفّان في مقطع، فيهما 8 فجوات في الشبكة، بالثواني: ${HOLES.join('، ')}. إبريق يحمل الاحتياطي. وساقية مرسومة تعبر الفجوات التي لا تتجاوز الاحتياطي، وتسقط في غيرها. ثواني الاحتياطي، ثم الانقطاعات المسموعة / ثواني الصمت · ${listReserve('ar')}. مثال مركّب.`, unit: (r) => [r === 5 || r === 10 ? 'ثوانٍ' : 'ثانية', 'من الاحتياطي'], sec: (n) => `${n} ث`, ok: ['عبور', ''], cut: (n) => [`${n} ث`, 'صمت'], box: ['انقطاعات مسموعة', 'ثواني الصمت', 'ثواني التأخر'], foot: 'يمتلئ الاحتياطي من جديد بين انقطاعين.' },
    etiquettes: { l: 'ar', title: 'ست بطاقات على عنق الجرّة', header: 'يمتلئ الوعاء إذا حضرت كل بطاقاته', alt: `جرّة على عنقها ست بطاقات، وستة أوعية، وعاء لكل بحث. يمتلئ الوعاء إذا حملت الجرّة كل البطاقات التي يحتاج إليها البحث. البطاقات المضافة بالترتيب، ثم عمليات البحث الناجحة · ${listEtiquettes('ar')}. مثال مركّب.`, lab: { titre: 'عنوان واضح', date: 'التاريخ', resume: 'ملخص مكتوب', noms: 'أسماء المتحدثين', chap: 'فصول', texte: 'النص الكامل' }, who: { inv: ['اسم', 'الضيف'], que: ['سؤال', 'محدد'], sou: ['شخص أصم', 'أو ضعيف السمع'], bru: ['قراءة وسط', 'الضجيج'], out: ['أداة تقرأ', 'النص وحده'], sem: ['يتذكر', 'الأسبوع فقط'] }, yes: 'وجد', no: 'لا شيء', count: 'من 6', foot: 'الأرقام تدل على البطاقات اللازمة لكل وعاء.' },
    antenne: { l: 'ar', title: 'حين يتعطّل البث', header: 'حادث واحد، وأربعة أجوبة مكتوبة مسبقاً', alt: `جرّة كبيرة في الوسط، وساقية مرسومة تملؤها، وأربعة أجوبة حولها: ما يُسمع، وما يفعله النظام وحده، وما يقرّره شخص، وما يحفظه السجل. بحسب الحادث تتغيّر الساقية أو الجرّة، وكلمة تقول ذلك. الحادث، ثم العلامة · ${listAntenne('ar')}. مثال مركّب.`, foot: 'جدول واحد، يراجعه الفريق كله.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
