// Data, arithmetic and words of the figures of salle-optique.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: 240 candidates in three groups of 80 and four questions, a paper of
// four-option questions ticked at random, two papers drawn from one bank, a 60-minute exam with the connection cut for 8 minutes, six
// complaints and five things kept. The figures, the sentences under them and the check script all use the functions below: a number can
// only be wrong in one place.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; return n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${n} ${few}` : r >= 11 ? `${n} ${many}` : `${n} ${sg}`; };
const qAr = (n) => arN(n, 'سؤال', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً');
const okAr = (n) => arN(n, 'إجابة صحيحة', 'إجابة صحيحة واحدة', 'إجابتان صحيحتان', 'إجابات صحيحة', 'إجابة صحيحة');
export const dec = (l, v) => (l === 'fr' ? String(v).replace('.', ',') : String(v));
export const pct = (l, v) => `${dec(l, v)}${l === 'fr' ? '\u00a0%' : '%'}`;
export const thousand = (l) => ({ fr: '1\u00a0000', en: '1,000', ar: '1000' }[l]);
// a signed number, with a real minus sign
export const signed = (l, v) => (v < 0 ? `−${dec(l, -v)}` : `+${dec(l, v)}`);

// ── 1. four questions, three groups of 80 ─────────────────────────────────
export const LE_OPT = ['q3', 'q7', 'q12', 'q18']; export const LE_DEF = 'q7'; export const GROUP = 80; export const CANDIDATES = 240;
export const RIGHT = { q3: [72, 48, 22], q7: [14, 30, 49], q12: [79, 78, 78], q18: [27, 26, 28] };
export const VERDICT = { q3: 'garder', q7: 'corrige', q12: 'depart', q18: 'reecrire' };
const tenth = (v) => Math.round(v * 10) / 10;
export const shares = (k) => { const p = RIGHT[k].map((n) => tenth((n * 100) / GROUP)); return { n: RIGHT[k], p, gap: tenth(p[0] - p[2]) }; };
const LEW = {
  fr: { q3: 'elle sépare, on la garde', q7: 'elle est à l’envers, on vérifie d’abord le corrigé, puis l’énoncé', q12: 'elle ne sépare personne, on la garde pour débuter ou pour une règle que tout le monde doit connaître', q18: 'une personne sur trois environ partout, on relit l’énoncé et on demande si le point a été enseigné' },
  en: { q3: 'it separates, keep it', q7: 'it is upside down, check the answer key first, then the wording', q12: 'it separates nobody, keep it as a warm-up or for a rule everyone must know', q18: 'about one person in three everywhere, reread the wording and ask whether the point was taught' },
  ar: { q3: 'السؤال يميّز، نُبقيه', q7: 'السؤال مقلوب، نتحقق أولاً من مفتاح التصحيح، ثم من الصياغة', q12: 'السؤال لا يميّز أحداً، نُبقيه للبداية أو لقاعدة يجب أن يعرفها الجميع', q18: 'نحو واحد من كل ثلاثة في كل مجموعة، نعيد قراءة الصياغة ونسأل هل دُرّست النقطة' },
};
const leSay = (l) => (k) => { const q = shares(k); const n = k.slice(1); const [a, b, c] = q.n; const p = q.p.map((v) => pct(l, v));
  if (l === 'fr') return `Question ${n} : ${a} bonnes réponses sur ${GROUP} dans les totaux les plus hauts (${p[0]}), ${b} au milieu (${p[1]}), ${c} dans les plus bas (${p[2]}). Écart : ${signed(l, q.gap)} ${s2(l, Math.abs(q.gap), 'point', 'points')}. Décision : ${LEW.fr[k]}. ${EX.fr}`;
  if (l === 'en') return `Question ${n}: ${a} right answers out of ${GROUP} among the highest totals (${p[0]}), ${b} in the middle (${p[1]}), ${c} among the lowest (${p[2]}). Difference: ${signed(l, q.gap)} points. Decision: ${LEW.en[k]}. ${EX.en}`;
  return `السؤال ${n}. الإجابات الصحيحة من كل ${GROUP}: في أعلى المجاميع ${a} (${p[0]})، وفي الوسط ${b} (${p[1]})، وفي أدناها ${c} (${p[2]}). الفارق بالنقاط: ${q.gap < 0 ? 'ناقص ' : ''}${dec(l, Math.abs(q.gap))}. القرار: ${LEW.ar[k]}. ${EX.ar}`; };

// ── 2. ticking at random ──────────────────────────────────────────────────
export const HA = { min: 4, max: 40, step: 4, def: 20 }; export const PEOPLE = 1000;
const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i += 1) r = (r * (n - k + i)) / i; return r; };
// chance of at least half of n right answers when each one is right with probability p
export const luck = (n, p = 1 / 4) => span(Math.ceil(n / 2), n).reduce((a, k) => a + choose(n, k) * p ** k * (1 - p) ** (n - k), 0);
export const rate = (P) => { const v = P * 100; return v >= 0.1 ? tenth(v) : Math.round(v * 100) / 100; };
export const pass = (n) => { const P = luck(n); const x = P * PEOPLE; return { P, need: n / 2, rate: rate(P), k: x < 1 ? 0 : Math.round(x) }; };
const haSay = (l) => (n) => { const q = pass(n); const T = thousand(l); const p = pct(l, q.rate);
  if (l === 'fr') return `${n} questions à quatre choix, admission à ${q.need} bonnes réponses. En cochant au hasard, ${q.k ? `environ ${q.k} ${s2(l, q.k, 'personne', 'personnes')}` : 'moins d’une personne'} sur ${T} ${q.k > 1 ? 'seraient admises' : 'serait admise'} (${p}). ${EX.fr}`;
  if (l === 'en') return `${n} questions with four options, pass mark at ${q.need} right answers. Ticking at random, ${q.k ? `about ${q.k} ${s2(l, q.k, 'person', 'people')}` : 'less than one person'} out of ${T} would pass (${p}). ${EX.en}`;
  return `${qAr(n)} بأربعة اختيارات، وعتبة النجاح ${okAr(q.need)}. بالاختيار العشوائي ينجح ${q.k ? `نحو ${arN(q.k, 'شخص', 'شخص واحد', 'شخصين', 'أشخاص', 'شخصاً')}` : 'أقل من شخص واحد'} من كل ${T} (${p}). ${EX.ar}`; };

