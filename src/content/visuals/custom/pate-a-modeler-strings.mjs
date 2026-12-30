// Data, arithmetic and words of the figures of pate-a-modeler.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The twenty elements, the suite of activities, the contents and the question with four pictures are
// constructed examples: nothing here is a measure, and no product is described. Only figure 3 reports outside pages, read on 29 December 2026.
// The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// Arabic: small counts in words, then the right form of the noun
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, sg, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const ansAr = (n) => cnt(n, 'لا عنصر', 'عنصر واحد', 'عنصران', 'عناصر', 'عنصراً', 'عنصر', arM);
export const nashAr = (n) => cnt(n, 'لا نشاط', 'نشاط واحد', 'نشاطان', 'أنشطة', 'نشاطاً', 'نشاط', arM);
export const daqAr = (n) => cnt(n, 'لا دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', 'دقيقة', arF);
const fini = (n) => `${n >= 3 && n <= 10 ? 'أُنجزت' : 'أُنجز'} ${nashAr(n)}`;
const daqGen = (n) => (n === 2 ? 'دقيقتين' : daqAr(n));
export const tasAr = (n) => cnt(n, 'لا تسجيل', 'تسجيل واحد', 'تسجيلان', 'تسجيلات', 'تسجيلاً', 'تسجيل', arM);
export const rasAr = (n) => cnt(n, 'لا رسم', 'رسم واحد', 'رسمان', 'رسوم', 'رسماً', 'رسم', arM);
const low = (l, w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1));
const list = (l, L) => L.map((w) => low(l, w)).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ');
export const mille = (l, n) => String(n).replace(/\B(?=(\d{3})+$)/g, l === 'fr' ? N : l === 'en' ? ',' : '');
export const dec = (l, x) => (l === 'fr' ? String(x).replace('.', ',') : String(x));
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
const sum = (L, f) => L.reduce((a, b) => a + f(b), 0);

// ── 1. twenty elements of one application, in the order in which they are met ─────
// 0: no reading needed · 1: short words · 2: sentences or a keyboard · a: an adult for every reader (the size is wrong) · r: reserved for adults
export const LE = ['images', 'mots', 'phrases']; export const LE_DEF = 'images';
export const ELEM = [['commencer', 1], ['bienvenue', 2], ['niveau', 2], ['animal', 0], ['prenom', 2], ['naissance', 'r'], ['menu', 1], ['image', 0], ['consigne', 0], ['reecouter', 0], ['ecrite', 2], ['glisser', 0], ['ouinon', 1], ['erreur', 2], ['croix', 'a'], ['maison', 0], ['parametres', 'r'], ['lien', 'r'], ['achat', 'r'], ['effacer', 'r']].map(([k, n]) => ({ k, n }));
export const etat = (e, i) => (e.n === 'r' ? 'reserve' : e.n === 'a' || e.n > i ? 'adulte' : 'seul');
export const lecteur = (k) => { const i = LE.indexOf(k); const rows = ELEM.map((e) => ({ k: e.k, s: etat(e, i) })); const n = (s) => rows.filter((r) => r.s === s).length; return { k, rows, seul: n('seul'), adulte: n('adulte'), reserve: n('reserve'), premier: rows.find((r) => r.s === 'adulte').k }; };
export const LN = {
  fr: { images: 'Ne lit pas encore', mots: 'Lit des mots courts', phrases: 'Lit des phrases' },
  en: { images: 'Does not read yet', mots: 'Reads short words', phrases: 'Reads sentences' },
  ar: { images: 'لا يقرأ بعد', mots: 'يقرأ كلمات قصيرة', phrases: 'يقرأ جملاً' },
};
export const EN = {
  fr: { commencer: 'Bouton « Commencer »', bienvenue: 'Texte de bienvenue', niveau: '« Choisis ton niveau »', animal: 'Choisir un animal', prenom: 'Taper son prénom', naissance: 'Date de naissance', menu: 'Menu en mots', image: 'Image d’une activité', consigne: 'Consigne parlée', reecouter: 'Bouton « réécouter »', ecrite: 'Consigne sans voix', glisser: 'Glisser une image', ouinon: '« Oui » ou « Non »', erreur: 'Message d’erreur', croix: 'Croix trop petite', maison: 'Image « maison »', parametres: '« Paramètres »', lien: 'Lien vers un site', achat: 'Bouton d’achat', effacer: 'Effacer les progrès' },
  en: { commencer: '“Start” button', bienvenue: 'Welcome text', niveau: '“Choose your level”', animal: 'Pick an animal', prenom: 'Type a first name', naissance: 'Date of birth', menu: 'Menu in words', image: 'Activity picture', consigne: 'Spoken instruction', reecouter: '“Listen again” button', ecrite: 'Text-only instruction', glisser: 'Drag a picture', ouinon: '“Yes” or “No”', erreur: 'Error message', croix: 'Tiny close button', maison: '“Home” picture', parametres: '“Settings”', lien: 'Link to a website', achat: 'Purchase button', effacer: 'Erase the progress' },
  ar: { commencer: 'زر «ابدأ»', bienvenue: 'نص الترحيب', niveau: '«اختر مستواك»', animal: 'اختيار حيوان', prenom: 'كتابة الاسم', naissance: 'تاريخ الميلاد', menu: 'قائمة بالكلمات', image: 'صورة النشاط', consigne: 'تعليمة منطوقة', reecouter: 'زر «أعد الاستماع»', ecrite: 'تعليمة بلا صوت', glisser: 'سحب صورة', ouinon: '«نعم» أو «لا»', erreur: 'رسالة خطأ', croix: 'زر إغلاق صغير جداً', maison: 'صورة «البيت»', parametres: '«الإعدادات»', lien: 'رابط إلى موقع', achat: 'زر الشراء', effacer: 'محو التقدّم' },
};
export const CHANGE = {
  fr: { commencer: 'le bouton « Commencer », qui n’est qu’un mot', bienvenue: 'le texte de bienvenue, qui n’a pas de voix', croix: 'la croix, trop petite pour un doigt' },
  en: { commencer: 'the “Start” button, which is only a word', bienvenue: 'the welcome text, which has no voice', croix: 'the close button, too small for a finger' },
  ar: { commencer: 'زر «ابدأ»، فهو كلمة فقط', bienvenue: 'نص الترحيب، فهو بلا صوت', croix: 'زر الإغلاق، فهو أصغر من الإصبع' },
};
const leSay = (l) => (k) => { const q = lecteur(k); const T = ELEM.length;
  if (l === 'fr') return `Lecteur : ${low(l, LN.fr[k])}. Sur ${T} éléments : ${q.seul} utilisables sans aide, ${q.adulte} ${s2(l, q.adulte, 'qui demande', 'qui demandent')} un adulte, ${q.reserve} à réserver aux adultes. À changer en premier : ${CHANGE.fr[q.premier]}. ${EX.fr}`;
  if (l === 'en') return `Reader: ${low(l, LN.en[k])}. Out of ${T} elements: ${q.seul} usable without help, ${q.adulte} that ${s2(l, q.adulte, 'needs', 'need')} an adult, ${q.reserve} to be reserved for adults. To change first: ${CHANGE.en[q.premier]}. ${EX.en}`;
  return `القارئ: ${LN.ar[k]}. من أصل ${T} عنصراً، ما يُستعمل دون مساعدة: ${ansAr(q.seul)}؛ وما يحتاج إلى شخص بالغ: ${ansAr(q.adulte)}؛ وما يجب أن يبقى للبالغين: ${ansAr(q.reserve)}. أول ما يُغيَّر: ${CHANGE.ar[q.premier]}. ${EX.ar}`; };

