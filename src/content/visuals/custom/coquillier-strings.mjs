// Data, arithmetic and words of the figures of coquillier.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The collection, the readers, the weights, the connection, the recognition model and all counts are
// constructed examples; everything else is arithmetic on them. The figures, the sentences under them, the captions and the check
// script all use the functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
export const nf = (l, v) => { const [a, b] = String(v).split('.'); const g = a.replace(/\B(?=(\d{3})+(?!\d))/g, l === 'fr' ? '\u00a0' : ','); return b ? `${g}${l === 'fr' ? ',' : '.'}${b}` : g; };
export const pc = (l, v) => `${nf(l, v)}${l === 'fr' ? '\u00a0' : ''}%`;
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; const f = nf('ar', n); return !Number.isInteger(n) || n === 0 ? `${f} ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${f} ${few}` : r >= 11 ? `${f} ${many}` : `${f} ${sg}`; };
const N = '\u00a0'; const rd = (v, d = 1) => Math.round(v * 10 ** d + 1e-9) / 10 ** d;
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':'); const sep = (l) => (l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. how fine to scan ───────────────────────────────────────────────────
// an A4 page in inches, a small printed letter in millimetres, 3 bytes for a pixel in colour
export const DPI = [100, 150, 200, 300, 400, 600]; export const FI_OPT = DPI.map(String); export const FI_DEF = '300'; export const A4 = [8.27, 11.69]; export const MM = 1.6; export const BYTES = 3;
export const finesse = (k) => { const d = +k; const [w, h] = A4.map((x) => Math.round(rd(x * d, 4))); return { d, w, h, mp: rd((w * h) / 1e6), mb: rd((w * h * BYTES) / 1e6), px: rd((MM / 25.4) * d) }; };
export const LOOK = {
  fr: { 100: 'une tache, l’accent et le corps se touchent', 150: 'on devine un « é », sans en être sûr', 200: 'on lit la lettre, ses bords restent en escalier', 300: 'la lettre et son accent sont nets', 400: 'les courbes sont lisses', 600: 'chaque détail du contour est là, et le fichier pèse quatre fois celui de 300' },
  en: { 100: 'a stain, the hole of the letter is almost closed', 150: 'you guess an “e”, without being sure', 200: 'you read the letter, its edges are still stairs', 300: 'the letter and its opening are clear', 400: 'the curves are smooth', 600: 'every detail of the outline is there, and the file weighs four times the one at 300' },
  ar: { 100: 'بقعة، والنقاط الثلاث ملتصقة', 150: 'نخمّن أنها ثاء، من غير يقين', 200: 'نقرأ الحرف، وحوافّه ما زالت كالدَّرَج', 300: 'الحرف ونقاطه الثلاث واضحة', 400: 'المنحنيات ملساء', 600: 'كل تفاصيل الحرف حاضرة، والملف يزن أربعة أضعاف ملف 300' },
};
const fiSay = (l) => (k) => { const q = finesse(k); const f = (v) => nf(l, v);
  if (l === 'fr') return `${q.d} points par pouce. Une page A4 donne ${f(q.w)} × ${f(q.h)} pixels, soit ${f(q.mp)} ${s2(l, q.mp, 'mégapixel', 'mégapixels')} et ${f(q.mb)} Mo en couleur, avant compression. Une lettre haute de ${f(MM)} mm occupe ${f(q.px)} pixels de haut : ${LOOK.fr[k]}. Calcul sur une page A4, lettre construite pour l’exemple.`;
  if (l === 'en') return `${q.d} dots per inch. An A4 page gives ${f(q.w)} × ${f(q.h)} pixels, so ${f(q.mp)} ${s2(l, q.mp, 'megapixel', 'megapixels')} and ${f(q.mb)} MB in colour, before compression. A letter ${f(MM)} mm high is ${f(q.px)} pixels high: ${LOOK.en[k]}. Computed on an A4 page, letter constructed for the example.`;
  return `الدقة ${q.d} نقطة في البوصة. صفحة A4 تعطي ${f(q.w)} × ${f(q.h)} بكسل، أي ${f(q.mp)} ميغابكسل و${f(q.mb)} ميغابايت بالألوان قبل الضغط. وحرف ارتفاعه ${f(MM)} مم يشغل ${f(q.px)} بكسل من الارتفاع: ${LOOK.ar[k]}. حساب على صفحة A4، والحرف مركّب للمثال.`; };

// ── 2. one question, twelve documents ─────────────────────────────────────
export const TI_OPT = ['titre', 'sujets', 'texte', 'variantes', 'langues']; export const TI_DEF = { titre: true, sujets: false, texte: false, variantes: false, langues: false };
// a document is found when one of its lists is entirely ticked; an empty list: found whatever is ticked
export const DOCS = [
  ['notice', [[]]], ['memoire', [['titre'], ['texte']]], ['album', [['titre']]], ['cours', [['texte']]],
  ['rapport', [['texte']]], ['photo', [['sujets']]], ['plan', [['sujets']]], ['traite', [['sujets'], ['texte']]],
  ['brochure', [['texte', 'variantes']]], ['lettre', [['titre', 'variantes']]], ['registre', [['sujets', 'langues']]], ['manuscrit', [['sujets', 'langues']]],
];
export const NDOC = DOCS.length;
export const foundBy = (s, need) => need.some((L) => L.every((k) => s[k]));
export const tiroir = (s) => { const on = TI_OPT.filter((k) => s[k]); const ok = DOCS.filter(([, n]) => foundBy(s, n)).map(([k]) => k); const miss = DOCS.map(([k]) => k).filter((k) => !ok.includes(k)); return { on, ok, miss, n: ok.length, left: miss.length }; };
export const ASKED = { fr: '« pressoir à olives »', en: '“olive press”', ar: '«معصرة زيتون»' };
export const LONG = {
  fr: { notice: 'la notice du pressoir', memoire: 'le mémoire sur les pressoirs', album: 'l’album du village', cours: 'le cours, page 84', rapport: 'le rapport, en annexe', photo: 'la photographie d’automne', plan: 'le plan n° 12', traite: 'le traité sur l’olivier', brochure: 'la vieille brochure', lettre: 'la lettre du meunier', registre: 'le registre en arabe', manuscrit: 'le cahier en arabe' },
  en: { notice: 'the leaflet on the press', memoire: 'the thesis on olive presses', album: 'the village album', cours: 'the course, page 84', rapport: 'the report, in an annex', photo: 'the autumn photograph', plan: 'plan no. 12', traite: 'the treatise on olive trees', brochure: 'the old brochure', lettre: 'the miller’s letter', registre: 'the register in Arabic', manuscrit: 'the notebook in Arabic' },
  ar: { notice: 'كتيّب المعصرة', memoire: 'مذكرة معاصر الزيتون', album: 'ألبوم القرية', cours: 'الدرس، في الصفحة 84', rapport: 'التقرير، في الملحق', photo: 'صورة الخريف', plan: 'المخطط رقم 12', traite: 'رسالة في شجر الزيتون', brochure: 'الكرّاس القديم', lettre: 'رسالة صاحب المعصرة', registre: 'السجل المكتوب بالفرنسية', manuscrit: 'الدفتر المكتوب بالفرنسية' },
};
const WHY = {
  fr: { titre: 'son titre n’a pas été saisi', texte: 'ses pages n’ont pas été lues par la machine', sujets: 'personne n’a noté de quoi il parle', variantes: 'le mot y est écrit autrement', langues: 'son mot sujet, en arabe, n’est lié à aucun mot français' },
  en: { titre: 'its title has not been typed', texte: 'its pages have not been read by the machine', sujets: 'nobody noted what it is about', variantes: 'the word is spelled another way in it', langues: 'its subject word, in Arabic, is linked to no other language' },
  ar: { titre: 'لم يُكتب عنوانه', texte: 'لم تقرأ الآلة صفحاته', sujets: 'لم يسجّل أحد موضوعه', variantes: 'الكلمة مكتوبة فيه بإملاء آخر', langues: 'كلمة موضوعه بالفرنسية، ولا رابط بينها وبين العربية' },
};
// the first thing that is still missing for a document
export const why = (s, k) => { const need = DOCS.find(([d]) => d === k)[1][0]; return need.find((x) => !s[x]); };
const docAr = (n) => arN(n, 'وثيقة', 'وثيقة واحدة', 'وثيقتان', 'وثائق', 'وثيقة');
const idle = (s) => [s.variantes && !s.titre && !s.texte && 'v', s.langues && !s.sujets && 'l'].filter(Boolean);
const IDLE = {
  fr: { v: 'Rapprocher les écritures n’ajoute rien : aucun titre saisi, aucun texte lu. ', l: 'Lier les langues n’ajoute rien : aucun mot sujet. ' },
  en: { v: 'Bringing spellings together adds nothing: no title typed, no text read. ', l: 'Linking languages adds nothing: no subject words. ' },
  ar: { v: 'جمع الإملاءات لا يضيف شيئاً: لا عنوان مكتوب ولا نص مقروء. ', l: 'ربط اللغتين لا يضيف شيئاً: لا كلمات للموضوع. ' },
};
const JOB = {
  fr: { titre: 'titres', sujets: 'mots sujets', texte: 'texte lu', variantes: 'écritures rapprochées', langues: 'langues liées' },
  en: { titre: 'titles', sujets: 'subject words', texte: 'text read', variantes: 'spellings together', langues: 'languages linked' },
  ar: { titre: 'العناوين', sujets: 'كلمات الموضوع', texte: 'قراءة النص', variantes: 'جمع الإملاء', langues: 'ربط اللغتين' },
};
const tiSay = (l) => (s) => { const q = tiroir(s); const n = q.on.length; const m = TI_OPT.length; const x = q.miss[q.miss.length > 4 ? 3 : 0]; const z = idle(s).map((k) => IDLE[l][k]).join('');
  const w = n && n < m ? ` (${q.on.map((k) => JOB[l][k]).join(sep(l))})` : '';
  if (l === 'fr') return `${n} ${s2(l, n, 'travail coché', 'travaux cochés')} sur ${m}${w}. La question ${ASKED.fr} trouve ${q.n} ${s2(l, q.n, 'document', 'documents')} sur ${NDOC}. ${q.left ? `${s2(l, q.left, 'Reste', 'Restent')} dans le tiroir : ${q.left}. Par exemple, ${LONG.fr[x]} : ${WHY.fr[why(s, x)]}. ` : 'Plus rien ne reste dans le tiroir : 0. '}${z}${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'job', 'jobs')} ticked out of ${m}${w}. The question ${ASKED.en} finds ${q.n} ${s2(l, q.n, 'document', 'documents')} out of ${NDOC}. ${q.left ? `Still in the drawer: ${q.left}. For example, ${LONG.en[x]}: ${WHY.en[why(s, x)]}. ` : 'Nothing is left in the drawer: 0. '}${z}${EX.en}`;
  return `الأعمال المؤشَّرة: ${n} من ${m}${w}. السؤال ${ASKED.ar} يجد ${docAr(q.n).replace('وثيقتان', 'وثيقتين')} من ${NDOC}. ${q.left ? `ما بقي في الدرج: ${q.left}. مثلاً، ${LONG.ar[x]}: ${WHY.ar[why(s, x)]}. ` : 'لم يبق شيء في الدرج: 0. '}${z}${EX.ar}`; };

// ── 3. text recognition that is nearly right ──────────────────────────────
export const ACC = [90, 92, 94, 95, 96, 97, 98, 99, 99.5, 99.9]; export const PL = { min: 0, max: ACC.length - 1, step: 1, def: 3 }; export const SIGNS = 2000; export const LET = 6; export const OCC = 100;
export const plateau = (i) => { const a = ACC[i]; const ok = Math.round(OCC * (a / 100) ** LET); return { a, err: Math.round(SIGNS * (1 - a / 100)), ok, miss: OCC - ok }; };
const errAr = (n) => arN(n, 'خطأ', 'خطأ واحد', 'خطآن', 'أخطاء', 'خطأً'); const timesAr = (n) => arN(n, 'مرة', 'مرة واحدة', 'مرتان', 'مرات', 'مرة');
const plSay = (l) => (i) => { const q = plateau(i); const f = (v) => nf(l, v);
  if (l === 'fr') return `${pc(l, q.a)} des caractères lus juste. Sur une page de ${f(SIGNS)} caractères : ${q.err} erreurs. Un mot de ${LET} lettres, écrit ${OCC} fois dans la collection, est trouvé ${q.ok} fois et manqué ${q.miss} fois. ${EX.fr} Les erreurs y tombent au hasard ; sur du vrai papier, elles peuvent se regrouper.`;
  if (l === 'en') return `${pc(l, q.a)} of the characters read correctly. On a page of ${f(SIGNS)} characters: ${q.err} errors. A word of ${LET} letters, written ${OCC} times in the collection, is found ${q.ok} times and missed ${q.miss} ${s2(l, q.miss, 'time', 'times')}. ${EX.en} The errors fall at random in it; on real paper, they can gather.`;
  return `${pc(l, q.a)} من الأحرف مقروءة قراءة صحيحة. في صفحة من ${f(SIGNS)} حرف: ${errAr(q.err)}. كلمة من ${LET} أحرف، مكتوبة ${OCC} مرة في المجموعة، تُوجد ${timesAr(q.ok)} وتضيع ${timesAr(q.miss)}. ${EX.ar} الأخطاء فيه موزّعة عشوائياً، أما على الورق الحقيقي فقد تتجمّع.`; };

// ── 4. a book on a weak connection ────────────────────────────────────────
export const PG = [1, 5, 10, 20, 50, 100, 240]; export const MA = { min: 0, max: PG.length - 1, step: 1, def: 2 }; export const BOOK = 240; export const HEAVY = 0.75; export const LIGHT = 0.12; export const MBIT = 2; export const SPEED = MBIT / 8; export const WHOLE = BOOK * HEAVY; export const WAIT = WHOLE / SPEED;
export const maree = (i) => { const n = PG[i]; const mb = rd(n * LIGHT, 2); const t = mb / SPEED; return { n, mb, t: t < 10 ? rd(t) : Math.round(t) }; };
const secAr = (n) => arN(n, 'ثانية', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية'); export const pagesAr = (n) => arN(n, 'صفحة', 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة');
const maSay = (l) => (i) => { const q = maree(i); const f = (v) => nf(l, v);
  if (l === 'fr') return `${q.n} ${s2(l, q.n, 'page ouverte', 'pages ouvertes')} sur ${BOOK}. Page par page : ${f(q.mb)} Mo, ${f(q.t)} ${s2(l, q.t, 'seconde', 'secondes')} de transfert. Fichier entier : ${WHOLE} Mo, ${WAIT} secondes, soit ${WAIT / 60} minutes, quel que soit le nombre de pages lues. Connexion de l’exemple : ${MBIT} Mbit/s. ${EX.fr}`;
  if (l === 'en') return `${q.n} ${s2(l, q.n, 'page', 'pages')} opened out of ${BOOK}. Page by page: ${f(q.mb)} MB, ${f(q.t)} seconds of transfer. Whole file: ${WHOLE} MB, ${WAIT} seconds, that is ${WAIT / 60} minutes, whatever the number of pages read. Connection in the example: ${MBIT} Mbit/s. ${EX.en}`;
  return `الصفحات المفتوحة: ${q.n} من ${BOOK}. صفحة بعد صفحة: ${f(q.mb)} ميغابايت، والنقل ${secAr(q.t)}. الملف كاملاً: ${WHOLE} ميغابايت، ${secAr(WAIT)}، أي ${WAIT / 60} دقيقة، مهما كان عدد الصفحات المقروءة. الاتصال في المثال: ${MBIT} ميغابت في الثانية. ${EX.ar}`; };

// ── 5. who may open what ──────────────────────────────────────────────────
export const DOORS = ['fiche', 'extrait', 'chercher', 'place', 'maison', 'copie'];
export const PO_OPT = ['maison', 'these', 'licence', 'inconnu']; export const PO_DEF = 'these';
export const OPEN = { maison: DOORS, these: ['fiche', 'extrait'], licence: ['fiche', 'extrait', 'chercher', 'place', 'maison'], inconnu: ['fiche'] };
export const portes = (k) => ({ open: OPEN[k], n: OPEN[k].length, shut: DOORS.filter((d) => !OPEN[k].includes(d)) });
export const DN = {
  fr: { fiche: 'Voir la fiche', extrait: 'Voir un extrait', chercher: 'Chercher dedans', place: 'Lire sur place', maison: 'Lire de chez soi', copie: 'Télécharger' },
  en: { fiche: 'See the record', extrait: 'See an extract', chercher: 'Search inside', place: 'Read on site', maison: 'Read from home', copie: 'Download' },
  ar: { fiche: 'رؤية البطاقة', extrait: 'رؤية مقتطف', chercher: 'البحث في الداخل', place: 'القراءة في المكان', maison: 'القراءة من البيت', copie: 'التنزيل' },
};
export const PW = {
  fr: { maison: { nom: 'Œuvre de l’institution', note: ['Accord : signé par la direction', 'Date : 12 mars 2026', 'Jusqu’à : sans limite écrite'], next: 'Tout est ouvert parce que l’accord le dit.' }, these: { nom: 'Thèse à accès limité', note: ['Accord : signé par qui l’a écrite', 'Date : 3 juin 2026', 'Jusqu’au 1er juin 2028'], next: 'À cette date, les autres portes s’ouvrent.' }, licence: { nom: 'Livre sous licence', note: ['Accord : licence de l’éditeur', 'Lecteurs en même temps : 3', 'Jusqu’au 31 décembre 2027'], next: 'La quatrième personne attend son tour.' }, inconnu: { nom: 'Droits inconnus', note: ['Accord : à demander', 'Question posée le 9 mai 2026', 'Réponse : pas encore'], next: 'La fiche seule, tant que personne n’a répondu.' } },
  en: { maison: { nom: 'Work of the institution', note: ['Permission: signed by the head', 'Date: 12 March 2026', 'Until: no limit written'], next: 'All is open because the permission says so.' }, these: { nom: 'Thesis with limited access', note: ['Permission: signed by the author', 'Date: 3 June 2026', 'Until 1 June 2028'], next: 'On that date, the other doors open.' }, licence: { nom: 'Book under licence', note: ['Permission: the publisher’s licence', 'Readers at the same time: 3', 'Until 31 December 2027'], next: 'The fourth reader waits for a turn.' }, inconnu: { nom: 'Rights unknown', note: ['Permission: to be asked for', 'Question sent on 9 May 2026', 'Answer: not yet'], next: 'The record only, until somebody has answered.' } },
  ar: { maison: { nom: 'عمل تملكه المؤسسة', note: ['الإذن: موقَّع من الإدارة', 'التاريخ: 12 مارس 2026', 'المدة: بلا حدّ مكتوب'], next: 'كل شيء مفتوح لأن الإذن يقول ذلك.' }, these: { nom: 'أطروحة محدودة الوصول', note: ['الإذن: موقَّع من صاحبها', 'التاريخ: 3 جوان 2026', 'إلى غاية 1 جوان 2028'], next: 'في ذلك اليوم تُفتح الأبواب الأخرى.' }, licence: { nom: 'كتاب برخصة', note: ['الإذن: رخصة الناشر', 'عدد القرّاء في آن واحد: 3', 'إلى غاية 31 ديسمبر 2027'], next: 'القارئ الرابع ينتظر دوره.' }, inconnu: { nom: 'حقوق مجهولة', note: ['الإذن: يجب طلبه', 'أُرسل السؤال في 9 ماي 2026', 'الجواب: لم يصل بعد'], next: 'البطاقة وحدها، إلى أن يجيب أحد.' } },
};
const doorAr = (n) => arN(n, 'باب', 'باب واحد', 'بابان', 'أبواب', 'باباً');
const poSay = (l) => (k) => { const q = portes(k); const w = PW[l][k]; const m = DOORS.length; const nm = (L) => L.map((d) => DN[l][d].toLowerCase()).join(sep(l)); const note = w.note.map((x) => (l === 'ar' ? x : x[0].toLowerCase() + x.slice(1))).join(semi(l));
  if (l === 'fr') return `${w.nom} : ${q.n} ${s2(l, q.n, 'porte ouverte', 'portes ouvertes')} sur ${m}. ${q.shut.length ? `${s2(l, q.shut.length, 'Fermée', 'Fermées')} : ${nm(q.shut)}` : 'Aucune n’est fermée'}. À écrire dans la fiche : ${note}. ${w.next} ${EX.fr} Les vraies règles viennent de l’accord que vous avez reçu.`;
  if (l === 'en') return `${w.nom}: ${q.n} ${s2(l, q.n, 'door', 'doors')} open out of ${m}. ${q.shut.length ? `Closed: ${nm(q.shut)}` : 'None is closed'}. To write in the record: ${note}. ${w.next} ${EX.en} The real rules come from the permission you received.`;
  return `${w.nom}: ${doorAr(q.n)} من ${m} ${q.n === 1 ? 'مفتوح' : q.n === 2 ? 'مفتوحان' : 'مفتوحة'}. ${q.shut.length ? `المغلق: ${nm(q.shut)}` : 'لا باب مغلق'}. ما يُكتب في البطاقة: ${note}. ${w.next} ${EX.ar} أما القواعد الحقيقية فتأتي من الإذن الذي وصلك.`; };

const CONTROLS0 = {
  fr: {
    finesse: { label: 'Points par pouce', say: fiSay('fr') },
    tiroir: { label: 'Le travail fait sur la collection', options: { titre: 'Titre et auteur saisis', sujets: 'Mots sujets d’une liste commune', texte: 'Texte des pages lu', variantes: 'Écritures rapprochées', langues: 'Arabe et français liés' }, say: tiSay('fr') },
    plateau: { label: 'Caractères lus juste', format: (v) => pc('fr', ACC[v]), say: plSay('fr') },
    maree: { label: 'Pages vraiment ouvertes', format: (v) => String(PG[v]), say: maSay('fr') },
    portes: { label: 'Le document', options: Object.fromEntries(PO_OPT.map((k) => [k, PW.fr[k].nom])), say: poSay('fr') },
  },
  en: {
    finesse: { label: 'Dots per inch', say: fiSay('en') },
    tiroir: { label: 'Work done on the collection', options: { titre: 'Title and author typed', sujets: 'Subject words from one list', texte: 'Text of the pages read', variantes: 'Spellings brought together', langues: 'Languages linked' }, say: tiSay('en') },
    plateau: { label: 'Characters read correctly', format: (v) => pc('en', ACC[v]), say: plSay('en') },
    maree: { label: 'Pages really opened', format: (v) => String(PG[v]), say: maSay('en') },
    portes: { label: 'The document', options: Object.fromEntries(PO_OPT.map((k) => [k, PW.en[k].nom])), say: poSay('en') },
  },
  ar: {
    finesse: { label: 'نقطة في البوصة', say: fiSay('ar') },
    tiroir: { label: 'العمل المنجز على المجموعة', options: { titre: 'كتابة العنوان والمؤلف', sujets: 'كلمات الموضوع من قائمة واحدة', texte: 'قراءة نص الصفحات', variantes: 'جمع صور الإملاء', langues: 'ربط العربية بالفرنسية' }, say: tiSay('ar') },
    plateau: { label: 'الأحرف المقروءة قراءة صحيحة', format: (v) => pc('ar', ACC[v]), say: plSay('ar') },
    maree: { label: 'الصفحات المفتوحة فعلاً', format: (v) => String(PG[v]), say: maSay('ar') },
    portes: { label: 'الوثيقة', options: Object.fromEntries(PO_OPT.map((k) => [k, PW.ar[k].nom])), say: poSay('ar') },
  },
};
export const CONTROLS = { ...CONTROLS0, fr: typo(CONTROLS0.fr) };

// ── lists used by the captions and the descriptions ───────────────────────
export const listFinesse = (l) => FI_OPT.map((k) => { const q = finesse(k); return `${q.d}${col(l)} ${nf(l, q.w)} × ${nf(l, q.h)} / ${nf(l, q.mb)} / ${nf(l, q.px)}`; }).join(semi(l));
export const listTiroir = (l) => TI_OPT.map((k) => `${CONTROLS[l].tiroir.options[k]}${col(l)} ${tiroir({ [k]: true }).n}`).join(semi(l));
export const listPlateau = (l) => ACC.map((a, i) => { const q = plateau(i); return `${pc(l, a)}${col(l)} ${q.err} / ${q.ok}`; }).join(semi(l));
export const listMaree = (l) => PG.map((n, i) => { const q = maree(i); return `${n}${col(l)} ${nf(l, q.mb)} / ${nf(l, q.t)}`; }).join(semi(l));
export const listPortes = (l) => PO_OPT.map((k) => `${PW[l][k].nom}${col(l)} ${portes(k).n}`).join(semi(l));

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Numériser, décrire, retrouver · 2027', title: ['Créer une', 'bibliothèque', 'numérique'], titleSize: 96, subtitle: ['Scanner se voit.', 'Décrire fait la bibliothèque.'], label: ['Quoi ?', 'Où ?', 'Quand ?', 'Qui ?'] },
    finesse: { l: 'fr', title: 'À quelle finesse numériser ?', header: 'Un carreau = un pixel du scanner', alt: `Sous une loupe de laiton, un coquillage minuscule et une lettre « é » haute de ${nf('fr', MM)} mm, dessinés avec les pixels que donne chaque résolution. Points par pouce, puis pixels d’une page A4 / Mo en couleur avant compression / hauteur de la lettre en pixels : ${listFinesse('fr')}. Calcul, lettre construite pour l’exemple.`, glyph: 'é', dpi: 'points par pouce', mm: `${nf('fr', MM)} mm`, px: 'pixels de haut', page: 'La page A4', pix: 'pixels', w: 'Son poids, en couleur, avant compression', mb: 'Mo', foot: 'Calcul. Essayez sur vos dix pires pages.' },
    tiroir: { l: 'fr', title: 'Une question, douze documents', header: 'On demande : « pressoir à olives »', alt: `Un tiroir de cabinet garni de feutre, douze coquillages dans douze cases. Un document trouvé est debout avec son étiquette, un document introuvable est retourné sur du coton, avec un point d’interrogation. Documents trouvés sur ${NDOC} avec un seul travail coché : ${listTiroir('fr')}. Les cinq ensemble : ${NDOC}. Exemple construit.`, need: 'il faut', doc: { notice: ['Notice', 'du pressoir'], memoire: ['Mémoire', 'pressoirs'], album: ['Album', 'du village'], cours: ['Cours,', 'page 84'], rapport: ['Rapport,', 'annexe'], photo: ['Photo', 'd’automne'], plan: ['Plan', 'n° 12'], traite: ['Traité', 'de l’olivier'], brochure: ['Vieille', 'brochure'], lettre: ['Lettre', 'du meunier'], registre: ['Registre', 'en arabe'], manuscrit: ['Cahier', 'en arabe'] }, lack: { memoire: 'titre ou texte', album: 'titre', cours: 'texte lu', rapport: 'texte lu', photo: 'mot sujet', plan: 'mot sujet', traite: 'sujet ou texte', brochure: 'texte, écriture', lettre: 'titre, écriture', registre: 'sujet, langue', manuscrit: 'sujet, langue' }, found: ['document trouvé', 'documents trouvés'], jobs: ['travail coché', 'travaux cochés'], foot: 'Exemple construit. Aucune case ne suffit seule.' },
    plateau: { l: 'fr', title: 'Lu « presque juste »', header: `Un mot de ${LET} lettres, écrit ${OCC} fois`, alt: `Un plateau de ${OCC} petits coquillages : entiers, les passages trouvés ; creux et fendus, les passages manqués. À côté, une page de ${nf('fr', SIGNS)} caractères et ses erreurs. Caractères lus juste, puis erreurs par page / passages trouvés sur ${OCC} : ${listPlateau('fr')}. Exemple construit, erreurs au hasard.`, right: 'lus juste', ok: ['passage trouvé', 'passages trouvés'], miss: ['manqué', 'manqués'], page: `Une page, ${nf('fr', SIGNS)} caractères`, err: ['erreur par page', 'erreurs par page'], foot: 'Exemple construit, erreurs au hasard.' },
    maree: { l: 'fr', title: 'Le livre sur une connexion faible', header: `${BOOK} pages, ${MBIT} Mbit/s`, alt: `Deux vagues sur le sable mouillé, à la même échelle : celle du fichier entier va toujours jusqu’à ${WHOLE} Mo, celle des pages préparées suit le nombre de pages ouvertes. Pages ouvertes, puis Mo / secondes : ${listMaree('fr')}. Fichier entier : ${WHOLE} Mo, ${WAIT} secondes. Exemple construit.`, whole: 'Le fichier entier', part: 'Page par page', mb: 'Mo', s: ['seconde', 'secondes'], min: `soit ${WAIT / 60} minutes, toujours`, open: ['page ouverte', 'pages ouvertes'], of: `sur ${BOOK}`, tiny: 'un coquillage = une page', foot: 'Exemple construit. Écrivez le poids près du bouton.' },
    portes: { l: 'fr', title: 'Qui peut ouvrir quoi ?', header: 'Six portes, décidées document par document', alt: `Le devant d’un cabinet à six petits tiroirs. Un tiroir ouvert montre un coquillage sur le feutre, un tiroir fermé porte un cadenas et le mot « fermé ». Portes ouvertes sur ${DOORS.length} : ${listPortes('fr')}. Exemple construit.`, shut: 'fermé', on: 'ouvert', open: ['porte ouverte', 'portes ouvertes'], rec: 'À écrire dans la fiche', foot: 'Exemple construit. L’accord reçu décide.' },
  },
  en: {
    cover: { eyebrow: 'Digitise, describe, find again · 2027', title: ['Create', 'a digital', 'library'], titleSize: 108, subtitle: ['Scanning is what people see.', 'Describing makes the library.'], label: ['What?', 'Where?', 'When?', 'Who?'] },
    finesse: { l: 'en', title: 'How fine should you scan?', header: 'One square = one pixel of the scanner', alt: `Under a brass loupe, a tiny shell and a letter “e” ${nf('en', MM)} mm high, drawn with the pixels each resolution gives. Dots per inch, then pixels of an A4 page / MB in colour before compression / height of the letter in pixels: ${listFinesse('en')}. Computed, letter constructed for the example.`, glyph: 'e', dpi: 'dots per inch', mm: `${nf('en', MM)} mm`, px: 'pixels high', page: 'The A4 page', pix: 'pixels', w: 'Its weight, in colour, before compression', mb: 'MB', foot: 'Computed. Try it on your ten worst pages.' },
    tiroir: { l: 'en', title: 'One question, twelve documents', header: 'The reader asks: “olive press”', alt: `A cabinet drawer lined with felt, twelve shells in twelve compartments. A document that is found stands up with its label, a document that cannot be found lies face down on cotton, with a question mark. Documents found out of ${NDOC} with one single job ticked: ${listTiroir('en')}. All five together: ${NDOC}. Constructed example.`, need: 'needs', doc: { notice: ['Leaflet on', 'the press'], memoire: ['Thesis on', 'presses'], album: ['Village', 'album'], cours: ['Course,', 'page 84'], rapport: ['Report,', 'annex'], photo: ['Autumn', 'photograph'], plan: ['Plan', 'no. 12'], traite: ['Treatise on', 'olive trees'], brochure: ['Old', 'brochure'], lettre: ['Miller’s', 'letter'], registre: ['Register', 'in Arabic'], manuscrit: ['Notebook', 'in Arabic'] }, lack: { memoire: 'title or text', album: 'title', cours: 'text read', rapport: 'text read', photo: 'subject word', plan: 'subject word', traite: 'subject or text', brochure: 'text, spelling', lettre: 'title, spelling', registre: 'subject, link', manuscrit: 'subject, link' }, found: ['document found', 'documents found'], jobs: ['job ticked', 'jobs ticked'], foot: 'Constructed example. No single box is enough.' },
    plateau: { l: 'en', title: 'Read “almost right”', header: `A word of ${LET} letters, written ${OCC} times`, alt: `A tray of ${OCC} small shells: whole, the passages found; hollow and cracked, the passages missed. Beside it, a page of ${nf('en', SIGNS)} characters and its errors. Characters read correctly, then errors per page / passages found out of ${OCC}: ${listPlateau('en')}. Constructed example, errors at random.`, right: 'read correctly', ok: ['passage found', 'passages found'], miss: ['missed', 'missed'], page: `One page, ${nf('en', SIGNS)} characters`, err: ['error per page', 'errors per page'], foot: 'Constructed example, errors at random.' },
    maree: { l: 'en', title: 'The book on a weak connection', header: `${BOOK} pages, ${MBIT} Mbit/s`, alt: `Two waves on wet sand, on the same scale: the one of the whole file always reaches ${WHOLE} MB, the one of the prepared pages follows the number of pages opened. Pages opened, then MB / seconds: ${listMaree('en')}. Whole file: ${WHOLE} MB, ${WAIT} seconds. Constructed example.`, whole: 'The whole file', part: 'Page by page', mb: 'MB', s: ['seconds', 'seconds'], min: `that is ${WAIT / 60} minutes, always`, open: ['page opened', 'pages opened'], of: `out of ${BOOK}`, tiny: 'one shell = one page', foot: 'Constructed example. Write the weight by the button.' },
    portes: { l: 'en', title: 'Who may open what?', header: 'Six doors, decided document by document', alt: `The front of a cabinet with six small drawers. An open drawer shows a shell on the felt, a closed drawer carries a padlock and the word “closed”. Doors open out of ${DOORS.length}: ${listPortes('en')}. Constructed example.`, shut: 'closed', on: 'open', open: ['door open', 'doors open'], rec: 'To write in the record', foot: 'Constructed example. The permission decides.' },
  },
  ar: {
    cover: { eyebrow: 'رقمنة ووصف وبحث · 2027', title: ['إنشاء', 'مكتبة رقمية'], titleSize: 118, subtitle: ['المسح يراه الجميع.', 'والوصف هو الذي يصنع المكتبة.'], label: ['ماذا؟', 'أين؟', 'متى؟', 'من؟'] },
    finesse: { l: 'ar', title: 'بأي دقة نمسح؟', header: 'المربع الواحد بكسل واحد من الماسح', alt: `تحت عدسة من نحاس صدفة صغيرة جداً وحرف الثاء بارتفاع ${MM} مم، مرسومان بالبكسلات التي تعطيها كل دقة. نقطة في البوصة، ثم بكسلات صفحة A4 / ميغابايت بالألوان قبل الضغط / ارتفاع الحرف بالبكسل: ${listFinesse('ar')}. حساب، والحرف مركّب للمثال.`, glyph: 'ث', dpi: 'نقطة في البوصة', mm: `${MM} مم`, px: 'بكسل ارتفاعاً', page: 'صفحة A4', pix: 'بكسل', w: 'وزنها بالألوان قبل الضغط', mb: 'ميغابايت', foot: 'حساب. جرّب على أسوأ عشر صفحات عندك.' },
    tiroir: { l: 'ar', title: 'سؤال واحد واثنتا عشرة وثيقة', header: 'يسأل القارئ: «معصرة زيتون»', alt: `دُرج خزانة مبطّن باللبّاد، فيه اثنتا عشرة صدفة في اثنتي عشرة خانة. الوثيقة التي نجدها قائمة ومعها بطاقتها، والوثيقة التي لا نجدها مقلوبة على القطن وعليها علامة استفهام. الوثائق الموجودة من ${NDOC} حين يُؤشَّر عمل واحد فقط: ${listTiroir('ar')}. والأعمال الخمسة معاً: ${NDOC}. مثال مركّب.`, need: 'يلزمها', doc: { notice: ['كتيّب', 'المعصرة'], memoire: ['مذكرة', 'المعاصر'], album: ['ألبوم', 'القرية'], cours: ['درس،', 'الصفحة 84'], rapport: ['تقرير،', 'ملحق'], photo: ['صورة', 'الخريف'], plan: ['المخطط', 'رقم 12'], traite: ['رسالة في', 'شجر الزيتون'], brochure: ['كرّاس', 'قديم'], lettre: ['رسالة', 'صاحب المعصرة'], registre: ['سجل', 'بالفرنسية'], manuscrit: ['دفتر', 'بالفرنسية'] }, lack: { memoire: 'عنوان أو نص', album: 'عنوان', cours: 'نص مقروء', rapport: 'نص مقروء', photo: 'كلمة موضوع', plan: 'كلمة موضوع', traite: 'موضوع أو نص', brochure: 'نص وإملاء', lettre: 'عنوان وإملاء', registre: 'موضوع ولغة', manuscrit: 'موضوع ولغة' }, found: ['وثيقة موجودة', 'وثائق موجودة'], jobs: ['عمل مؤشَّر', 'أعمال مؤشَّرة'], foot: 'مثال مركّب. لا يكفي أي عمل وحده.' },
    plateau: { l: 'ar', title: 'مقروء «تقريباً»', header: `كلمة من ${LET} أحرف، مكتوبة ${OCC} مرة`, alt: `صينية فيها ${OCC} صدفة صغيرة: السليمة هي المواضع التي وُجدت، والمجوّفة المشقوقة هي المواضع الضائعة. وبجانبها صفحة من ${nf('ar', SIGNS)} حرف وأخطاؤها. الأحرف المقروءة قراءة صحيحة، ثم الأخطاء في الصفحة / المواضع الموجودة من ${OCC}: ${listPlateau('ar')}. مثال مركّب، والأخطاء عشوائية.`, right: 'قراءة صحيحة', ok: ['موضعاً موجوداً', 'موضعاً موجوداً'], miss: ['ضائع', 'ضائعة'], page: `صفحة واحدة، ${nf('ar', SIGNS)} حرف`, err: ['خطأ في الصفحة', 'أخطاء في الصفحة'], foot: 'مثال مركّب، والأخطاء عشوائية.' },
    maree: { l: 'ar', title: 'الكتاب على اتصال ضعيف', header: `${BOOK} صفحة، ${MBIT} ميغابت في الثانية`, alt: `موجتان على رمل مبلّل بالمقياس نفسه: موجة الملف الكامل تصل دائماً إلى ${WHOLE} ميغابايت، وموجة الصفحات المحضَّرة تتبع عدد الصفحات المفتوحة. الصفحات المفتوحة، ثم ميغابايت / ثوانٍ: ${listMaree('ar')}. الملف الكامل: ${WHOLE} ميغابايت، ${WAIT} ثانية. مثال مركّب.`, whole: 'الملف كاملاً', part: 'صفحة بعد صفحة', mb: 'ميغابايت', s: ['ثانية', 'ثانية'], min: `أي ${WAIT / 60} دقيقة، دائماً`, open: ['صفحة مفتوحة', 'صفحات مفتوحة'], of: `من ${BOOK}`, tiny: 'الصدفة الواحدة صفحة واحدة', foot: 'مثال مركّب. اكتب الوزن بجانب الزر.' },
    portes: { l: 'ar', title: 'من يفتح ماذا؟', header: 'ستة أبواب، يُقرَّر فيها لكل وثيقة', alt: `واجهة خزانة فيها ستة أدراج صغيرة. الدرج المفتوح يُظهر صدفة على اللبّاد، والدرج المغلق عليه قفل وكلمة «مغلق». الأبواب المفتوحة من ${DOORS.length}: ${listPortes('ar')}. مثال مركّب.`, shut: 'مغلق', on: 'مفتوح', open: ['باب مفتوح', 'أبواب مفتوحة'], rec: 'ما يُكتب في البطاقة', foot: 'مثال مركّب. الإذن الذي وصلك هو الذي يقرر.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
