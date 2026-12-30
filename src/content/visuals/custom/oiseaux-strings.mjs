// Data, arithmetic and words of the figures of oiseaux.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. The room, the three players, the shop, the staff quiz and the contest are constructed examples; everything else
// is arithmetic on them. The figures, the sentences under them, the captions and the check script all use the functions below: a
// number can only be wrong in one place.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; const f = nf('ar', n); return n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${f} ${few}` : r >= 11 ? `${f} ${many}` : `${f} ${sg}`; };
// numbers: 160 000 and 31,25 in French, 160,000 and 31.25 in English and Arabic
export const nf = (l, v) => { const [a, b] = String(v).split('.'); const g = a.replace(/\B(?=(\d{3})+(?!\d))/g, l === 'fr' ? '\u00a0' : ','); return b ? `${g}${l === 'fr' ? ',' : '.'}${b}` : g; };
export const pc = (l, v) => `${nf(l, v)}${l === 'fr' ? '\u00a0' : ''}%`;
const N = '\u00a0';
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; '); const col = (l) => (l === 'fr' ? ' :' : ':'); const sep = (l) => (l === 'ar' ? '، ' : ', ');

// ── 1. messages for one question of ten seconds ───────────────────────────
// a: every answer goes to every phone; b: every phone gets the counter twice a second for ten seconds; c: one result for each phone
export const PL = [25, 50, 100, 200, 400, 800]; export const EN = { min: 0, max: PL.length - 1, step: 1, def: 4 }; export const SEC = 10; export const PER_S = 2; export const TICKS = SEC * PER_S;
export const envol = (i) => { const n = PL[i]; return { n, a: n * n, b: TICKS * n, c: n }; };
export const BIRD = 1000; export const birds = (v) => (v < BIRD ? 0 : Math.round(v / BIRD)); // 0: a feather, fewer than 1,000 messages
const phonesAr = (n) => arN(n, 'هاتف', 'هاتف واحد', 'هاتفان', 'هواتف', 'هاتفاً');
const enSay = (l) => (i) => { const q = envol(i); const f = (v) => nf(l, v);
  if (l === 'fr') return `${f(q.n)} téléphones, une question de ${SEC} secondes. Façon 1, chaque réponse part vers chaque téléphone : ${f(q.n)} × ${f(q.n)} = ${f(q.a)} messages. Façon 2, le compteur est rafraîchi ${PER_S} fois par seconde : ${TICKS} × ${f(q.n)} = ${f(q.b)}. Façon 3, le grand écran compte et chaque téléphone reçoit un seul résultat : ${f(q.c)}. ${i === 0 ? 'Ici, les façons 1 et 2 se ressemblent encore. ' : ''}${EX.fr}`;
  if (l === 'en') return `${f(q.n)} phones, one ${SEC}-second question. Way 1, every answer goes to every phone: ${f(q.n)} × ${f(q.n)} = ${f(q.a)} messages. Way 2, the counter is refreshed ${PER_S} times a second: ${TICKS} × ${f(q.n)} = ${f(q.b)}. Way 3, the big screen counts and each phone gets one single result: ${f(q.c)}. ${i === 0 ? 'Here, ways 1 and 2 still look alike. ' : ''}${EX.en}`;
  return `${phonesAr(q.n)} وسؤال واحد مدته ${SEC} ثوانٍ. الطريقة 1، كل جواب يذهب إلى كل هاتف: عدد الرسائل ${f(q.a)}. الطريقة 2، يتجدد العدّاد مرتين في الثانية على كل هاتف: عدد الرسائل ${f(q.b)}. الطريقة 3، الشاشة الكبيرة تعدّ وكل هاتف يتلقى نتيجة واحدة: عدد الرسائل ${f(q.c)}. ${i === 0 ? 'هنا ما زالت الطريقتان 1 و2 متشابهتين. ' : ''}${EX.ar}`; };