// ── 2. the end of the session: two applications, the same suite of activities ─────
export const SE = { min: 5, max: 40, step: 5, def: 15 };
export const SUITE = [3, 4, 2, 5, 3, 4, 6, 3, 4, 5, 4, 3];
export const CUM = SUITE.map((_, i) => sum(SUITE.slice(0, i + 1), (x) => x));
export const seance = (m) => { const a = CUM.filter((c) => c <= m).length; const start = a ? CUM[a - 1] : 0; const fait = m - start; const b = CUM.filter((c) => c <= m + 1).length; return { m, a, coupe: fait > 0 ? 1 : 0, fait, sur: SUITE[a], useA: m, b, useB: CUM[b - 1] }; };
const seSay = (l) => (m) => { const q = seance(m);
  if (l === 'fr') return `${m} minutes choisies. L’application qui coupe à l’heure : ${q.a} ${s2(l, q.a, 'activité finie', 'activités finies')}, ${q.coupe ? `1 activité coupée après ${q.fait} ${s2(l, q.fait, 'minute', 'minutes')} sur ${q.sur}` : 'aucune activité coupée cette fois'}, ${q.useA} minutes utilisées. Celle qui finit l’activité : ${q.b} ${s2(l, q.b, 'activité finie', 'activités finies')}, aucune coupée, ${q.useB} minutes utilisées. ${EX.fr}`;
  if (l === 'en') return `${m} minutes chosen. The app that cuts on time: ${q.a} ${s2(l, q.a, 'activity', 'activities')} finished, ${q.coupe ? `1 activity cut after ${q.fait} ${s2(l, q.fait, 'minute', 'minutes')} out of ${q.sur}` : 'no activity cut this time'}, ${q.useA} minutes used. The app that finishes the activity: ${q.b} ${s2(l, q.b, 'activity', 'activities')} finished, none cut, ${q.useB} minutes used. ${EX.en}`;
  return `المدة المختارة: ${daqAr(m)}. التطبيق الذي يقطع عند انتهاء الوقت: ${fini(q.a)}، ${q.coupe ? `وقُطع نشاط بعد ${daqGen(q.fait)} من أصل ${daqGen(q.sur)}` : 'ولم يُقطع أي نشاط هذه المرة'}، والوقت المستعمل: ${daqAr(q.useA)}. والتطبيق الذي يُكمل النشاط: ${fini(q.b)}، ولم يُقطع شيء، والوقت المستعمل: ${daqAr(q.useB)}. ${EX.ar}`; };