// ── 3. two papers from one bank ───────────────────────────────────────────
export const BANK = [20, 25, 40, 50, 80, 100, 200, 400]; export const TI = { min: 1, max: 8, step: 1, def: 5 }; export const PAPER = 20;
export const common = (v) => { const N = BANK[v - 1]; return { N, k: (PAPER * PAPER) / N }; };
const tiSay = (l) => (v) => { const { N, k } = common(v); const eq = `${PAPER} × ${PAPER} ÷ ${N} = ${k}`;
  if (l === 'fr') return `Banque de ${N} questions, ${PAPER} tirées au hasard par copie : deux copies voisines ont en moyenne ${eq} ${s2(l, k, 'question commune', 'questions communes')}${k === PAPER ? ', c’est la même copie' : ''}. ${EX.fr}`;
  if (l === 'en') return `A bank of ${N} questions, ${PAPER} drawn at random for each paper: two neighbouring papers share on average ${eq} ${s2(l, k, 'question', 'questions')}${k === PAPER ? ', the same paper' : ''}. ${EX.en}`;
  return `بنك من ${qAr(N)}، ويُسحب ${qAr(PAPER)} عشوائياً لكل ورقة. المشترك في المتوسط بين ورقتين متجاورتين: ${eq}${k === PAPER ? '، أي الورقة نفسها' : ''}. ${EX.ar}`; };

export const bankLine = (l, N) => ({ fr: `La banque : ${N} questions`, en: `The bank: ${N} questions`, ar: `البنك: ${qAr(N)}` }[l]);

// ── 4. the cut ────────────────────────────────────────────────────────────
export const CO_OPT = ['fin', 'page', 'reponse', 'appareil']; export const CO_DEF = 'page';
// times in tenths of a minute, so that floor() works on whole numbers
export const LONG = 600; export const PACE = 14; export const CUT = 240; export const LOST = 80; export const BACK = CUT + LOST; export const ASKED = 40; export const BYPAGE = 10;
const count = (t) => Math.floor(t / PACE);
export const cutOf = (k) => { const done = count(CUT); const rest = Math.min(ASKED, count(LONG - BACK));
  if (k === 'appareil') { const all = Math.min(ASKED, count(LONG)); const at = Math.min(ASKED, count(BACK)); return { done, kept: done, during: at - done, after: all - at, total: all, parts: [done, at - done, all - at] }; }
  const kept = k === 'fin' ? 0 : k === 'page' ? Math.floor(done / BYPAGE) * BYPAGE : done; return { done, kept, during: 0, after: Math.min(rest, ASKED - kept), total: Math.min(ASKED, kept + rest), parts: [kept, Math.min(rest, ASKED - kept)] }; };