// ── 2. whose clock? ───────────────────────────────────────────────────────
// tenths of a second: thinking time on the phone, time lost on the network; 1,000 points minus 40 per second
export const THINK = [30, 40, 50]; export const NET = [26, 4, 2]; export const FULL = 1000; export const LOSS = 40;
export const HO_OPT = ['serveur', 'telephone', 'aucun']; export const HO_DEF = 'serveur';
export const horloge = (k) => { const R = span(0, 2).map((i) => { const t = THINK[i] + (k === 'serveur' ? NET[i] : 0); return { p: i + 1, t, sec: (t / 10).toFixed(1), pts: k === 'aucun' ? FULL : FULL - (LOSS * t) / 10 }; }); const O = [...R].sort((a, b) => b.pts - a.pts || a.p - b.p); return { R, O, tie: k === 'aucun' }; };
export const secs = (i, k) => ((k === 'net' ? NET[i] : THINK[i]) / 10).toFixed(1);
const PLA = { fr: 'Joueur', en: 'Player', ar: 'اللاعب' }; export const who = (l, p) => `${PLA[l]}${N}${p}`;
const hoSay = (l) => (k) => { const q = horloge(k); const f = (v) => nf(l, v); const row = q.O.map((r) => (l === 'ar' ? `${who(l, r.p)}: ${f(r.sec)} ثانية و${f(r.pts)} نقطة` : `${who(l, r.p)}${col(l)} ${f(r.sec)}${N}s, ${f(r.pts)} points`)).join(semi(l));
  if (l === 'fr') return k === 'aucun' ? `Aucun point pour la vitesse. ${who(l, 1)}, ${who(l, 2)} et ${who(l, 3)} ont juste : ${f(FULL)} points chacun, à égalité. Une question de départage décidera. ${EX.fr}` : `Horloge ${k === 'serveur' ? 'à l’arrivée au serveur' : 'du téléphone, de l’affichage au toucher'}. Dans l’ordre : ${row}. ${k === 'serveur' ? `Le ${who(l, 1).toLowerCase()} a réfléchi le moins longtemps (${f(secs(0))}${N}s) et finit dernier : son réseau a pris ${f(secs(0, 'net'))}${N}s.` : 'L’ordre est celui de la réflexion, le réseau ne compte plus.'} ${EX.fr}`;
  if (l === 'en') return k === 'aucun' ? `No points for speed. ${who(l, 1)}, ${who(l, 2)} and ${who(l, 3)} are right: ${f(FULL)} points each, a tie. A tie-break question will decide. ${EX.en}` : `Clock ${k === 'serveur' ? 'at the arrival on the server' : 'of the phone, from display to press'}. In order: ${row}. ${k === 'serveur' ? `${who(l, 1)} thought for the shortest time (${f(secs(0))}${N}s) and finishes last: their network took ${f(secs(0, 'net'))}${N}s.` : 'The order is that of the thinking, the network no longer counts.'} ${EX.en}`;
  return k === 'aucun' ? `لا نقاط على السرعة. ${who(l, 1)} و${who(l, 2)} و${who(l, 3)} أجابوا جواباً صحيحاً: ${f(FULL)} نقطة لكل واحد، أي تعادل. ويحسم الأمر سؤال فاصل. ${EX.ar}` : `الساعة ${k === 'serveur' ? 'هي ساعة الوصول إلى الخادم' : 'هي ساعة الهاتف، من ظهور السؤال إلى اللمس'}. الترتيب: ${row}. ${k === 'serveur' ? `${who(l, 1)} فكّر أقصر مدة (${f(secs(0))} ثانية) وجاء أخيراً: أخذت شبكته ${f(secs(0, 'net'))} ثانية.` : 'الترتيب هنا ترتيب التفكير، ولم تعد الشبكة تُحتسب.'} ${EX.ar}`; };