// ── 3. six things to add, and what the pages of the two stores say ────────────────
// porte: reserved for an area behind a parental gate · cond: restricted, with conditions · non: not allowed in an app made only for children
export const PO = ['lien', 'achat', 'pub', 'mesure', 'lieu', 'chat']; export const PO_DEF = { achat: true, pub: true };
export const CAT = { lien: 'porte', achat: 'porte', pub: 'cond', mesure: 'cond', lieu: 'non', chat: 'non' };
export const porte = (s) => { const on = PO.filter((k) => !!s[k]); const of = (c) => on.filter((k) => CAT[k] === c); return { on, porte: of('porte'), cond: of('cond'), non: of('non') }; };
export const PN = {
  fr: { lien: 'Un lien vers un site', achat: 'Un bouton d’achat', pub: 'De la publicité d’un tiers', mesure: 'Une mesure d’audience d’un tiers', lieu: 'La position précise', chat: 'Un chat ouvert avec des inconnus' },
  en: { lien: 'A link to a website', achat: 'A purchase button', pub: 'Third-party advertising', mesure: 'Third-party audience measurement', lieu: 'Precise location', chat: 'An open chat with strangers' },
  ar: { lien: 'رابط إلى موقع', achat: 'زر شراء', pub: 'إعلانات من طرف ثالث', mesure: 'قياس الجمهور من طرف ثالث', lieu: 'الموقع الدقيق', chat: 'دردشة مفتوحة مع غرباء' },
};
// what the two pages say, in one line each
export const PR = {
  fr: { lien: ['Apple : seulement derrière une porte pour adultes', 'Google : la page lue ne parle pas de porte'], achat: ['Apple : seulement derrière une porte pour adultes', 'Google : sans pression, argent réel bien distinct'], pub: ['Apple : ne devrait pas y être, sauf cas limités', 'Google : SDK certifiés « Families », sans ciblage'], mesure: ['Apple : ne devrait pas y être, sauf cas limités', 'Google : seulement des SDK approuvés pour enfants'], lieu: ['Apple : seulement si le service en a besoin', 'Google : ni autorisation, ni position précise'], chat: ['Apple : au moins une politique de confidentialité', 'Google : non, si c’est le but principal'] },
  en: { lien: ['Apple: only behind a parental gate', 'Google: the page read does not mention a gate'], achat: ['Apple: only behind a parental gate', 'Google: no pressure, real money clearly shown'], pub: ['Apple: should not be there, limited cases aside', 'Google: “Families” certified SDKs, no targeting'], mesure: ['Apple: should not be there, limited cases aside', 'Google: only SDKs approved for children'], lieu: ['Apple: only if the service needs it', 'Google: no permission, no precise location'], chat: ['Apple: a privacy policy at the very least', 'Google: no, if it is the main purpose'] },
  ar: { lien: ['Apple: خلف بوّابة الأولياء فقط', 'Google: لا تذكر الصفحة المقروءة بوّابة'], achat: ['Apple: خلف بوّابة الأولياء فقط', 'Google: دون ضغط، مع تمييز المال الحقيقي'], pub: ['Apple: لا ينبغي وجودها، إلا في حالات محدودة', 'Google: أدوات معتمدة للعائلات، دون استهداف'], mesure: ['Apple: لا ينبغي وجوده، إلا في حالات محدودة', 'Google: أدوات مقبولة للأطفال فقط'], lieu: ['Apple: فقط إذا احتاجت إليه الخدمة', 'Google: لا إذن، ولا موقع دقيق'], chat: ['Apple: سياسة خصوصية على الأقل', 'Google: لا، إذا كانت الغرض الرئيسي'] },
};
export const CN = {
  fr: { porte: 'Derrière la porte', cond: 'Sous conditions', non: 'À enlever' },
  en: { porte: 'Behind the door', cond: 'With conditions', non: 'To take out' },
  ar: { porte: 'خلف البوّابة', cond: 'بشروط', non: 'يُحذف' },
};
const poSay = (l) => (s) => { const q = porte(s); const k = q.on.length; const T = PO.length; const J = (L) => list(l, L.map((x) => PN[l][x])); const Z = ['porte', 'cond', 'non'].map((c) => `${CN[l][c]}${l === 'fr' ? ' : ' : ': '}${q[c].length}${q[c].length ? ` (${J(q[c])})` : ''}`).join('. ');
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'ajout coché', 'ajouts cochés')} sur ${T}.` : 'Aucun ajout coché : rien à ranger, rien à enlever.'} ${Z}. Exemple construit d’une application faite seulement pour des enfants, selon les pages d’Apple et de Google lues le 29 décembre 2026.`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'addition', 'additions')} ticked out of ${T}.` : 'No addition ticked: nothing to put away, nothing to take out.'} ${Z}. Constructed example of an app made only for children, according to the Apple and Google pages read on 29 December 2026.`;
  return `${k ? `${k === T ? 'اختيرت الإضافات الست كلها' : k === 1 ? 'اختيرت إضافة واحدة من أصل ست' : k === 2 ? 'اختيرت إضافتان من أصل ست' : `اختيرت ${arF(k)} إضافات من أصل ست`}.` : 'لم تُختر أي إضافة: لا شيء يوضع جانباً ولا شيء يُحذف.'} ${Z}. مثال مركّب لتطبيق مخصّص للأطفال وحدهم، وفق صفحتي Apple وGoogle المقروءتين في 29 ديسمبر 2026.`; };