export const sum = (k) => { const q = cutOf(k); return `${q.parts.join(' + ')} = ${q.total}`; };
export const MIN = { long: LONG / 10, cut: CUT / 10, lost: LOST / 10, back: BACK / 10, left: (LONG - BACK) / 10, pace: PACE / 10 };
const COW = {
  fr: { fin: `Tout part à la fin et la page est perdue : les ${count(CUT)} réponses données disparaissent, on recommence`, page: 'Enregistré page par page : 10 réponses sont sauvées, 7 sont perdues', reponse: 'Enregistré à chaque réponse, mais la page attend le réseau : rien n’est perdu, sauf le temps', appareil: 'Enregistré aussi sur l’appareil : on continue pendant la coupure, les réponses partent au retour du réseau' },
  en: { fin: `Everything leaves at the end and the page is lost: the ${count(CUT)} answers given disappear, the candidate starts again`, page: 'Saved page by page: 10 answers are saved, 7 are lost', reponse: 'Saved at every answer, but the page waits for the network: nothing is lost except time', appareil: 'Saved on the device too: the candidate goes on during the cut, the answers leave when the network returns' },
  ar: { fin: `كل شيء يُرسل في النهاية والصفحة ضاعت: تختفي ${count(CUT)} إجابة، ويبدأ المترشح من جديد`, page: 'الحفظ صفحة بصفحة: حُفظت 10 إجابات وضاعت 7', reponse: 'الحفظ عند كل إجابة، لكن الصفحة تنتظر الشبكة: لا يضيع إلا الوقت', appareil: 'الحفظ على الجهاز أيضاً: يواصل المترشح أثناء الانقطاع، وتُرسل الإجابات عند عودة الشبكة' },
};
const coSay = (l) => (k) => { const q = cutOf(k);
  if (l === 'fr') return `${COW.fr[k]}. Bilan à ${MIN.long} minutes : ${sum(k)} ${s2(l, q.total, 'réponse', 'réponses')} sur ${ASKED}. ${EX.fr}`;
  if (l === 'en') return `${COW.en[k]}. After ${MIN.long} minutes: ${sum(k)} ${s2(l, q.total, 'answer', 'answers')} out of ${ASKED}. ${EX.en}`;
  return `${COW.ar[k]}. الحصيلة بعد ${MIN.long} دقيقة: ${sum(k)}، من ${ASKED}. ${EX.ar}`; };