// ── 3. which questions stay ───────────────────────────────────────────────
export const START = 500; export const LEAVE = 6; export const KEEP = ['usage', 'taille', 'contrainte']; export const PO_OPT = ['etat', 'qui', 'source', 'age', 'metier']; export const PO_USE = ['etat', 'qui']; export const PO_DEF = { etat: true, qui: false, source: true, age: false, metier: false };
export const ROWS = [...KEEP, ...PO_OPT];
export const left = (k) => Math.round(START * ((100 - LEAVE) / 100) ** k);
export const PEOPLE = 20; export const flock = (k) => Math.round(left(k) / PEOPLE);
export const poteaux = (s) => { const on = PO_OPT.filter((k) => s[k]); const n = KEEP.length + on.length; const good = KEEP.length + on.filter((k) => PO_USE.includes(k)).length; return { on, n, good, idle: n - good, seen: left(n) }; };
export const QN = {
  fr: { usage: 'Pour quel usage ?', taille: 'Quelle taille de lieu ?', contrainte: 'Une contrainte ?', etat: 'Neuf ou à remplacer ?', qui: 'Qui l’utilise ?', source: 'D’où nous connaissez-vous ?', age: 'Votre âge ?', metier: 'Votre profession ?' },
  en: { usage: 'For what use?', taille: 'How big is the place?', contrainte: 'Any constraint?', etat: 'New, or to replace?', qui: 'Who uses it?', source: 'How did you hear about us?', age: 'Your age?', metier: 'Your profession?' },
  ar: { usage: 'لأي استعمال؟', taille: 'ما مساحة المكان؟', contrainte: 'هل هناك قيد؟', etat: 'جديد أم استبدال؟', qui: 'من يستعمله؟', source: 'كيف عرفتنا؟', age: 'كم عمرك؟', metier: 'ما مهنتك؟' },
};
const quote = (l, x) => (l === 'en' ? `“${x}”` : l === 'fr' ? `«${N}${x}${N}»` : `«${x}»`);
const poSay = (l) => (s) => { const q = poteaux(s); const f = (v) => nf(l, v); const more = q.on.map((k) => quote(l, QN[l][k])).join(sep(l));
  if (l === 'fr') return `${q.n} questions : ${q.good} changent le conseil, ${q.idle} ${s2(l, q.idle, 'ne change rien', 'ne changent rien')}. Cochées en plus des ${KEEP.length} de base : ${q.on.length}${more ? ` (${more})` : ''}. Sur ${START} personnes qui commencent, environ ${f(q.seen)} voient leur résultat, si ${pc(l, LEAVE)} de celles qui restent partent à chaque question. ${EX.fr}`;
  if (l === 'en') return `${q.n} questions: ${q.good} change the advice, ${q.idle} ${s2(l, q.idle, 'changes nothing', 'change nothing')}. Ticked on top of the ${KEEP.length} basic ones: ${q.on.length}${more ? ` (${more})` : ''}. Of ${START} people who start, about ${f(q.seen)} see their result, if ${pc(l, LEAVE)} of those still there leave at each question. ${EX.en}`;
  return `عدد الأسئلة ${q.n}: ما يغيّر النصيحة ${q.good}، وما لا يغيّر شيئاً ${q.idle}. المضاف إلى الأسئلة الثلاثة الأساسية: ${q.on.length}${more ? ` (${more})` : ''}. من بين ${START} شخص يبدأون، يرى النتيجة ${f(q.seen)} تقريباً، إذا غادر ${pc(l, LEAVE)} من الباقين عند كل سؤال. ${EX.ar}`; };