// ── 4. what the first version contains, and what has to be made ───────────────────
// 22 Arabic letters join on both sides (4 shapes), 6 do not join to the letter after them (2 shapes)
export const LET = { joint: 22, seul: 6 }; export const FORMES = LET.joint * 4 + LET.seul * 2;
export const CO = ['arabe', 'latin', 'nombres', 'mots', 'histoires', 'consignes']; export const CO_DEF = { arabe: true, consignes: true };
const cas = (voix, dessins, ecrits) => ({ voix, dessins, ecrits, relire: voix + dessins + ecrits });
// voices · drawings · written things (shapes of letters, digits, words, sentences); everything made is reread once by a teacher
export const PARTS = { arabe: cas(28 * 3, 28, FORMES), latin: cas(26 * 3, 26, 26 * 2), nombres: cas(21 * 2, 21, 21), mots: cas(40 * 2, 40, 40 * 2), histoires: cas(6 * 10 * 2, 6 * 10, 6 * 10 * 2), consignes: cas(15 * 3 * 2, 15, 15 * 3 * 2) };
// one corner: seven letters, six of which join on both sides, and three activities
export const COIN = cas(7 * 3 + 3 * 3 * 2, 7 + 3, 6 * 4 + 1 * 2 + 3 * 3 * 2);
export const contenu = (s) => { const on = CO.filter((k) => !!s[k]); const f = (z) => sum(on, (k) => PARTS[k][z]); return { on, voix: f('voix'), dessins: f('dessins'), relire: f('relire') }; };
export const TN = {
  fr: { arabe: 'Les 28 lettres arabes', latin: 'Les 26 lettres françaises', nombres: 'Les nombres de 0 à 20', mots: '40 premiers mots, en deux langues', histoires: '6 histoires de 10 pages, en deux langues', consignes: 'Les consignes de 15 activités, en deux langues' },
  en: { arabe: 'The 28 Arabic letters', latin: 'The 26 French letters', nombres: 'The numbers 0 to 20', mots: '40 first words, in two languages', histoires: '6 stories of 10 pages, in two languages', consignes: 'The instructions of 15 activities, in two languages' },
  ar: { arabe: 'الحروف العربية الثمانية والعشرون', latin: 'الحروف الفرنسية الستة والعشرون', nombres: 'الأعداد من 0 إلى 20', mots: '40 كلمة أولى بلغتين', histoires: 'ست قصص من عشر صفحات بلغتين', consignes: 'تعليمات 15 نشاطاً بلغتين' },
};
export const TS = {
  fr: { arabe: '28 lettres arabes', latin: '26 lettres françaises', nombres: 'Nombres de 0 à 20', mots: '40 premiers mots', histoires: '6 histoires illustrées', consignes: '15 consignes parlées' },
  en: { arabe: '28 Arabic letters', latin: '26 French letters', nombres: 'Numbers 0 to 20', mots: '40 first words', histoires: '6 picture stories', consignes: '15 spoken activities' },
  ar: { arabe: '28 حرفاً عربياً', latin: '26 حرفاً فرنسياً', nombres: 'الأعداد من 0 إلى 20', mots: '40 كلمة أولى', histoires: 'ست قصص مصوّرة', consignes: '15 نشاطاً منطوقاً' },
};
const coSay = (l) => (s) => { const q = contenu(s); const k = q.on.length; const T = CO.length; const J = list(l, q.on.map((x) => TN[l][x])); const C = COIN;
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'partie cochée', 'parties cochées')} sur ${T} : ${J}.` : 'Aucune partie cochée.'} À produire : ${q.voix} ${s2(l, q.voix, 'enregistrement', 'enregistrements')}, ${q.dessins} ${s2(l, q.dessins, 'dessin', 'dessins')} et ${mille(l, q.relire)} ${s2(l, q.relire, 'élément', 'éléments')} à relire. Pour comparer, un seul coin complet (sept lettres, trois activités) : ${C.voix} enregistrements, ${C.dessins} dessins, ${C.relire} éléments à relire. ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'part', 'parts')} ticked out of ${T}: ${J}.` : 'No part ticked.'} To make: ${q.voix} recordings, ${q.dessins} drawings, and ${mille(l, q.relire)} items to be checked. To compare, one complete unit (seven letters, three activities): ${C.voix} recordings, ${C.dessins} drawings, ${C.relire} items to be checked. ${EX.en}`;
  return `${k ? `${k === T ? 'اختيرت الأجزاء الستة كلها' : k === 1 ? 'اختير جزء واحد من أصل ستة' : k === 2 ? 'اختير جزآن من أصل ستة' : `اختيرت ${arM(k)} أجزاء من أصل ستة`}: ${J}.` : 'لم يُختر أي جزء.'} ما يجب إنتاجه: ${tasAr(q.voix)}، و${rasAr(q.dessins)}، وما تجب مراجعته: ${q.relire ? ansAr(q.relire) : 'لا شيء'}. وللمقارنة، ركن واحد كامل (سبعة حروف وثلاثة أنشطة): ${tasAr(C.voix)}، و${rasAr(C.dessins)}، و${ansAr(C.relire)} للمراجعة. ${EX.ar}`; };

// ── 5. four rules after a mistake: every order in which four pictures can be pressed ─
// picture 0 is the right one; a child who presses at random without repeating a picture follows one of the 24 orders
export const RE = ['insister', 'une', 'indice', 'revenir']; export const RE_DEF = 'insister';
const permute = (L) => (L.length ? L.flatMap((x, i) => permute([...L.slice(0, i), ...L.slice(i + 1)]).map((r) => [x, ...r])) : [[]]);
export const ORDRES = permute([0, 1, 2, 3]);
export const jouer = (k, o) => {
  if (k === 'insister') { const p = o.indexOf(0) + 1; return { p, ok: true, revient: false }; }
  if (k === 'une') return { p: 1, ok: o[0] === 0, revient: false };
  // the hint: after the first mistake, one of the wrong pictures that remain leaves the screen
  if (k === 'indice') { if (o[0] === 0) return { p: 1, ok: true, revient: false }; const part = [1, 2, 3].find((x) => x !== o[0]); return { p: o.filter((x) => x !== part).indexOf(0) + 1, ok: true, revient: false }; }
  const p = o.indexOf(0) + 1; return p <= 2 ? { p, ok: true, revient: false } : { p: 2, ok: false, revient: true };
};
export const erreur = (k) => { const L = ORDRES.map((o) => jouer(k, o)).sort((a, b) => a.p - b.p || b.ok - a.ok); const appuis = sum(L, (x) => x.p); return { k, L, appuis, moyenne: appuis / L.length, hasard: L.filter((x) => x.ok).length, premier: L.filter((x) => x.ok && x.p === 1).length, revient: L.filter((x) => x.revient).length }; };
export const RN = {
  fr: { insister: 'Appuyer jusqu’à la bonne image', une: 'Un seul essai, puis la suite', indice: 'Un indice après la première erreur', revenir: 'Deux erreurs, on montre, elle revient' },
  en: { insister: 'Press until it is right', une: 'One attempt, then the next question', indice: 'A hint after the first mistake', revenir: 'Two mistakes, it is shown, it comes back' },
  ar: { insister: 'الضغط حتى الصورة الصحيحة', une: 'محاولة واحدة ثم السؤال التالي', indice: 'تلميح بعد الخطأ الأول', revenir: 'خطآن، يُعرض الجواب، ثم يعود السؤال' },
};
// what the parent's page can honestly say, in two lines
export const RP = {
  fr: { insister: ['« Exercice terminé », et rien de plus,', 'sauf si le premier appui est noté.'], une: ['« Trouvé » ou « pas trouvé »,', 'mais la question ratée ne revient pas.'], indice: ['« Trouvé seul » ou « trouvé avec un indice »,', 'si l’application note les deux.'], revenir: ['« Trouvé seul » ou « à revoir »,', 'et la lettre à revoir reviendra.'] },
  en: { insister: ['“Exercise finished”, and nothing more,', 'unless the first press is recorded.'], une: ['“Found” or “not found”,', 'but the missed question does not come back.'], indice: ['“Found without help” or “found with a hint”,', 'if the app records both.'], revenir: ['“Found without help” or “to review”,', 'and the letter to review will come back.'] },
  ar: { insister: ['«انتهى التمرين»، ولا شيء أكثر،', 'إلا إذا سُجّلت الضغطة الأولى.'], une: ['«وُجد» أو «لم يوجد»،', 'لكن السؤال الفائت لا يعود.'], indice: ['«وُجد دون مساعدة» أو «وُجد بتلميح»،', 'إذا سجّل التطبيق الحالتين.'], revenir: ['«وُجد دون مساعدة» أو «يُراجَع»،', 'والحرف الذي يُراجَع سيعود.'] },
};
const reSay = (l) => (k) => { const q = erreur(k); const T = q.L.length; const m = dec(l, q.moyenne); const R = RP[l][k].join(' ');
  if (l === 'fr') return `${RN.fr[k]}. Un enfant qui appuie au hasard : ${m} ${s2(l, q.moyenne, 'appui', 'appuis')} en moyenne, et une question « réussie » dans ${q.hasard} ordres sur ${T}, sans connaître la réponse. ${q.revient ? `La question revient dans ${q.revient} ordres sur ${T}` : 'La question ne revient jamais (0 fois)'}. La page du parent peut dire : ${R} Exemple construit, calculé sur les ${T} ordres possibles.`;
  if (l === 'en') return `${RN.en[k]}. A child who presses at random: ${m} ${s2(l, q.moyenne, 'press', 'presses')} on average, and a question “passed” in ${q.hasard} orders out of ${T}, without knowing the answer. ${q.revient ? `The question comes back in ${q.revient} orders out of ${T}` : 'The question never comes back (0 times)'}. The parent’s page can say: ${R} Constructed example, computed over the ${T} possible orders.`;
  return `${RN.ar[k]}. طفل يضغط عشوائياً: المتوسط ${q.moyenne === 1 ? 'ضغطة واحدة (1)' : `${m} ضغطة`}، ويُعدّ السؤال «ناجحاً» في ${q.hasard <= 10 ? `${arM(q.hasard)} ترتيبات (${q.hasard})` : `${q.hasard} ترتيباً`} من أصل ${T}، دون معرفة الجواب. ${q.revient ? `ويعود السؤال في ${q.revient} ترتيباً من أصل ${T}` : 'ولا يعود السؤال أبداً (0 مرة)'}. يمكن أن تقول صفحة وليّ الأمر: ${R} مثال مركّب، محسوب على الترتيبات الممكنة وعددها ${T}.`; };

// ── lists for the captions ────────────────────────────────────────────────────────
const co = (l) => (l === 'fr' ? ' : ' : ': ');
export const listLecteur = (l) => LE.map((k) => { const q = lecteur(k); return `${LN[l][k]}${co(l)}${q.seul}/${q.adulte}/${q.reserve}`; }).join(' · ');
export const listSeance = (l) => span(SE.min, SE.max, SE.step).map((m) => { const q = seance(m); return `${m}${co(l)}${q.a}/${q.coupe}/${q.useA} | ${q.b}/0/${q.useB}`; }).join(' · ');
export const listPorte = (l) => ['porte', 'cond', 'non'].map((c) => `${CN[l][c]}${co(l)}${list(l, PO.filter((k) => CAT[k] === c).map((k) => PN[l][k]))}`).join(' · ');
export const listContenu = (l) => [...CO.map((k) => [TS[l][k], PARTS[k]]), [{ fr: 'Tout', en: 'Everything', ar: 'الكل' }[l], contenu(Object.fromEntries(CO.map((k) => [k, true])))]].map(([w, q]) => `${w}${co(l)}${q.voix}/${q.dessins}/${mille(l, q.relire)}`).join(' · ');
export const listErreur = (l) => RE.map((k) => { const q = erreur(k); return `${RN[l][k]}${co(l)}${dec(l, q.moyenne)} · ${q.hasard}/${q.L.length} · ${q.revient}/${q.L.length}`; }).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ');

const D = {
  fr: {
    cover: { eyebrow: 'Créer pour un enfant · Algérie · 2027', title: ['Application', 'éducative', 'pour enfants'], titleSize: 92, subtitle: ['Il ne lit pas encore.', 'Il doit pouvoir commencer seul.'] },
    lecteur: { l: 'fr', title: 'Qui peut se servir de cet écran ?', header: 'Vingt éléments d’une application, un lecteur à la fois', alt: 'Une petite figure en pâte à modeler, faite de trois boules et sans visage, se tient devant une planchette. Selon le lecteur choisi, la planchette porte une image, un mot court ou trois lignes. Dessous, les vingt éléments de l’application, dans l’ordre où on les rencontre : une petite figure seule quand l’élément s’utilise sans aide, une petite et une grande figure quand il demande un adulte, une porte quand il doit être réservé aux adultes.', lit: { images: ['Il suit les images', 'et la voix.'], mots: ['Il reconnaît « oui »,', '« menu », « commencer ».'], phrases: ['Il lit une consigne', 'de quelques mots.'] }, who: 'Les vingt éléments', key: ['sans aide', 'avec un adulte', 'pour adultes'], box: ['Sans aide', 'Avec un adulte', 'Pour adultes'], best: 'À changer en premier', change: { commencer: 'Le bouton « Commencer »', bienvenue: 'Le texte de bienvenue', croix: 'La croix trop petite' }, foot: 'Exemple construit, à essayer avec de vrais enfants.' },
    seance: { l: 'fr', title: 'Quand le temps choisi est fini', header: 'La même suite d’activités, deux façons de s’arrêter', alt: 'Deux longs rouleaux de pâte à modeler, un par application, faits de morceaux de couleur. Chaque morceau est une activité, avec sa durée en minutes. Un outil en bois marque la fin du temps choisi. Dans la première application, il coupe un morceau en deux. Dans la seconde, le dernier morceau commencé est entier, et le suivant n’a pas été commencé. À côté, le nombre d’activités finies, l’activité coupée et les minutes utilisées.', min: 'minutes choisies par le parent', app: ['Elle coupe à l’heure', 'Elle finit l’activité'], col: ['activités finies', 'coupées', 'minutes utilisées'], cut: (f, s) => `Coupée après ${f} min sur ${s}`, nocut: 'Rien n’est coupé cette fois', reste: (d) => (d > 0 ? `${d} min de moins que prévu` : d < 0 ? `${-d} min de plus que prévu` : 'Juste le temps prévu'), key: ['activité finie', 'pas commencée'], foot: 'Exemple construit : le parent choisit la durée.' },
    porte: { l: 'fr', title: 'Six ajouts, et la porte des adultes', header: 'Une application faite seulement pour des enfants', alt: 'Au centre, une porte en pâte à modeler dont la poignée est trop haute pour une petite figure de trois boules. Derrière la porte se rangent les ajouts réservés aux adultes. À côté, un plateau reçoit les ajouts permis sous conditions, et un pot reçoit ceux qu’il faut enlever. Dessous, les six ajouts possibles, avec ce que disent les pages d’Apple et de Google.', on: 'ajouté', off: 'pas ajouté', who: 'Ce que disent les deux pages', box: ['Derrière la porte', 'Sous conditions', 'À enlever'], zone: ['Porte', 'Conditions', 'À enlever'], foot: 'Pages lues le 29 décembre 2026. Exemple construit.' },
    contenu: { l: 'fr', title: 'Ce qu’il faut fabriquer', header: 'Le contenu d’une première version', alt: 'Six planchettes, une par partie possible : les lettres arabes, les lettres françaises, les nombres, les premiers mots, les histoires et les consignes parlées. Chaque partie cochée montre trois tas en pâte à modeler : des boules pour les voix à enregistrer, des carrés pour les dessins, des galettes pour les éléments à relire. Une pièce vaut dix. Dessous, les trois totaux, puis ceux d’un seul coin complet.', cols: ['Voix', 'Dessins', 'À relire'], off: 'pas dans la première version', dix: 'Une pièce vaut dix, arrondi au-dessus.', box: ['Voix', 'Dessins', 'À relire'], coin: 'Un seul coin complet', coin2: 'Sept lettres, trois activités', foot: 'Exemple construit, avec les règles écrites dans la page.' },
    erreur: { l: 'fr', title: 'L’enfant appuie au hasard', header: 'Quatre images, une seule bonne, quatre règles', alt: 'En haut, quatre plaquettes en pâte à modeler portent un soleil, un poisson, une maison et une fleur. La bonne est la maison. Des numéros montrent les appuis dans le cas le plus long de la règle choisie. Dessous, vingt-quatre pièces, une par ordre possible : une boule marquée d’une étoile quand la question est comptée comme réussie, une galette quand elle ne l’est pas, avec le nombre d’appuis. Puis la moyenne des appuis, les réussites au hasard, les questions qui reviennent, et ce que la page du parent peut dire.', pire: 'Le chemin le plus long', etape: { rien: 'pas touchée', part: 'elle part', montre: 'montrée', bonne: 'trouvée', non: 'erreur' }, suite: { insister: 'Puis la question suivante.', une: 'Puis la question suivante.', indice: 'Puis la question suivante.', revenir: 'Et la même question revient plus tard.' }, grid: 'Les 24 ordres possibles, avec leurs appuis', key: ['comptée réussie', 'pas réussie'], box: ['Appuis en moyenne', 'Réussies au hasard', 'Reviennent'], sur: 'sur 24', best: 'La page du parent peut dire', foot: 'Exemple construit, calculé sur les 24 ordres.' },
  },
  en: {
    cover: { eyebrow: 'Building for a child · Algeria · 2027', title: ['Educational', 'app for', 'children'], titleSize: 96, subtitle: ['They cannot read yet.', 'They must be able to begin.'] },
    lecteur: { l: 'en', title: 'Who can use this screen?', header: 'Twenty elements of an app, one reader at a time', alt: 'A small modelling clay figure, made of three balls and without a face, stands in front of a little board. Depending on the reader chosen, the board carries a picture, a short word or three lines. Below, the twenty elements of the app, in the order in which they are met: one small figure when the element can be used without help, a small and a tall figure when it needs an adult, a door when it must be reserved for adults.', lit: { images: ['They follow pictures', 'and the voice.'], mots: ['They recognise “yes”,', '“menu”, “start”.'], phrases: ['They read an instruction', 'of a few words.'] }, who: 'The twenty elements', key: ['without help', 'with an adult', 'for adults'], box: ['Without help', 'With an adult', 'For adults'], best: 'To change first', change: { commencer: 'The “Start” button', bienvenue: 'The welcome text', croix: 'The tiny close button' }, foot: 'Constructed example, to be tried with real children.' },
    seance: { l: 'en', title: 'When the chosen time is up', header: 'The same series of activities, two ways to stop', alt: 'Two long rolls of modelling clay, one for each app, made of coloured pieces. Each piece is an activity, with its length in minutes. A wooden tool marks the end of the chosen time. In the first app, it cuts a piece in two. In the second, the last piece that was started is whole, and the next one was not started. Beside them, the number of activities finished, the activity cut and the minutes used.', min: 'minutes chosen by the parent', app: ['It cuts on time', 'It finishes the activity'], col: ['activities finished', 'cut', 'minutes used'], cut: (f, s) => `Cut after ${f} min out of ${s}`, nocut: 'Nothing is cut this time', reste: (d) => (d > 0 ? `${d} min less than planned` : d < 0 ? `${-d} min more than planned` : 'Exactly the planned time'), key: ['activity finished', 'not started'], foot: 'Constructed example: the parent chooses the length.' },
    porte: { l: 'en', title: 'Six additions, and the parental gate', header: 'An app made only for children', alt: 'In the centre, a modelling clay door whose handle is too high for a small figure made of three balls. Behind the door go the additions reserved for adults. Beside it, a tray receives the additions allowed with conditions, and a pot receives those that must be taken out. Below, the six possible additions, with what the Apple and Google pages say.', on: 'added', off: 'not added', who: 'What the two pages say', box: ['Behind the door', 'With conditions', 'To take out'], zone: ['Door', 'Conditions', 'Take out'], foot: 'Pages read on 29 December 2026. Constructed example.' },
    contenu: { l: 'en', title: 'What has to be made', header: 'The content of a first version', alt: 'Six little boards, one for each possible part: the Arabic letters, the French letters, the numbers, the first words, the stories and the spoken instructions. Each part that is ticked shows three piles of modelling clay: balls for the voices to record, squares for the drawings, flat discs for the items to be checked. One piece stands for ten. Below, the three totals, then those of one complete unit.', cols: ['Voices', 'Drawings', 'To check'], off: 'not in the first version', dix: 'One piece stands for ten, rounded up.', box: ['Voices', 'Drawings', 'To check'], coin: 'One complete unit', coin2: 'Seven letters, three activities', foot: 'Constructed example, with the rules written on the page.' },
    erreur: { l: 'en', title: 'The child presses at random', header: 'Four pictures, one right answer, four rules', alt: 'At the top, four modelling clay tiles carry a sun, a fish, a house and a flower. The house is the right one. Numbers show the presses in the longest case of the chosen rule. Below, twenty-four pieces, one for each possible order: a ball marked with a star when the question is counted as passed, a flat disc when it is not, with the number of presses. Then the average number of presses, the questions passed by chance, the questions that come back, and what the parent’s page can say.', pire: 'The longest path', etape: { rien: 'not touched', part: 'it leaves', montre: 'shown', bonne: 'found', non: 'mistake' }, suite: { insister: 'Then the next question.', une: 'Then the next question.', indice: 'Then the next question.', revenir: 'And the same question comes back later.' }, grid: 'The 24 possible orders, with their presses', key: ['counted as passed', 'not passed'], box: ['Average presses', 'Passed by chance', 'Come back'], sur: 'out of 24', best: 'The parent’s page can say', foot: 'Constructed example, computed over the 24 orders.' },
  },
  ar: {
    cover: { eyebrow: 'نبني لطفل · الجزائر · 2027', title: ['تطبيق', 'تعليمي', 'للأطفال'], titleSize: 108, subtitle: ['الطفل لا يقرأ بعد.', 'ويجب أن يبدأ وحده.'] },
    lecteur: { l: 'ar', title: 'من يستطيع استعمال هذه الشاشة؟', header: 'عشرون عنصراً من تطبيق، وقارئ واحد في كل مرة', alt: 'شكل صغير من عجينة التشكيل، من ثلاث كرات وبلا وجه، يقف أمام لوح صغير. وبحسب القارئ المختار، يحمل اللوح صورة أو كلمة قصيرة أو ثلاثة أسطر. وتحته العناصر العشرون للتطبيق، بالترتيب الذي تُصادَف فيه: شكل صغير وحده حين يُستعمل العنصر دون مساعدة، وشكل صغير مع شكل كبير حين يحتاج إلى شخص بالغ، وباب حين يجب أن يبقى للبالغين.', lit: { images: ['يتبع الصور', 'والصوت.'], mots: ['يعرف «نعم»', 'و«ابدأ».'], phrases: ['يقرأ تعليمة', 'من بضع كلمات.'] }, who: 'العناصر العشرون', key: ['دون مساعدة', 'مع شخص بالغ', 'للبالغين'], box: ['دون مساعدة', 'مع شخص بالغ', 'للبالغين'], best: 'أول ما يُغيَّر', change: { commencer: 'زر «ابدأ»', bienvenue: 'نص الترحيب', croix: 'زر الإغلاق الصغير جداً' }, foot: 'مثال مركّب، يُجرَّب مع أطفال حقيقيين.' },
    seance: { l: 'ar', title: 'حين ينتهي الوقت المختار', header: 'سلسلة الأنشطة نفسها، وطريقتان للتوقف', alt: 'لفافتان طويلتان من عجينة التشكيل، واحدة لكل تطبيق، من قطع ملوّنة. كل قطعة نشاط، وعليها مدته بالدقائق. وأداة خشبية تحدد نهاية الوقت المختار. في التطبيق الأول تقطع الأداة قطعة إلى نصفين. وفي الثاني تبقى آخر قطعة بدأت كاملة، والتالية لم تبدأ. وبجانبهما عدد الأنشطة المنجزة، والنشاط المقطوع، والدقائق المستعملة.', min: 'دقيقة يختارها وليّ الأمر', minF: 'دقائق يختارها وليّ الأمر', app: ['يقطع عند انتهاء الوقت', 'يُكمل النشاط'], col: ['أنشطة منجزة', 'أنشطة مقطوعة', 'دقائق مستعملة'], cut: (f, s) => `قُطع بعد ${daqGen(f)} من ${daqGen(s)}`, nocut: 'لم يُقطع شيء هذه المرة', reste: (d) => (d > 0 ? `أقل من المدة ب${d === 1 ? 'دقيقة واحدة' : daqGen(d)}` : d < 0 ? `أكثر من المدة ب${d === -1 ? 'دقيقة واحدة' : daqGen(-d)}` : 'المدة المختارة تماماً'), key: ['نشاط منجز', 'لم يبدأ'], foot: 'مثال مركّب: وليّ الأمر يختار المدة.' },
    porte: { l: 'ar', title: 'ست إضافات، وبوّابة الأولياء', header: 'تطبيق مخصّص للأطفال وحدهم', alt: 'في الوسط باب من عجينة التشكيل، مقبضه أعلى من أن يصل إليه شكل صغير من ثلاث كرات. خلف الباب توضع الإضافات المخصّصة للبالغين. وبجانبه صينية للإضافات المسموح بها بشروط، ووعاء لما يجب حذفه. وتحته الإضافات الست الممكنة، مع ما تقوله صفحتا Apple وGoogle.', on: 'مضاف', off: 'غير مضاف', who: 'ما تقوله الصفحتان', box: ['خلف البوّابة', 'بشروط', 'يُحذف'], zone: ['البوّابة', 'بشروط', 'يُحذف'], foot: 'صفحتان قُرئتا في 29 ديسمبر 2026. مثال مركّب.' },
    contenu: { l: 'ar', title: 'ما الذي يجب صنعه', header: 'محتوى نسخة أولى', alt: 'ستة ألواح صغيرة، لوح لكل جزء ممكن: الحروف العربية، والحروف الفرنسية، والأعداد، والكلمات الأولى، والقصص، والتعليمات المنطوقة. وكل جزء مختار يعرض ثلاث كومات من عجينة التشكيل: كرات للأصوات التي تُسجَّل، ومربعات للرسوم، وأقراص لما تجب مراجعته. القطعة الواحدة تساوي عشرة. وتحتها المجاميع الثلاثة، ثم مجاميع ركن واحد كامل.', cols: ['أصوات', 'رسوم', 'للمراجعة'], off: 'ليس في النسخة الأولى', dix: 'القطعة الواحدة تساوي عشرة، مع التقريب إلى الأعلى.', box: ['أصوات', 'رسوم', 'للمراجعة'], coin: 'ركن واحد كامل', coin2: 'سبعة حروف وثلاثة أنشطة', foot: 'مثال مركّب، بالقواعد المكتوبة في الصفحة.' },
    erreur: { l: 'ar', title: 'الطفل يضغط عشوائياً', header: 'أربع صور، واحدة صحيحة، وأربع قواعد', alt: 'في الأعلى أربع لوحات من عجينة التشكيل تحمل شمساً وسمكة وبيتاً وزهرة. البيت هو الجواب الصحيح. وتُظهر الأرقام الضغطات في أطول حالة من القاعدة المختارة. وتحتها أربع وعشرون قطعة، قطعة لكل ترتيب ممكن: كرة عليها نجمة حين يُعدّ السؤال ناجحاً، وقرص مسطّح حين لا يُعدّ كذلك، مع عدد الضغطات. ثم متوسط الضغطات، والنجاح بالمصادفة، والأسئلة التي تعود، وما يمكن أن تقوله صفحة وليّ الأمر.', pire: 'أطول طريق', etape: { rien: 'لم تُلمس', part: 'تغادر', montre: 'عُرضت', bonne: 'وُجدت', non: 'خطأ' }, suite: { insister: 'ثم السؤال التالي.', une: 'ثم السؤال التالي.', indice: 'ثم السؤال التالي.', revenir: 'ويعود السؤال نفسه لاحقاً.' }, grid: 'الترتيبات الممكنة وعدد ضغطاتها', key: ['يُعدّ ناجحاً', 'غير ناجح'], box: ['متوسط الضغطات', 'نجاح بالمصادفة', 'أسئلة تعود'], sur: 'من أصل 24', best: 'يمكن أن تقول صفحة وليّ الأمر', foot: 'مثال مركّب، محسوب على 24 ترتيباً.' },
  },
};
export const DRAWN = { ...D, fr: typo(D.fr) };

const C = {
  fr: {
    lecteur: { label: 'Le lecteur', options: LN.fr, say: leSay('fr') },
    seance: { label: 'Minutes choisies', format: (v) => `${v} min`, say: seSay('fr') },
    porte: { label: 'On veut ajouter', options: PN.fr, say: poSay('fr') },
    contenu: { label: 'La première version contient', options: TN.fr, say: coSay('fr') },
    erreur: { label: 'Après une erreur', options: RN.fr, say: reSay('fr') },
  },
  en: {
    lecteur: { label: 'The reader', options: LN.en, say: leSay('en') },
    seance: { label: 'Minutes chosen', format: (v) => `${v} min`, say: seSay('en') },
    porte: { label: 'We want to add', options: PN.en, say: poSay('en') },
    contenu: { label: 'The first version contains', options: TN.en, say: coSay('en') },
    erreur: { label: 'After a mistake', options: RN.en, say: reSay('en') },
  },
  ar: {
    lecteur: { label: 'القارئ', options: LN.ar, say: leSay('ar') },
    seance: { label: 'الدقائق المختارة', format: (v) => `${v} د`, say: seSay('ar') },
    porte: { label: 'نريد أن نضيف', options: PN.ar, say: poSay('ar') },
    contenu: { label: 'تحتوي النسخة الأولى على', options: TN.ar, say: coSay('ar') },
    erreur: { label: 'بعد الخطأ', options: RN.ar, say: reSay('ar') },
  },
};
export const CONTROLS = { ...C, fr: typo(C.fr) };