// ── 5. six complaints, five things kept ───────────────────────────────────
export const RE_OPT = ['version', 'heures', 'connexion', 'correction', 'amenagements']; export const RE_DEF = { version: true, heures: true, connexion: false, correction: false, amenagements: false };
export const CLAIMS = ['image', 'neuf', 'minutes', 'redaction', 'tiers', 'voisin'];
// what each complaint needs; the last one needs two things: the questions both people received, and the marks given question by question
export const NEEDS = { image: ['version'], neuf: ['heures'], minutes: ['connexion'], redaction: ['correction'], tiers: ['amenagements'], voisin: ['version', 'correction'] };
export const answer = (s) => { const on = RE_OPT.filter((k) => s[k]); const yes = CLAIMS.filter((c) => NEEDS[c].every((k) => s[k])); return { on, yes, open: CLAIMS.filter((c) => !yes.includes(c)) }; };
const KEPT = {
  fr: { version: 'versions', heures: 'heures', connexion: 'connexion', correction: 'correction', amenagements: 'aménagements' },
  en: { version: 'versions', heures: 'times', connexion: 'connection', correction: 'marking', amenagements: 'adjustments' },
  ar: { version: 'النسخ', heures: 'الأوقات', connexion: 'الاتصال', correction: 'التصحيح', amenagements: 'الترتيبات الخاصة' },
};
const CLAIM = {
  fr: { image: 'l’image de la question 12', neuf: 'la réponse à la question 9', minutes: 'les huit minutes perdues', redaction: 'la note de rédaction', tiers: 'le tiers de temps en plus', voisin: 'le sujet du voisin' },
  en: { image: 'the picture in question 12', neuf: 'the answer to question 9', minutes: 'the eight lost minutes', redaction: 'the mark of the written answer', tiers: 'the extra third of time', voisin: 'the neighbour’s paper' },
  ar: { image: 'صورة السؤال 12', neuf: 'إجابة السؤال 9', minutes: 'الدقائق الثماني الضائعة', redaction: 'علامة الإجابة المكتوبة', tiers: 'ثلث الوقت الإضافي', voisin: 'ورقة الجار' },
};
const reSay = (l) => (s) => { const q = answer(s); const n = q.on.length; const y = q.yes.length; const sep = l === 'ar' ? '، ' : ', '; const p = n ? ` (${q.on.map((k) => KEPT[l][k]).join(sep)})` : ''; const o = q.open.map((k) => CLAIM[l][k]).join(sep);
  if (l === 'fr') return `${n} ${s2(l, n, 'élément gardé', 'éléments gardés')} sur ${RE_OPT.length}${p} : ${y} ${s2(l, y, 'réclamation', 'réclamations')} sur ${CLAIMS.length} ${s2(l, y, 'reçoit', 'reçoivent')} une réponse avec preuve. ${o ? `Sans preuve : ${o}` : 'Aucune ne reste sans preuve'}. ${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'thing', 'things')} kept out of ${RE_OPT.length}${p}: ${y} ${s2(l, y, 'complaint', 'complaints')} out of ${CLAIMS.length} can be answered with a proof. ${o ? `Still open: ${o}` : 'None is left open'}. ${EX.en}`;
  return `المحفوظ: ${n} من ${RE_OPT.length}${p}. الشكاوى التي نجيب عنها بدليل: ${y} من ${CLAIMS.length}. ${o ? `بلا دليل: ${o}` : 'لا تبقى أي شكوى بلا دليل'}. ${EX.ar}`; };

export const CONTROLS = {
  fr: {
    lentilles: { label: 'La question', options: { q3: 'Question 3', q7: 'Question 7', q12: 'Question 12', q18: 'Question 18' }, say: leSay('fr') },
    hasard: { label: 'Nombre de questions', format: (v) => `${v} questions`, say: haSay('fr') },
    tirage: { label: 'Taille de la banque', format: (v) => `${BANK[v - 1]} questions`, say: tiSay('fr') },
    coupure: { label: 'Les réponses sont enregistrées', options: { fin: 'À la fin', page: 'Page par page', reponse: 'À chaque réponse', appareil: 'Aussi sur l’appareil' }, say: coSay('fr') },
    reclamations: { label: 'La plateforme a gardé', options: { version: 'La version des questions', heures: 'L’heure des réponses', connexion: 'Le journal de connexion', correction: 'La fiche de correction', amenagements: 'Les aménagements' }, say: reSay('fr') },
  },
  en: {
    lentilles: { label: 'The question', options: { q3: 'Question 3', q7: 'Question 7', q12: 'Question 12', q18: 'Question 18' }, say: leSay('en') },
    hasard: { label: 'Number of questions', format: (v) => `${v} questions`, say: haSay('en') },
    tirage: { label: 'Size of the bank', format: (v) => `${BANK[v - 1]} questions`, say: tiSay('en') },
    coupure: { label: 'Answers are saved', options: { fin: 'At the end', page: 'Page by page', reponse: 'At every answer', appareil: 'On the device too' }, say: coSay('en') },
    reclamations: { label: 'The platform kept', options: { version: 'Question versions', heures: 'Answer times', connexion: 'Connection log', correction: 'Marking sheet', amenagements: 'Adjustments' }, say: reSay('en') },
  },
  ar: {
    lentilles: { label: 'السؤال', options: { q3: 'السؤال 3', q7: 'السؤال 7', q12: 'السؤال 12', q18: 'السؤال 18' }, say: leSay('ar') },
    hasard: { label: 'عدد الأسئلة', format: qAr, say: haSay('ar') },
    tirage: { label: 'حجم البنك', format: (v) => qAr(BANK[v - 1]), say: tiSay('ar') },
    coupure: { label: 'تُحفظ الإجابات', options: { fin: 'في النهاية', page: 'صفحة بصفحة', reponse: 'عند كل إجابة', appareil: 'على الجهاز أيضاً' }, say: coSay('ar') },
    reclamations: { label: 'ما احتفظت به المنصة', options: { version: 'نسخ الأسئلة', heures: 'أوقات الإجابات', connexion: 'سجل الاتصال', correction: 'ورقة التصحيح', amenagements: 'الترتيبات الخاصة' }, say: reSay('ar') },
  },
};