// ── 4. forty people, four wires ───────────────────────────────────────────
// key: the answer the key declares right
export const QU_OPT = ['su', 'hasard', 'croyance', 'double']; export const QU_DEF = 'croyance'; export const LT = ['A', 'B', 'C', 'D']; export const STAFF = 40;
export const QU = { su: { n: [2, 36, 1, 1], key: 1 }, hasard: { n: [11, 10, 10, 9], key: 2 }, croyance: { n: [27, 3, 8, 2], key: 2 }, double: { n: [19, 18, 2, 1], key: 0 } };
export const quatre = (k) => { const q = QU[k]; return { ...q, total: q.n.reduce((a, b) => a + b), right: q.n[q.key], pct: Math.round((q.n[q.key] / STAFF) * 1000) / 10 }; };
export const QW = {
  fr: { su: { nom: 'Su', lu: 'Le sujet est connu.', voir: 'rien d’urgent', lundi: 'ne pas répéter, passer au sujet suivant' }, hasard: { nom: 'Au hasard', lu: 'Les gens devinent.', voir: 'ce sujet a-t-il été enseigné ?', lundi: 'l’expliquer, puis reposer la question' }, croyance: { nom: 'Même erreur', lu: 'Une croyance partagée, ou un corrigé faux.', voir: 'le corrigé, en premier', lundi: 's’il est juste, montrer pourquoi A est faux' }, double: { nom: 'Deux camps', lu: 'Deux réponses se défendent.', voir: 'les mots de la question', lundi: 'la réécrire, ne la compter pour personne' } },
  en: { su: { nom: 'Known', lu: 'The subject is known.', voir: 'nothing urgent', lundi: 'do not repeat it, go on to the next subject' }, hasard: { nom: 'Guessing', lu: 'People are guessing.', voir: 'was this subject ever taught?', lundi: 'explain it, then ask the question again' }, croyance: { nom: 'Same mistake', lu: 'A shared belief, or a wrong answer key.', voir: 'the answer key, first', lundi: 'if it is right, show why A is wrong' }, double: { nom: 'Two camps', lu: 'Two answers can be defended.', voir: 'the words of the question', lundi: 'rewrite it, count it for nobody' } },
  ar: { su: { nom: 'معروف', lu: 'الموضوع معروف.', voir: 'لا شيء مستعجل', lundi: 'لا نعيد شرحه، وننتقل إلى الموضوع التالي' }, hasard: { nom: 'تخمين', lu: 'الناس يخمّنون.', voir: 'هل شُرح هذا الموضوع أصلاً؟', lundi: 'نشرحه، ثم نعيد طرح السؤال' }, croyance: { nom: 'الخطأ نفسه', lu: 'اعتقاد مشترك، أو مفتاح إجابة خاطئ.', voir: 'مفتاح الإجابة أولاً', lundi: 'إن كان صحيحاً، نبيّن لماذا A خطأ' }, double: { nom: 'فريقان', lu: 'جوابان يمكن الدفاع عنهما.', voir: 'كلمات السؤال', lundi: 'نعيد كتابته، ولا نحتسبه لأحد' } },
};
const quSay = (l) => (k) => { const q = quatre(k); const w = QW[l][k]; const cnt = q.n.map((v, i) => `${LT[i]}${N}${v}`).join(sep(l));
  if (l === 'fr') return `${STAFF} réponses : ${cnt}. Bonne réponse selon le corrigé : ${LT[q.key]}, soit ${q.right} sur ${STAFF}, ${pc(l, q.pct)}. ${w.lu} À vérifier : ${w.voir}${/\?$/.test(w.voir) ? '' : '.'} Lundi : ${w.lundi}. ${EX.fr}`;
  if (l === 'en') return `${STAFF} answers: ${cnt}. Right answer according to the key: ${LT[q.key]}, so ${q.right} out of ${STAFF}, ${pc(l, q.pct)}. ${w.lu} To check: ${w.voir}${/\?$/.test(w.voir) ? '' : '.'} On Monday: ${w.lundi}. ${EX.en}`;
  return `عدد الأجوبة ${STAFF}: ${cnt}. الجواب الصحيح حسب مفتاح الإجابة هو ${LT[q.key]}، اختاره ${q.right} من ${STAFF}، أي ${pc(l, q.pct)}. ${w.lu} ما نتحقق منه: ${w.voir}${/؟$/.test(w.voir) ? '' : '.'} وفي بداية الأسبوع: ${w.lundi}. ${EX.ar}`; };

// ── 5. a perfect score by luck ────────────────────────────────────────────
export const PEO = 2000; export const OPTS = 4; export const PA = { min: 1, max: 8, step: 1, def: 3 };
export const parfaits = (q) => { const one = OPTS ** q; const e = PEO / one; const dec = e >= 30 ? e : e >= 5 ? Math.round(e * 10) / 10 : Math.round(e * 100) / 100; return { q, one, e, show: dec, birds: e >= 1 ? Math.round(e) : 0, every: e < 1 ? Math.round(one / PEO) : 1 }; };
// below one bird: the part in words, and how many contests like this one it takes for one lucky perfect score
export const PART = { fr: { 6: 'environ une moitié d’oiseau', 7: 'environ douze centièmes d’oiseau', 8: 'environ trois centièmes d’oiseau' }, en: { 6: 'about half a bird', 7: 'about twelve hundredths of a bird', 8: 'about three hundredths of a bird' }, ar: { 6: 'نحو نصف طائر', 7: 'نحو اثني عشر جزءاً من مئة من طائر', 8: 'نحو ثلاثة أجزاء من مئة من طائر' } };
const contestsAr = (n) => arN(n, 'مسابقة', 'مسابقة واحدة', 'مسابقتين', 'مسابقات', 'مسابقة');
export const often = (l, q) => { const n = parfaits(q).every; return { fr: `environ un pour ${n} concours comme celui-ci`, en: `about one for every ${n} contests like this one`, ar: `نحو علامة واحدة لكل ${contestsAr(n)} كهذه` }[l]; };
const paSay = (l) => (v) => { const q = parfaits(v); const f = (x) => nf(l, x); const low = q.e < 1; const near = !low && q.show !== q.birds ? `${sep(l)}${{ fr: 'soit environ', en: 'so about', ar: 'أي نحو' }[l]} ${q.birds}` : ''; const av = near || low;
  if (l === 'fr') return `${v} ${s2(l, v, 'question', 'questions')} à ${OPTS} choix : une personne qui coche au hasard a une chance sur ${f(q.one)} de tout avoir juste. Sur ${f(PEO)} personnes qui cochent au hasard, on attend ${av ? 'en moyenne' : 'environ'} ${f(q.show)} ${s2(l, q.show, 'sans-faute', 'sans-fautes')}${near}${low ? `, soit ${often(l, v)}` : ''}. ${EX.fr}`;
  if (l === 'en') return `${v} ${s2(l, v, 'question', 'questions')} with ${OPTS} options: a person who ticks at random has one chance in ${f(q.one)} of getting everything right. Of ${f(PEO)} people who tick at random, expect ${av ? 'an average of' : 'about'} ${f(q.show)} perfect ${s2(l, q.show, 'score', 'scores')}${near}${low ? `, that is, ${often(l, v)}` : ''}. ${EX.en}`;
  return `${v === 1 ? 'سؤال واحد له' : v === 2 ? 'سؤالان، لكل منهما' : `${v} أسئلة، ولكل سؤال`} ${OPTS} خيارات: من يجيب عشوائياً له فرصة واحدة من ${f(q.one)} لإصابة كل الأجوبة. ومن بين ${f(PEO)} شخص يجيبون عشوائياً، نتوقع ${av ? 'في المتوسط' : 'نحو'} ${f(q.show)} من العلامات الكاملة${near}${low ? `، أي ${often(l, v)}` : ''}. ${EX.ar}`; };

export const CONTROLS = {
  fr: {
    envol: { label: 'Téléphones dans la salle', format: (v) => nf('fr', PL[v]), say: enSay('fr') },
    horloge: { label: 'Quelle horloge compte ?', options: { serveur: 'Arrivée au serveur', telephone: 'Temps sur le téléphone', aucun: 'Aucun point de vitesse' }, say: hoSay('fr') },
    poteaux: { label: 'Ajouter la question', options: QN.fr, say: poSay('fr') },
    quatre: { label: 'La question', options: { su: '1 · sue', hasard: '2 · au hasard', croyance: '3 · même erreur', double: '4 · deux camps' }, say: quSay('fr') },
    parfaits: { label: 'Nombre de questions', format: (v) => String(v), say: paSay('fr') },
  },
  en: {
    envol: { label: 'Phones in the room', format: (v) => nf('en', PL[v]), say: enSay('en') },
    horloge: { label: 'Whose clock counts?', options: { serveur: 'Arrival on the server', telephone: 'Time on the phone', aucun: 'No points for speed' }, say: hoSay('en') },
    poteaux: { label: 'Add the question', options: QN.en, say: poSay('en') },
    quatre: { label: 'The question', options: { su: '1 · known', hasard: '2 · guessing', croyance: '3 · same mistake', double: '4 · two camps' }, say: quSay('en') },
    parfaits: { label: 'Number of questions', format: (v) => String(v), say: paSay('en') },
  },
  ar: {
    envol: { label: 'الهواتف في القاعة', format: (v) => nf('ar', PL[v]), say: enSay('ar') },
    horloge: { label: 'أي ساعة نعتمد؟', options: { serveur: 'الوصول إلى الخادم', telephone: 'الوقت على الهاتف', aucun: 'لا نقاط على السرعة' }, say: hoSay('ar') },
    poteaux: { label: 'أضف السؤال', options: QN.ar, say: poSay('ar') },
    quatre: { label: 'السؤال', options: { su: '1 · معروف', hasard: '2 · تخمين', croyance: '3 · الخطأ نفسه', double: '4 · فريقان' }, say: quSay('ar') },
    parfaits: { label: 'عدد الأسئلة', format: (v) => String(v), say: paSay('ar') },
  },
};