// ── what is drawn ─────────────────────────────────────────────────────────
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Examens, tests, certificats · 2027', title: ['Plateforme', 'd’examen', 'en ligne'], titleSize: 104, subtitle: ['L’examen note les candidats.', 'Il note aussi vos questions.'] },
    lentilles: { l: 'fr', title: 'Quatre questions sous la lentille', header: '240 candidats, trois groupes de 80 selon le total', alt: 'Trois verres d’essai suspendus à un rail de laiton. Dans chacun, un anneau ouvert, net quand le groupe a bien répondu, flou sinon. Question 3 : 90 %, 60 %, 27,5 %, elle sépare. Question 7 : 17,5 %, 37,5 %, 61,3 %, elle est à l’envers. Question 12 : 98,8 %, 97,5 %, 97,5 %, elle ne sépare personne. Question 18 : 33,8 %, 32,5 %, 35 %, une personne sur trois partout. Exemple construit.', q: 'Question', who: [['80 totaux', 'les plus hauts'], ['80 totaux', 'du milieu'], ['80 totaux', 'les plus bas']], of: 'sur', gap: ['écart en points', 'entre haut et bas'], ends: ['à l’envers', 'sépare'], dec: { q3: ['À garder', 'Plus le total est haut,', 'plus la réponse est juste.'], q7: ['Vérifier le corrigé', 'Les plus hauts totaux la ratent.', 'Le corrigé d’abord, l’énoncé ensuite.'], q12: ['Pour débuter', 'Presque tout le monde la réussit.', 'Bien pour une règle de sécurité.'], q18: ['À réécrire', 'Une personne sur trois, partout.', 'Énoncé ambigu, ou jamais enseigné ?'] }, foot: 'Exemple construit. Anneau net : bonnes réponses.' },
    hasard: { l: 'fr', title: 'Réussir sans rien savoir', header: 'Quatre choix, admission à la moitié', alt: 'Un tableau lumineux se remplit d’anneaux ouverts, quatre par ligne, de 4 à 40 questions. À côté, mille points pour mille personnes qui cochent au hasard : 262 seraient admises avec 4 questions, 114 avec 8, 14 avec 20, moins d’une avec 40. Exemple construit.', people: '1\u00a0000 personnes', random: 'cochent au hasard', need: ['bonnes réponses', 'pour être admis'], admitted: ['admis par chance,', 'en cochant au hasard'], per: ['personne sur 1\u00a0000', 'personnes sur 1\u00a0000'], less: 'moins de', tf: 'Vrai ou faux, 20 questions : ', foot: 'Exemple construit. Disque plein : admis par chance.' },
    tirage: { l: 'fr', title: 'Deux voisins, deux copies', header: '20 questions tirées au hasard dans la banque', alt: 'Deux tableaux lumineux côte à côte, vingt anneaux chacun. Un verre cerclé entoure chaque question commune aux deux copies. Banque de 20 questions : 20 communes. De 40 : 10. De 80 : 5. De 400 : 1. C’est une moyenne. Exemple construit.', a: 'Copie A', b: 'Copie B', shared: ['question commune', 'questions communes'], avg: 'en moyenne, sur 20', foot: 'Exemple construit. Anneau cerclé : question commune.' },
    coupure: { l: 'fr', title: 'Huit minutes sans réseau', header: '40 questions, 60 minutes, coupure à la minute 24', alt: 'Un rail de laiton de 60 minutes, avec un morceau manquant entre les minutes 24 et 32. Des anneaux au-dessus du rail : les réponses données. Dessous, la feuille de 40 questions à la fin. Tout envoyé à la fin : 20 réponses. Page par page : 30. À chaque réponse : 37. Aussi sur l’appareil : 40. Exemple construit.', way: { fin: 'Tout est envoyé à la fin', page: 'Enregistré page par page', reponse: 'Enregistré à chaque réponse', appareil: 'Enregistré aussi sur l’appareil' }, min: 'min', cut: 'coupure', leg: { ok: 'gardée', no: 'perdue', wait: 'en attente' }, sheet: 'La feuille à la fin', out: 'réponses sur 40', hyp: ['Une réponse toutes les 1,4 minute.', 'L’horloge ne s’arrête pas pendant la coupure.'], foot: 'Exemple construit. Anneau barré : réponse perdue.' },
    reclamations: { l: 'fr', title: 'Six réclamations, cinq preuves', header: 'Ce qui a été gardé décide de ce qu’on peut prouver', alt: 'Un coffret de cinq verres d’essai, un par élément gardé : versions des questions, heures des réponses, journal de connexion, fiche de correction, aménagements. Dessous, six réclamations. Chacune porte le numéro du verre qu’il lui faut ; la dernière en demande deux, 1 et 4. Les cinq verres présents, les six réclamations reçoivent une réponse avec preuve. Exemple construit.', name: { version: 'versions', heures: 'heures', connexion: 'connexion', correction: 'correction', amenagements: 'aménagements' }, claim: { image: ['« L’image de la 12', 'ne s’affichait pas »'], neuf: ['« J’avais répondu', 'à la question 9 »'], minutes: ['« J’ai perdu', 'huit minutes »'], redaction: ['« Ma rédaction est', 'notée trop bas »'], tiers: ['« J’avais droit à', 'plus de temps »'], voisin: ['« Mon voisin a eu', 'un sujet facile »'] }, ok: 'preuve :', no: 'il manque :', out: ['réclamation sur 6', 'réclamations sur 6'], with: 'avec une preuve', foot: 'Exemple construit. Point d’interrogation : sans preuve.' },
  },
  en: {
    cover: { eyebrow: 'Exams, tests, certificates · 2027', title: ['Online exam', 'platform'], titleSize: 112, subtitle: ['The exam marks the candidates.', 'It also marks your questions.'] },
    lentilles: { l: 'en', title: 'Four questions under the lens', header: '240 candidates, three groups of 80 by total', alt: 'Three trial lenses hang from a brass rail. In each, a ring with a gap, sharp when the group answered well, blurred otherwise. Question 3: 90%, 60%, 27.5%, it separates. Question 7: 17.5%, 37.5%, 61.3%, it is upside down. Question 12: 98.8%, 97.5%, 97.5%, it separates nobody. Question 18: 33.8%, 32.5%, 35%, one person in three everywhere. Constructed example.', q: 'Question', who: [['80 highest', 'totals'], ['80 middle', 'totals'], ['80 lowest', 'totals']], of: 'out of', gap: ['points between', 'highest and lowest'], ends: ['upside down', 'separates'], dec: { q3: ['Keep it', 'The higher the total,', 'the more right answers.'], q7: ['Check the answer key', 'The highest totals miss it.', 'The key first, the wording next.'], q12: ['Warm-up only', 'Nearly everybody gets it right.', 'Fine for a safety rule.'], q18: ['Rewrite it', 'One person in three, everywhere.', 'Ambiguous, or never taught?'] }, foot: 'Constructed example. Sharp ring: right answers.' },
    hasard: { l: 'en', title: 'Passing without knowing', header: 'Four options, pass mark at half', alt: 'A lit chart fills with rings that have a gap, four to a line, from 4 to 40 questions. Beside it, a thousand dots for a thousand people who tick at random: 262 would pass with 4 questions, 114 with 8, 14 with 20, less than one with 40. Constructed example.', people: '1,000 people', random: 'ticking at random', need: ['right answers', 'needed to pass'], admitted: ['pass by luck,', 'ticking at random'], per: ['person out of 1,000', 'people out of 1,000'], less: 'less than', tf: 'True or false, 20 questions: ', foot: 'Constructed example. Solid disc: passed by luck.' },
    tirage: { l: 'en', title: 'Two neighbours, two papers', header: '20 questions drawn at random from the bank', alt: 'Two lit charts side by side, twenty rings each. A rimmed lens surrounds each question that both papers share. Bank of 20 questions: 20 shared. Of 40: 10. Of 80: 5. Of 400: 1. This is an average. Constructed example.', a: 'Paper A', b: 'Paper B', shared: ['question shared', 'questions shared'], avg: 'on average, out of 20', foot: 'Constructed example. Ring under a lens: shared question.' },
    coupure: { l: 'en', title: 'Eight minutes without network', header: '40 questions, 60 minutes, cut at minute 24', alt: 'A brass rail of 60 minutes, with a piece missing between minutes 24 and 32. Rings above the rail: the answers given. Below, the sheet of 40 questions at the end. Everything sent at the end: 20 answers. Page by page: 30. At every answer: 37. On the device too: 40. Constructed example.', way: { fin: 'Everything is sent at the end', page: 'Saved page by page', reponse: 'Saved at every answer', appareil: 'Saved on the device too' }, min: 'min', cut: 'cut', leg: { ok: 'kept', no: 'lost', wait: 'waiting' }, sheet: 'The sheet at the end', out: 'answers out of 40', hyp: ['One answer every 1.4 minutes.', 'The clock does not stop during the cut.'], foot: 'Constructed example. Crossed ring: answer lost.' },
    reclamations: { l: 'en', title: 'Six complaints, five proofs', header: 'What was kept decides what can be proved', alt: 'A case of five trial lenses, one for each thing kept: question versions, answer times, connection log, marking sheet, adjustments. Below, six complaints. Each carries the number of the lens it needs; the last one needs two, 1 and 4. With all five lenses in place, the six complaints are answered with a proof. Constructed example.', name: { version: 'versions', heures: 'times', connexion: 'connection', correction: 'marking', amenagements: 'adjustments' }, claim: { image: ['“The picture in 12', 'did not show”'], neuf: ['“I had answered', 'question 9”'], minutes: ['“I lost', 'eight minutes”'], redaction: ['“My essay was', 'marked too low”'], tiers: ['“I was entitled to', 'extra time”'], voisin: ['“My neighbour had', 'an easier paper”'] }, ok: 'proof:', no: 'missing:', out: ['complaint out of 6', 'complaints out of 6'], with: 'answered with a proof', foot: 'Constructed example. Question mark: no proof.' },
  },
  ar: {
    cover: { eyebrow: 'امتحانات واختبارات وشهادات · 2027', title: ['منصة امتحانات', 'إلكترونية'], titleSize: 108, subtitle: ['الامتحان يختبر المترشحين.', 'ويختبر أسئلتكم أيضاً.'] },
    lentilles: { l: 'ar', title: 'أربعة أسئلة تحت العدسة', header: '240 مترشحاً في ثلاث مجموعات من 80 حسب المجموع', alt: 'ثلاث عدسات اختبار معلّقة على قضيب نحاسي. في كل واحدة حلقة مفتوحة، واضحة حين تجيب المجموعة جيداً، ومشوّشة في غير ذلك. السؤال 3: 90% ثم 60% ثم 27.5%، وهو يميّز. السؤال 7: 17.5% ثم 37.5% ثم 61.3%، وهو مقلوب. السؤال 12: 98.8% ثم 97.5% ثم 97.5%، ولا يميّز أحداً. السؤال 18: 33.8% ثم 32.5% ثم 35%، واحد من ثلاثة في كل مكان. مثال مركّب.', q: 'السؤال', who: [['أعلى', '80 مجموعاً'], ['في الوسط', '80 مجموعاً'], ['أدنى', '80 مجموعاً']], of: 'من', gap: ['الفارق بالنقاط', 'بين الأعلى والأدنى'], ends: ['مقلوب', 'يميّز'], dec: { q3: ['نُبقيه', 'كلما ارتفع المجموع،', 'زادت الإجابات الصحيحة.'], q7: ['نتحقق من مفتاح التصحيح', 'أصحاب أعلى المجاميع يخطئون فيه.', 'المفتاح أولاً، ثم الصياغة.'], q12: ['للبداية فقط', 'الجميع تقريباً يجيب عنه.', 'مناسب لقاعدة سلامة.'], q18: ['نعيد كتابته', 'واحد من ثلاثة في كل مكان.', 'صياغة ملتبسة أم درس لم يُدرَّس؟'] }, foot: 'مثال مركّب. الحلقة الواضحة: إجابات صحيحة.' },
    hasard: { l: 'ar', title: 'النجاح بلا معرفة', header: 'أربعة اختيارات، والنجاح عند النصف', alt: 'لوحة مضيئة تمتلئ بحلقات مفتوحة، أربع في كل سطر، من 4 إلى 40 سؤالاً. وإلى جانبها ألف نقطة لألف شخص يختارون عشوائياً: ينجح 262 مع 4 أسئلة، و114 مع 8، و14 مع 20، وأقل من واحد مع 40. مثال مركّب.', people: '1000 شخص', random: 'يختارون عشوائياً', need: ['عتبة النجاح', 'من الإجابات الصحيحة'], admitted: ['ينجحون بالحظ،', 'بالاختيار العشوائي'], per: ['من كل 1000 شخص', 'من كل 1000 شخص'], less: 'أقل من', tf: 'صحيح أو خطأ، 20 سؤالاً:', foot: 'مثال مركّب. القرص الممتلئ: نجاح بالحظ.' },
    tirage: { l: 'ar', title: 'جاران وورقتان', header: '20 سؤالاً تُسحب عشوائياً من البنك', alt: 'لوحتان مضيئتان جنباً إلى جنب، في كل واحدة عشرون حلقة. تحيط عدسة بإطار بكل سؤال مشترك بين الورقتين. بنك من 20 سؤالاً: 20 مشتركاً. من 40: 10. من 80: 5. من 400: 1. وهذا متوسط. مثال مركّب.', a: 'الورقة أ', b: 'الورقة ب', shared: ['من 20 سؤالاً', 'من 20 سؤالاً'], avg: 'مشترك في المتوسط', foot: 'مثال مركّب. حلقة داخل عدسة: سؤال مشترك.' },
    coupure: { l: 'ar', title: 'ثماني دقائق بلا شبكة', header: '40 سؤالاً في 60 دقيقة، وانقطاع عند الدقيقة 24', alt: 'قضيب نحاسي يمثل 60 دقيقة، تنقصه قطعة بين الدقيقتين 24 و32. وفوقه حلقات هي الإجابات المقدَّمة. وتحته ورقة الأسئلة الأربعين في النهاية. الإرسال في النهاية: 20 إجابة. صفحة بصفحة: 30. عند كل إجابة: 37. على الجهاز أيضاً: 40. مثال مركّب.', way: { fin: 'كل شيء يُرسل في النهاية', page: 'الحفظ صفحة بصفحة', reponse: 'الحفظ عند كل إجابة', appareil: 'الحفظ على الجهاز أيضاً' }, min: 'د', cut: 'انقطاع', leg: { ok: 'محفوظة', no: 'ضائعة', wait: 'في الانتظار' }, sheet: 'الورقة في النهاية', out: 'إجابة من 40', hyp: ['إجابة واحدة كل 1.4 دقيقة.', 'الساعة لا تتوقف أثناء الانقطاع.'], foot: 'مثال مركّب. الحلقة المشطوبة: إجابة ضائعة.' },
    reclamations: { l: 'ar', title: 'ست شكاوى وخمسة أدلة', header: 'ما احتُفظ به يحدّد ما يمكن إثباته', alt: 'علبة فيها خمس عدسات، واحدة لكل شيء محفوظ: نسخ الأسئلة، وأوقات الإجابات، وسجل الاتصال، وورقة التصحيح، والترتيبات الخاصة. وتحتها ست شكاوى، تحمل كل واحدة رقم العدسة التي تحتاجها، والأخيرة تحتاج اثنتين: 1 و4. حين تكون العدسات الخمس في مكانها نجيب عن الشكاوى الست بدليل. مثال مركّب.', name: { version: 'النسخ', heures: 'الأوقات', connexion: 'الاتصال', correction: 'التصحيح', amenagements: 'ترتيبات خاصة' }, claim: { image: ['«صورة السؤال 12', 'لم تظهر»'], neuf: ['«كنت قد أجبت', 'عن السؤال 9»'], minutes: ['«ضاعت مني', 'ثماني دقائق»'], redaction: ['«إجابتي المكتوبة', 'علامتها منخفضة»'], tiers: ['«كان من حقي', 'ثلث وقت إضافي»'], voisin: ['«ورقة جاري', 'كانت أسهل»'] }, ok: 'الدليل:', no: 'ينقص:', out: ['من 6 شكاوى', 'من 6 شكاوى'], with: 'نجيب عنها بدليل', foot: 'مثال مركّب. علامة الاستفهام: بلا دليل.' },
  },
};