// ── lists used by the captions and the descriptions ───────────────────────
export const listEnvol = (l) => span(EN.min, EN.max).map((i) => { const q = envol(i); return `${nf(l, q.n)}${col(l)} ${[q.a, q.b, q.c].map((v) => nf(l, v)).join(' / ')}`; }).join(semi(l));
export const listHorloge = (l) => HO_OPT.map((k) => `${CONTROLS[l].horloge.options[k]}${col(l)} ${horloge(k).R.map((r) => nf(l, r.pts)).join(' / ')}`).join(semi(l));
export const listPoteaux = (l) => span(KEEP.length, ROWS.length).map((k) => `${k}${col(l)} ${nf(l, left(k))}`).join(semi(l));
export const listQuatre = (l) => QU_OPT.map((k, i) => `${i + 1}${col(l)} ${QU[k].n.map((v, j) => `${LT[j]} ${v}`).join(sep(l))}`).join(semi(l));
export const listParfaits = (l) => span(PA.min, PA.max).map((q) => `${q}${col(l)} ${nf(l, parfaits(q).show)}`).join(semi(l));

// ── what is drawn ─────────────────────────────────────────────────────────
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Salle, stand, site, concours · 2027', title: ['Créer un quiz', 'en ligne'], titleSize: 96, subtitle: ['Écrire la question est facile.', 'Restent les dix secondes d’après.'] },
    envol: { l: 'fr', title: 'Une question, et la salle s’envole', header: 'Messages envoyés pendant une question de 10 secondes', alt: `Une nuée d’hirondelles au-dessus d’un fil : le nombre d’oiseaux suit le nombre de messages. Téléphones, puis messages selon les trois façons : ${listEnvol('fr')}. Exemple construit.`, players: 'téléphones', way: 'Façon', a: 'Chaque réponse part vers chaque téléphone', b: ['Le compteur, 2 fois', 'par seconde, partout'], c: ['Le grand écran compte,', 'puis un résultat chacun'], msg: 'messages', scale: '1 oiseau = 1 000 messages · 1 plume = moins de 1 000', foot: 'Exemple construit. Nombre d’oiseaux arrondi.' },
    horloge: { l: 'fr', title: 'Quelle horloge compte ?', header: 'Une hirondelle = une personne. Temps en secondes', alt: `Trois hirondelles se posent sur trois fils le long d’un axe de temps. Points des joueurs 1, 2 et 3 selon l’horloge choisie : ${listHorloge('fr')}. Exemple construit.`, think: 'réflexion', net: 'réseau', pts: 'points', off: 'non comptée', offNet: 'réseau ignoré', order: 'Dans l’ordre', tie: 'À égalité', s: 's', rule: `${nf('fr', FULL)} points, moins ${LOSS} par seconde comptée`, noRule: 'Le temps ne compte pas', foot: 'Exemple construit. Les trois ont la bonne réponse.' },
    poteaux: { l: 'fr', title: 'D’un poteau à l’autre, il en reste…', header: `${START} personnes commencent ce quiz de conseil`, alt: `Une ligne de fils, un par question, sur laquelle les oiseaux sont de moins en moins nombreux. Personnes qui voient leur résultat selon le nombre de questions : ${listPoteaux('fr')}. Exemple construit.`, yes: 'change le conseil', no: 'ne change rien', off: 'pas posée', people: ['personne', 'personnes'], q: ['question', 'questions'], good: ['change le conseil', 'changent le conseil'], seen: 'voient leur résultat', scale: `1 oiseau = ${PEOPLE} personnes, arrondi`, foot: `Exemple construit. ${LEAVE} % partent à chaque question.` },
    quatre: { l: 'fr', title: 'Quarante réponses sur quatre fils', header: 'Un oiseau = une personne, comptez-les', alt: `Quatre fils nommés A, B, C et D, et quarante oiseaux qui s’y posent. Réponses à quatre questions : ${listQuatre('fr')}. Exemple construit.`, key: 'corrigé', share: 'de réponses justes', see: 'À vérifier', mon: 'Lundi', foot: 'Exemple construit. Quarante oiseaux, quarante personnes.' },
    parfaits: { l: 'fr', title: 'Sans-faute, sans rien savoir', header: `${nf('fr', PEO)} personnes cochent au hasard, ${OPTS} choix`, alt: `Un pylône et dix fils où restent les sans-fautes obtenus au hasard. Nombre attendu selon le nombre de questions : ${listParfaits('fr')}. Exemple construit.`, q: ['question', 'questions'], about: 'en moyenne', res: ['sans-faute', 'sans-fautes'], one: 'chance pour une personne', of: '1 sur', foot: 'Calcul. 1 oiseau = 1 sans-faute, arrondi.' },
  },
  en: {
    cover: { eyebrow: 'Room, stand, website, contest · 2027', title: ['Create an', 'online quiz'], titleSize: 116, subtitle: ['Writing the question is easy.', 'Then come the ten seconds after it.'] },
    envol: { l: 'en', title: 'One question, and the room takes off', header: 'Messages sent during one 10-second question', alt: `A flock of swallows above a wire: the number of birds follows the number of messages. Phones, then messages for the three ways: ${listEnvol('en')}. Constructed example.`, players: 'phones', way: 'Way', a: 'Every answer goes to every phone', b: ['The counter, twice', 'a second, everywhere'], c: ['The big screen counts,', 'one result per phone'], msg: 'messages', scale: '1 bird = 1,000 messages · 1 feather = fewer than 1,000', foot: 'Constructed example. Number of birds rounded.' },
    horloge: { l: 'en', title: 'Three right answers, whose clock?', header: 'One swallow = one person. Time in seconds', alt: `Three swallows land on three wires along a time axis. Points of players 1, 2 and 3 by the clock chosen: ${listHorloge('en')}. Constructed example.`, think: 'thinking', net: 'network', pts: 'points', off: 'not counted', offNet: 'network ignored', order: 'In order', tie: 'A tie', s: 's', rule: `${nf('en', FULL)} points, minus ${LOSS} per second counted`, noRule: 'Time does not count', foot: 'Constructed example. All three have the right answer.' },
    poteaux: { l: 'en', title: 'From pole to pole, who is left?', header: `${START} people start this advice quiz`, alt: `A line of wires, one per question, with fewer and fewer birds on them. People who see their result by number of questions: ${listPoteaux('en')}. Constructed example.`, yes: 'changes the advice', no: 'changes nothing', off: 'not asked', people: ['person', 'people'], q: ['question', 'questions'], good: ['changes the advice', 'change the advice'], seen: 'see their result', scale: `1 bird = ${PEOPLE} people, rounded`, foot: `Constructed example. ${LEAVE}% leave at each question.` },
    quatre: { l: 'en', title: 'Forty answers on four wires', header: 'One bird = one person, count them', alt: `Four wires named A, B, C and D, and forty birds that settle on them. Answers to four questions: ${listQuatre('en')}. Constructed example.`, key: 'answer key', share: 'right answers', see: 'To check', mon: 'Monday', foot: 'Constructed example. Forty birds, forty people.' },
    parfaits: { l: 'en', title: 'A perfect score, knowing nothing', header: `${nf('en', PEO)} people tick at random, ${OPTS} options`, alt: `A pylon and ten wires where the perfect scores obtained by luck remain. Expected number by number of questions: ${listParfaits('en')}. Constructed example.`, q: ['question', 'questions'], about: 'on average', res: ['perfect score', 'perfect scores'], one: 'chance for one person', of: '1 in', foot: 'A computation. 1 bird = 1 perfect score, rounded.' },
  },
  ar: {
    cover: { eyebrow: 'قاعة وجناح وموقع وفريق ومسابقة · 2027', title: ['إنشاء كويز', 'إلكتروني'], titleSize: 114, subtitle: ['كتابة السؤال سهلة.', 'وتبقى الثواني العشر التي بعده.'] },
    envol: { l: 'ar', title: 'سؤال واحد، فتطير القاعة كلها', header: 'الرسائل المرسلة خلال سؤال مدته 10 ثوانٍ', alt: `سرب من السنونو فوق سلك: عدد الطيور يتبع عدد الرسائل. عدد الهواتف ثم الرسائل بحسب الطرق الثلاث: ${listEnvol('ar')}. مثال مركّب.`, players: 'هاتف', way: 'الطريقة', a: 'كل جواب يذهب إلى كل هاتف', b: ['العدّاد مرتين في الثانية', 'على كل الهواتف'], c: ['الشاشة الكبيرة تعدّ،', 'ونتيجة واحدة لكل هاتف'], msg: 'رسالة', scale: 'الطائر 1,000 رسالة، والريشة أقل من 1,000', foot: 'مثال مركّب. عدد الطيور مقرّب.' },
    horloge: { l: 'ar', title: 'ثلاثة أجوبة صحيحة، فأي ساعة؟', header: 'السنونوة الواحدة شخص واحد. الوقت بالثواني', alt: `ثلاث سنونوات تحطّ على ثلاثة أسلاك على طول محور الزمن. نقاط اللاعبين 1 و2 و3 بحسب الساعة المختارة: ${listHorloge('ar')}. مثال مركّب.`, think: 'تفكير', net: 'شبكة', pts: 'نقطة', off: 'غير محتسب', offNet: 'شبكة غير محتسبة', order: 'الترتيب', tie: 'تعادل', s: 'ث', rule: `${nf('ar', FULL)} نقطة، ناقص ${LOSS} عن كل ثانية محتسبة`, noRule: 'الوقت لا يُحتسب', foot: 'مثال مركّب. الثلاثة أجابوا جواباً صحيحاً.' },
    poteaux: { l: 'ar', title: 'من عمود إلى عمود، كم بقي؟', header: `${START} شخص يبدأون اختبار النصيحة هذا`, alt: `صف من الأسلاك، سلك لكل سؤال، وتقلّ الطيور عليها شيئاً فشيئاً. من يرون نتيجتهم بحسب عدد الأسئلة: ${listPoteaux('ar')}. مثال مركّب.`, yes: 'يغيّر النصيحة', no: 'لا يغيّر شيئاً', off: 'غير مطروح', people: ['شخص', 'شخص'], q: ['سؤال', 'أسئلة'], good: ['تغيّر النصيحة', 'تغيّر النصيحة'], seen: 'يرون نتيجتهم', scale: `الطائر الواحد ${PEOPLE} شخصاً، والعدد مقرّب`, foot: `مثال مركّب. يغادر ${LEAVE}% عند كل سؤال.` },
    quatre: { l: 'ar', title: 'أربعون جواباً على أربعة أسلاك', header: 'الطائر الواحد شخص واحد، عُدّها', alt: `أربعة أسلاك اسمها A وB وC وD، وأربعون طائراً تحطّ عليها. الأجوبة عن أربعة أسئلة: ${listQuatre('ar')}. مثال مركّب.`, key: 'مفتاح الإجابة', share: 'أجوبة صحيحة', see: 'نتحقق من', mon: 'بداية الأسبوع', foot: 'مثال مركّب. أربعون طائراً، أربعون شخصاً.' },
    parfaits: { l: 'ar', title: 'علامة كاملة من غير معرفة', header: `${nf('ar', PEO)} شخص يجيبون عشوائياً، ${OPTS} خيارات`, alt: `عمود كبير وعشرة أسلاك تبقى عليها العلامات الكاملة التي جاءت بالحظ. العدد المتوقع بحسب عدد الأسئلة: ${listParfaits('ar')}. مثال مركّب.`, q: ['عدد الأسئلة'], about: 'في المتوسط', res: ['علامة كاملة', 'علامة كاملة'], one: 'فرصة الشخص الواحد', of: '1 من', foot: 'حساب. الطائر الواحد علامة كاملة، والعدد مقرّب.' },
  },
};
