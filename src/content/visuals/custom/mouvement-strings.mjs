// Data, arithmetic and words of the figures of mouvement.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The business and its application, the eight proofs and fourteen questions, the ten parts, the nine
// screens, the forty-eight remarks, the thirty libraries and the months are constructed examples: nothing here is a measure or a
// forecast. The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// Arabic: small counts in words, then the right form of the noun
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, sg, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const qAr = (n) => cnt(n, 'لا سؤال', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', 'سؤال', arM);
const proofAr = (n) => cnt(n, 'لا دليل', 'دليل واحد', 'دليلان', 'أدلة', 'دليلاً', 'دليل', arM);
const partAr = (n) => cnt(n, 'لا جزء', 'جزء واحد', 'جزءان', 'أجزاء', 'جزءاً', 'جزء', arM);
export const incAr = (n) => cnt(n, 'لا حادثة', 'حادثة واحدة', 'حادثتان', 'حوادث', 'حادثة', 'حادثة', arF);
export const ruleAr = (n) => cnt(n, 'لا قاعدة', 'قاعدة واحدة', 'قاعدتان', 'قواعد', 'قاعدة', 'قاعدة', arF);
const placeAr = (n) => cnt(n, 'لا موضع', 'موضع واحد', 'موضعان', 'مواضع', 'موضعاً', 'موضع', arM);
const placeGenAr = (n) => (n === 2 ? 'موضعين' : placeAr(n));
const editAr = (n) => cnt(n, 'لا تعديل', 'تعديل واحد', 'تعديلان', 'تعديلات', 'تعديلاً', 'تعديل', arM);
const checkAr = (n) => cnt(n, 'لا مراجعة', 'مراجعة واحدة', 'مراجعتان', 'مراجعات', 'مراجعة', 'مراجعة', arF);
export const scrAr = (n) => cnt(n, 'لا شاشة', 'شاشة واحدة', 'شاشتان', 'شاشات', 'شاشة', 'شاشة', arF);
export const remAr = (n) => cnt(n, 'لا ملاحظة', 'ملاحظة واحدة', 'ملاحظتان', 'ملاحظات', 'ملاحظة', 'ملاحظة', arF);
export const libAr = (n) => cnt(n, 'لا مكتبة', 'مكتبة واحدة', 'مكتبتان', 'مكتبات', 'مكتبة', 'مكتبة', arF);
const monthAr = (n) => cnt(n, 'لا شهر', 'شهر واحد', 'شهران', 'أشهر', 'شهراً', 'شهر', arM);
const monthGenAr = (n) => (n === 2 ? 'شهرين' : monthAr(n));
const low = (l, w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1));
const list = (l, L) => L.map((w) => low(l, w)).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. eight proofs, fourteen questions ───────────────────────────────────
// a question is answered when all the proofs it names have been seen; an empty list means that no proof answers it
export const PR = ['construire', 'comptes', 'historique', 'biblio', 'tests', 'sauvegarde', 'cles', 'changement'];
export const PR_DEF = { construire: true, historique: true, tests: true };
export const QU = [['construire', 'comptes', 'historique'], ['construire'], ['comptes'], ['construire', 'comptes'], ['historique'], ['biblio'], ['biblio'], ['tests'], ['sauvegarde'], ['cles'], ['cles', 'comptes'], ['changement'], [], []];
export const JAMAIS = QU.filter((q) => !q.length).length;
export const preuves = (s) => { const has = (z) => QU.map((n) => n.length > 0 && n.every((k) => z[k])); const rows = has(s); const done = rows.filter(Boolean).length; const miss = PR.filter((k) => !s[k]).map((k) => ({ k, gain: has({ ...s, [k]: true }).filter(Boolean).length - done })); const top = Math.max(0, ...miss.map((m) => m.gain)); const best = miss.filter((m) => m.gain === top); return { on: PR.filter((k) => !!s[k]), rows, done, open: QU.length - done, best: best.length ? best[0].k : null, tie: best.length > 1, gain: top }; };
export const PN = {
  fr: { construire: 'L’application reconstruite devant vous', comptes: 'La liste des comptes, et à quel nom', historique: 'L’historique du code', biblio: 'La liste des bibliothèques', tests: 'Les tests, lancés en direct', sauvegarde: 'Une sauvegarde restaurée ailleurs', cles: 'La recherche des clés dans le code', changement: 'Un petit changement, suivi jusqu’à l’écran' },
  en: { construire: 'The application rebuilt in front of you', comptes: 'The list of accounts, and in whose name', historique: 'The history of the code', biblio: 'The list of libraries', tests: 'The tests, run live', sauvegarde: 'A backup restored elsewhere', cles: 'The search for keys in the code', changement: 'One small change, followed to the screen' },
  ar: { construire: 'إعادة بناء التطبيق أمامك', comptes: 'قائمة الحسابات وبأي اسم', historique: 'تاريخ الشيفرة', biblio: 'قائمة المكتبات البرمجية', tests: 'تشغيل الاختبارات أمامك', sauvegarde: 'استعادة نسخة احتياطية على جهاز آخر', cles: 'البحث عن المفاتيح في الشيفرة', changement: 'تغيير صغير نتابعه حتى الشاشة' },
};
// the same proofs, short enough for a plate
export const PS = {
  fr: { construire: 'Reconstruite devant vous', comptes: 'La liste des comptes', historique: 'L’historique du code', biblio: 'Les bibliothèques', tests: 'Les tests, en direct', sauvegarde: 'Sauvegarde restaurée', cles: 'La recherche des clés', changement: 'Un petit changement' },
  en: { construire: 'Rebuilt in front of you', comptes: 'The list of accounts', historique: 'The history of the code', biblio: 'The libraries', tests: 'The tests, run live', sauvegarde: 'A backup restored', cles: 'The search for keys', changement: 'One small change' },
  ar: { construire: 'إعادة البناء أمامك', comptes: 'قائمة الحسابات', historique: 'تاريخ الشيفرة', biblio: 'المكتبات البرمجية', tests: 'الاختبارات أمامك', sauvegarde: 'نسخة احتياطية مستعادة', cles: 'البحث عن المفاتيح', changement: 'تغيير صغير' },
};
export const QN = {
  fr: ['Une autre équipe peut-elle reprendre ?', 'Peut-on la reconstruire sans son auteur ?', 'Au nom de qui sont les comptes ?', 'Peut-on publier une mise à jour ?', 'Qui connaît cette partie ?', 'De quoi l’application dépend-elle ?', 'Qu’est-ce qui n’est plus entretenu ?', 'Un changement casse-t-il autre chose ?', 'Retrouverait-on les données ?', 'Une clé est-elle écrite dans le code ?', 'En cas de fuite, que faut-il changer ?', 'Que demande un petit changement ?', 'Les clients aiment-ils l’application ?', 'La prochaine fonction sera-t-elle utile ?'],
  en: ['Can another team take over?', 'Can it be rebuilt without its author?', 'In whose name are the accounts?', 'Can an update be published?', 'Who knows this part?', 'What does the application depend on?', 'What is no longer maintained?', 'Does one change break something else?', 'Would we get the data back?', 'Is a key written in the code?', 'After a leak, what must be changed?', 'What does one small change take?', 'Do customers like the application?', 'Will the next feature be useful?'],
  ar: ['هل يستطيع فريق آخر أن يتسلّم التطبيق؟', 'هل يُعاد بناؤه دون من كتبه؟', 'بأي اسم فُتحت الحسابات؟', 'هل يمكن نشر تحديث؟', 'من يعرف هذا الجزء؟', 'على ماذا يعتمد التطبيق؟', 'ما الذي لم يعد مُصاناً؟', 'هل يُفسد تغييرٌ شيئاً آخر؟', 'هل نستعيد البيانات؟', 'هل كُتب مفتاح داخل الشيفرة؟', 'إذا تسرّب شيء، فماذا نغيّر؟', 'ماذا يتطلب تغيير صغير؟', 'هل يحب الزبائن التطبيق؟', 'هل ستكون الوظيفة القادمة مفيدة؟'],
};
const prSay = (l) => (s) => { const q = preuves(s); const k = q.on.length; const T = PR.length; const J = list(l, q.on.map((x) => PN[l][x])); const M = q.best && low(l, PN[l][q.best]);
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'preuve vue', 'preuves vues')} sur ${T} : ${J}.` : 'Aucune preuve vue.'} Sur ${QU.length} questions, répondues : ${q.done} ; encore ouvertes : ${q.open}, ${q.open === JAMAIS ? 'celles' : `dont ${JAMAIS}`} qu’aucune preuve ne ferme. ${M ? `${q.tie ? 'Parmi les preuves manquantes les plus utiles' : 'La preuve manquante la plus utile'} : ${M} (${q.gain} ${s2(l, q.gain, 'question', 'questions')} de plus).` : 'Les deux dernières se posent aux clients, pas au code.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'proof', 'proofs')} seen out of ${T}: ${J}.` : 'No proof seen.'} Out of ${QU.length} questions, answered: ${q.done}; still open: ${q.open}, ${q.open === JAMAIS ? 'the ones' : `including ${JAMAIS}`} that no proof closes. ${M ? `${q.tie ? 'Among the most useful missing proofs' : 'The most useful missing proof'}: ${M} (${q.gain} more ${s2(l, q.gain, 'question', 'questions')}).` : 'The last two are for the customers, not for the code.'} ${EX.en}`;
  return `${k ? `الأدلة التي رأيتها من أصل ثمانية: ${proofAr(k)}: ${J}.` : 'لم ترَ أي دليل.'} من بين ${QU.length} سؤالاً، ما أُجيب عنه: ${qAr(q.done)}؛ وما بقي مفتوحاً: ${qAr(q.open)}، ${q.open === JAMAIS ? 'ولا يجيب عنهما أي دليل' : 'ومنها سؤالان لا يجيب عنهما أي دليل'}. ${M ? `${q.tie ? 'من أنفع الأدلة الناقصة' : 'أنفع دليل ناقص'}: ${M} (ويضيف ${q.gain === 2 ? 'سؤالين' : q.gain === 1 ? 'سؤالاً واحداً' : qAr(q.gain)}).` : 'السؤالان الأخيران يُطرحان على الزبائن، لا على الشيفرة.'} ${EX.ar}`; };

// ── 2. ten parts, four plans ──────────────────────────────────────────────
// t protected by tests · r rules known only by the code · i incidents in the last six months · on: the parts this one leans on.
// The nine links form a tree, so the ten wheels of the figure really mesh, and each link is one contact between two wheels.
export const PARTS = [
  { k: 'connexion', t: true, r: 1, i: 0, on: [] }, { k: 'catalogue', t: true, r: 2, i: 1, on: [] }, { k: 'commandes', t: false, r: 5, i: 3, on: ['connexion', 'catalogue'] },
  { k: 'livraison', t: false, r: 7, i: 6, on: [] }, { k: 'paiement', t: true, r: 3, i: 1, on: ['commandes'] }, { k: 'factures', t: false, r: 6, i: 5, on: ['commandes', 'livraison'] },
  { k: 'notifications', t: false, r: 1, i: 2, on: ['commandes'] }, { k: 'stock', t: true, r: 4, i: 2, on: ['commandes'] }, { k: 'rapports', t: false, r: 2, i: 0, on: ['factures'] }, { k: 'administration', t: false, r: 3, i: 0, on: ['connexion'] },
];
export const dependents = (k) => PARTS.filter((p) => p.on.includes(k)).length;
const sum = (L, f) => L.reduce((a, b) => a + f(b), 0);
export const REGLES = sum(PARTS, (p) => p.r); export const INC = sum(PARTS, (p) => p.i);
export const PLANS = ['rien', 'reparer', 'trois', 'tout']; export const PLAN_DEF = 'reparer';
// repair: the parts with two incidents or more, one rule written down for each · three: the three parts with the most incidents, all their
// rules written down, one part frozen at a time · all: the ten parts, all the rules, everything frozen together
export const plan = (k) => { const L = { rien: [], reparer: PARTS.filter((p) => p.i >= 2), trois: [...PARTS].sort((a, b) => b.i - a.i).slice(0, 3), tout: PARTS }[k]; return { k, parts: L.map((p) => p.k), n: L.length, inc: sum(L, (p) => p.i), regles: k === 'reparer' ? L.length : sum(L, (p) => p.r), gel: { rien: 0, reparer: 0, trois: 1, tout: L.length }[k] }; };
export const TN = {
  fr: { connexion: 'Connexion', catalogue: 'Catalogue', commandes: 'Commandes', livraison: 'Frais de livraison', paiement: 'Paiement', factures: 'Factures', notifications: 'Notifications', stock: 'Stock', rapports: 'Rapports', administration: 'Administration' },
  en: { connexion: 'Sign-in', catalogue: 'Catalogue', commandes: 'Orders', livraison: 'Delivery charges', paiement: 'Payment', factures: 'Invoices', notifications: 'Notifications', stock: 'Stock', rapports: 'Reports', administration: 'Administration' },
  ar: { connexion: 'الدخول', catalogue: 'الكتالوج', commandes: 'الطلبات', livraison: 'رسوم التوصيل', paiement: 'الدفع', factures: 'الفواتير', notifications: 'الإشعارات', stock: 'المخزون', rapports: 'التقارير', administration: 'الإدارة' },
};
export const LN = {
  fr: { rien: 'Ne rien toucher', reparer: 'Réparer là où ça casse', trois: 'Réécrire trois parties, l’une après l’autre', tout: 'Tout réécrire d’un coup' },
  en: { rien: 'Touch nothing', reparer: 'Repair where it breaks', trois: 'Rewrite three parts, one after another', tout: 'Rewrite everything at once' },
  ar: { rien: 'عدم لمس أي شيء', reparer: 'إصلاح ما يتعطل', trois: 'إعادة كتابة ثلاثة أجزاء، واحداً بعد واحد', tout: 'إعادة كتابة كل شيء دفعة واحدة' },
};
const LX = {
  fr: { rien: 'Rien n’est gelé, et rien ne change.', reparer: 'On écrit d’abord la règle que l’on touche, une par partie.', trois: 'Chaque règle est écrite avant que la partie soit remplacée.', tout: 'Aucune nouvelle fonction, nulle part, jusqu’à la fin.' },
  en: { rien: 'Nothing is frozen, and nothing changes.', reparer: 'The rule being touched is written down first, one per part.', trois: 'Every rule is written down before the part is replaced.', tout: 'No new feature, anywhere, until the end.' },
  ar: { rien: 'لا شيء مجمّد، ولا شيء يتغيّر.', reparer: 'تُكتب أولاً القاعدة التي نلمسها، واحدة لكل جزء.', trois: 'تُكتب كل قاعدة قبل استبدال الجزء.', tout: 'لا وظيفة جديدة، في أي مكان، حتى النهاية.' },
};
const plSay = (l) => (k) => { const q = plan(k); const J = q.n && q.n < PARTS.length ? ` (${list(l, q.parts.map((p) => TN[l][p]))})` : '';
  if (l === 'fr') return `${LN.fr[k]}. Parties traitées : ${q.n} sur ${PARTS.length}${J}. Incidents des six derniers mois situés dans ces parties : ${q.inc} sur ${INC}. Règles à écrire avant de commencer : ${q.regles} sur ${REGLES}. Parties gelées au même moment : ${q.gel}. ${LX.fr[k]} ${EX.fr}`;
  if (l === 'en') return `${LN.en[k]}. Parts treated: ${q.n} out of ${PARTS.length}${J}. Incidents of the last six months located in those parts: ${q.inc} out of ${INC}. Rules to write down before starting: ${q.regles} out of ${REGLES}. Parts frozen at the same moment: ${q.gel}. ${LX.en[k]} ${EX.en}`;
  return `${LN.ar[k]}. الأجزاء المعنيّة من أصل عشرة: ${partAr(q.n)}${J}. حوادث الأشهر الستة الأخيرة الواقعة في هذه الأجزاء، من أصل ${INC}: ${incAr(q.inc)}. القواعد التي تُكتب قبل البدء، من أصل ${REGLES}: ${ruleAr(q.regles)}. الأجزاء المجمّدة في الوقت نفسه: ${partAr(q.gel)}. ${LX.ar[k]} ${EX.ar}`; };

// ── 3. one rule, written in one to nine places ────────────────────────────
// six changes in the year, each on a different detail of the rule. Up to three places, all are found. Above three, each change forgets
// one place: the second, then the third, and so on, never the first, which everybody knows. A forgotten place stays behind.
export const LI = { min: 1, max: 9, step: 1, def: 5 }; export const CHANGEMENTS = 6; export const SEUIL = 3; export const CAS = 3;
export const copies = (n) => { const oubli = n > SEUIL ? [...new Set(span(0, CHANGEMENTS - 1).map((j) => 2 + (j % (n - 1))))] : []; return { n, retouches: CHANGEMENTS * n, verif: CHANGEMENTS * CAS * n, oubli, faux: oubli.length }; };
export const EC = {
  fr: ['Panier', 'Commande', 'Facture', 'Application mobile', 'Devis', 'Message au client', 'Bon de livraison', 'Rapport du mois', 'Écran du livreur'],
  en: ['Basket', 'Order', 'Invoice', 'Mobile app', 'Quote', 'Customer message', 'Delivery note', 'Monthly report', 'Courier screen'],
  ar: ['السلة', 'الطلب', 'الفاتورة', 'تطبيق الهاتف', 'عرض السعر', 'رسالة الزبون', 'وصل التوصيل', 'تقرير الشهر', 'شاشة الموصّل'],
};
const liSay = (l) => (n) => { const q = copies(n); const T = LI.max;
  if (l === 'fr') return `La règle est écrite dans ${n === 1 ? 'un seul endroit' : `${n} endroits`}. En un an, ${CHANGEMENTS} changements : ${q.retouches} retouches à faire et ${q.verif} vérifications à l’écran. À la fin de l’année, écrans qui affichent un autre montant : ${q.faux} sur ${T}. ${q.faux ? 'À chaque changement, un endroit a été oublié.' : n === 1 ? 'Les neuf écrans lisent le même endroit.' : 'Aucun endroit n’a été oublié, pour l’instant.'} ${EX.fr}`;
  if (l === 'en') return `The rule is written in ${n === 1 ? 'one place only' : `${n} places`}. In a year, ${CHANGEMENTS} changes: ${q.retouches} edits to make and ${q.verif} checks on screen. At the end of the year, screens showing another amount: ${q.faux} out of ${T}. ${q.faux ? 'At each change, one place was forgotten.' : n === 1 ? 'All nine screens read the same place.' : 'No place has been forgotten, so far.'} ${EX.en}`;
  return `القاعدة مكتوبة في ${placeGenAr(n)}. في سنة واحدة، ستة تغييرات: ${editAr(q.retouches)}، و${checkAr(q.verif)} على الشاشة. وفي نهاية السنة، الشاشات التي تعرض مبلغاً آخر، من أصل تسع: ${scrAr(q.faux)}. ${q.faux ? 'في كل تغيير، نُسي موضع واحد.' : n === 1 ? 'الشاشات التسع تقرأ الموضع نفسه.' : 'لم يُنسَ أي موضع حتى الآن.'} ${EX.ar}`; };

// ── 4. forty-eight remarks, five sorting questions ────────────────────────
// D exposes customers' data · S can stop orders · U blocks the next store update · H comes back every week · P in a part to be changed soon
export const TR = ['donnees', 'arret', 'magasin', 'semaine', 'partie']; export const TR_DEF = { donnees: true, arret: true };
const TK = { D: 'donnees', S: 'arret', U: 'magasin', H: 'semaine', P: 'partie' };
export const REM = '- P H - S P U - P HP - D P - UP H SP - P S - DP HP U P D H - SH P DS U S P - D UP HP SH - H SP D S DP P U -'.split(' ').map((w, i) => ({ id: i + 1, yes: w === '-' ? [] : w.split('').map((c) => TK[c]) }));
export const oui = (k) => REM.filter((r) => r.yes.includes(k)).length;
export const tri = (s) => { const on = TR.filter((k) => !!s[k]); const hit = (r) => r.yes.filter((k) => s[k]); const rows = REM.map((r) => (on.length && hit(r).length ? 'now' : on.length && r.yes.length ? 'pass' : 'left')); const n = (z) => rows.filter((r) => r === z).length;
  // the first of the list: most questions answered yes, then the order of the questions, then the place in the report
  const L = REM.filter((r) => hit(r).length).sort((a, b) => hit(b).length - hit(a).length || TR.indexOf(hit(a)[0]) - TR.indexOf(hit(b)[0]) || a.id - b.id); return { on, rows, now: n('now'), pass: n('pass'), left: n('left'), first: L.length ? L[0].id : null }; };
export const RN = {
  fr: { 2: 'Le calcul du vendredi n’a aucun test', 3: 'Chaque dimanche, un export est relancé à la main', 5: 'Sans réponse du transporteur, la commande s’arrête', 7: 'L’application vise une ancienne version d’Android', 10: 'Le montant de livraison est écrit dans cinq endroits', 12: 'Le journal technique garde les adresses des clients', 15: 'La bibliothèque des notifications n’est plus entretenue', 17: 'Deux commandes au même instant ont le même numéro', 22: 'Une facture s’affiche pour un autre client', 29: 'Quand le stock tombe à zéro, la commande se bloque', 31: 'La clé du service de paiement est écrite dans le code' },
  en: { 2: 'The Friday calculation has no test', 3: 'Every Sunday, an export is restarted by hand', 5: 'With no answer from the carrier, the order stops', 7: 'The application targets an old version of Android', 10: 'The delivery charge is written in five places', 12: 'The technical log keeps the customers’ addresses', 15: 'The notifications library is no longer maintained', 17: 'Two orders at the same instant get the same number', 22: 'An invoice is shown to another customer', 29: 'When stock falls to zero, the order gets stuck', 31: 'The key of the payment service is written in the code' },
  ar: { 2: 'حساب يوم الجمعة بلا أي اختبار', 3: 'كل أحد، يُعاد تشغيل تصدير باليد', 5: 'إذا لم يُجب الناقل، يتوقف الطلب', 7: 'التطبيق يستهدف نسخة قديمة من Android', 10: 'رسوم التوصيل مكتوبة في خمسة مواضع', 12: 'السجل التقني يحتفظ بعناوين الزبائن', 15: 'مكتبة الإشعارات لم تعد مُصانة', 17: 'طلبان في اللحظة نفسها يحملان الرقم نفسه', 22: 'فاتورة تظهر لزبون آخر', 29: 'حين يصل المخزون إلى الصفر، يتعطل الطلب', 31: 'مفتاح خدمة الدفع مكتوب داخل الشيفرة' },
};
export const SN = {
  fr: { donnees: 'Expose les données des clients', arret: 'Peut arrêter les commandes', magasin: 'Bloque la prochaine mise à jour', semaine: 'Revient chaque semaine', partie: 'Dans une partie à changer bientôt' },
  en: { donnees: 'Exposes customers’ data', arret: 'Can stop orders', magasin: 'Blocks the next store update', semaine: 'Comes back every week', partie: 'In a part to be changed soon' },
  ar: { donnees: 'تكشف بيانات الزبائن', arret: 'قد توقف الطلبات', magasin: 'تمنع التحديث القادم', semaine: 'تتكرر كل أسبوع', partie: 'في جزء سيتغيّر قريباً' },
};
const trSay = (l) => (s) => { const q = tri(s); const k = q.on.length; const T = REM.length; const J = list(l, q.on.map((x) => SN[l][x]));
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'question cochée', 'questions cochées')} sur ${TR.length} : ${J}.` : 'Aucune question cochée.'} Sur ${T} remarques, à traiter maintenant : ${q.now} ; à traiter en passant : ${q.pass} ; laissées : ${q.left}. ${k ? `La première de la liste était la n° ${q.first} du rapport : « ${RN.fr[q.first]} ».` : 'Il n’y a pas d’ordre, et personne ne commence.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'question', 'questions')} ticked out of ${TR.length}: ${J}.` : 'No question ticked.'} Out of ${T} remarks, to treat now: ${q.now}; when working in that part: ${q.pass}; left alone: ${q.left}. ${k ? `The first one on the list was no. ${q.first} in the report: “${RN.en[q.first]}”.` : 'There is no order, and nobody starts.'} ${EX.en}`;
  return `${k ? `الأسئلة المحدَّدة من أصل خمسة: ${qAr(k)}: ${J}.` : 'لم يُحدَّد أي سؤال.'} من بين ${T} ملاحظة، ما يُعالَج الآن: ${remAr(q.now)}؛ وما يُعالَج عند العمل في الجزء: ${remAr(q.pass)}؛ وما يُترك: ${remAr(q.left)}. ${k ? `وأول ملاحظة في القائمة كان رقمها في التقرير ${q.first === 2 ? 'اثنين' : arM(q.first) || q.first}: «${RN.ar[q.first]}».` : 'لا يوجد ترتيب، ولا أحد يبدأ.'} ${EX.ar}`; };

// ── 5. thirty libraries, month after month ────────────────────────────────
// M the month a new major version comes out · S the month a security notice is published · E the month the library stops being maintained
export const MO = { min: 0, max: 24, step: 1, def: 9 };
export const BIB = 'M2|M3 S11|S4|M5 E16||M1 S8|M6|S7 E20|M8||M4 S9|M10|E9|M7 S18|M11|S13|M12 E21||M6 S15|M14|S16|M9|M15 E22|M17|M23|M18 S23|M19|E14|M20 S24|'.split('|').map((w, i) => ({ id: i + 1, ...Object.fromEntries((w.match(/[MSE]\d+/g) || []).map((x) => [x[0], Number(x.slice(1))])) }));
// each library is counted once, in its most serious state
export const etatBib = (b, m) => ['E', 'S', 'M'].find((z) => b[z] !== undefined && b[z] <= m) || 'ok';
export const temps = (m) => { const rows = BIB.map((b) => etatBib(b, m)); const n = (z) => rows.filter((r) => r === z).length; return { m, rows, ok: n('ok'), retard: n('M'), avis: n('S'), fin: n('E') }; };
const moSay = (l) => (m) => { const q = temps(m); const T = BIB.length;
  if (l === 'fr') return `${m === 0 ? 'Le jour de la dernière mise à jour' : `${m} mois sans mise à jour`}. Sur ${T} bibliothèques, à jour : ${q.ok} ; en retard d’une version majeure : ${q.retard} ; avec un avis de sécurité connu : ${q.avis} ; plus entretenues : ${q.fin}. ${m === 0 ? 'Tout est neuf, pour l’instant.' : 'Personne n’a touché au code, et son état a changé.'} Un exemple, pas une prévision. ${EX.fr}`;
  if (l === 'en') return `${m === 0 ? 'The day of the last update' : `${m} ${s2(l, m, 'month', 'months')} without an update`}. Out of ${T} libraries, up to date: ${q.ok}; one major version behind: ${q.retard}; with a known security notice: ${q.avis}; no longer maintained: ${q.fin}. ${m === 0 ? 'Everything is new, for now.' : 'Nobody touched the code, and its state has changed.'} An example, not a forecast. ${EX.en}`;
  return `${m === 0 ? 'يوم آخر تحديث' : `بعد ${monthGenAr(m)} دون تحديث`}. من بين ${T} مكتبة برمجية، ما هو محدَّث: ${libAr(q.ok)}؛ وما تأخر عن إصدار رئيسي: ${libAr(q.retard)}؛ وما صدر بشأنه تنبيه أمني: ${libAr(q.avis)}؛ وما لم يعد مُصاناً: ${libAr(q.fin)}. ${m === 0 ? 'كل شيء جديد في الوقت الحالي.' : 'لم يلمس أحد الشيفرة، ومع ذلك تغيّرت حالتها.'} هذا مثال، لا توقّع. ${EX.ar}`; };

// ── lists for the captions ────────────────────────────────────────────────
const set = (L) => Object.fromEntries(L.map((k) => [k, true]));
const co = (l) => (l === 'fr' ? ' : ' : ': ');
export const listPreuves = (l) => [[], ['construire', 'historique', 'tests'], ['construire', 'comptes', 'historique', 'tests'], PR].map((L) => { const q = preuves(set(L)); return `${L.length}${co(l)}${q.done}/${q.open}`; }).join(' · ');
export const listPlans = (l) => PLANS.map((k) => { const q = plan(k); return `${LN[l][k]}${co(l)}${q.n}/${q.inc}/${q.regles}/${q.gel}`; }).join(' · ');
export const listCopies = (l) => [1, 3, 4, 5, 7, 9].map((n) => { const q = copies(n); return `${n}${co(l)}${q.retouches}/${q.verif}/${q.faux}`; }).join(' · ');
export const listTri = (l) => [[], ['donnees'], ['donnees', 'arret'], ['donnees', 'arret', 'magasin'], TR].map((L) => { const q = tri(set(L)); return `${L.length}${co(l)}${q.now}/${q.pass}/${q.left}`; }).join(' · ');
export const listTemps = (l) => [0, 3, 6, 9, 12, 18, 24].map((m) => { const q = temps(m); return `${m}${co(l)}${q.ok}/${q.retard}/${q.avis}/${q.fin}`; }).join(' · ');

const D = {
  fr: {
    cover: { eyebrow: 'Application · Algérie · 2027', title: ['Audit', 'de code', 'source'], titleSize: 112, subtitle: ['Le cadran donne l’heure.', 'Le mouvement dit la suite.'] },
    preuves: { l: 'fr', title: 'Huit preuves, sans lire une ligne', header: 'Quatorze questions que pose un propriétaire', alt: 'Huit poids de laiton numérotés, un par preuve. Une preuve vue est un poids accroché à sa chaîne ; une preuve qui manque est un poids posé sur le tapis. Dessous, quatorze questions : un rubis dans sa monture quand la question a sa réponse, un trou vide quand elle est ouverte, un tiret quand aucun code ne peut y répondre.', on: 'vue', off: 'à demander', asks: 'Les quatorze questions', st: ['répondue', 'ouverte', 'hors du code'], box: ['Répondues', 'Encore ouvertes', 'dont hors du code'], best: 'La preuve manquante la plus utile', tie: 'Parmi les plus utiles à demander', none: 'Aucune preuve ne manque', foot: 'Questions et preuves inventées. Exemple construit.' },
    plans: { l: 'fr', title: 'Garder, réparer, réécrire', header: 'Dix parties qui s’entraînent l’une l’autre', alt: 'Dix roues dentées numérotées, une par partie de l’application. Deux roues qui se touchent sont deux parties qui dépendent l’une de l’autre. Une étiquette nouée est une partie réparée ; une roue d’acier bleui est une partie réécrite ; une cloche de verre est une partie gelée. Dessous, le tableau des dix parties : test, règles connues du seul code, incidents, parties qui en dépendent, et ce que le plan en fait.', cols: ['test', 'règles', 'incidents', 'en dépendent', 'plan'], sort: ['gardée', 'réparée', 'réécrite'], key: ['un test la protège', 'réparée', 'réécrite', 'gelée'], box: ['Parties traitées', 'Incidents situés là, sur 20', 'Règles à écrire avant', 'Gelées au même moment'], foot: 'Situés là ne veut pas dire supprimés. Exemple construit.' },
    copies: { l: 'fr', title: 'La même règle, combien de fois ?', header: 'Les frais de livraison, changés six fois en un an', alt: 'Neuf petits cadrans d’émail, un par écran qui affiche les frais de livraison. Une couronne de remontage marque un cadran qui a sa propre copie de la règle ; les autres lisent la première. Quand un endroit a été oublié, son cadran montre une autre heure que les autres.', unit: ['endroits où', 'la règle est écrite'], unit1: ['seul endroit où', 'la règle est écrite'], st: ['écrite ici', 'lit la première', 'autre montant'], box: ['Retouches en un an', 'Vérifications', 'Écrans différents'], foot: 'Au-delà de trois endroits, un oubli par changement.', foot2: 'Règle de calcul choisie. Exemple construit.' },
    tri: { l: 'fr', title: 'Quarante-huit remarques', header: 'Cinq questions pour les mettre en ordre', alt: 'Cinq questions, chacune avec le nombre de remarques qui répondent oui. Dessous, quarante-huit étiquettes de papier numérotées comme dans le rapport. Une étiquette à rubis se traite maintenant ; une étiquette à aiguille se traite en passant dans la partie ; une étiquette grise est laissée.', yes: 'oui', on: 'cochée', off: 'non cochée', key: ['maintenant', 'en passant', 'laissée'], box: ['Maintenant', 'En passant', 'Laissées'], first: 'La première de la liste', none: ['Rien n’est coché : pas d’ordre,', 'et personne ne commence.'], foot: 'Les remarques sont inventées. Exemple construit.' },
    temps: { l: 'fr', title: 'Personne n’y touche, et pourtant', header: 'Trente bibliothèques, mois après mois', alt: 'Un grand cadran de vingt-quatre mois dont l’aiguille avance. Dessous, trente petites roues, une par bibliothèque : une roue de laiton est à jour, une roue avec une aiguille est en retard d’une version majeure, une roue avec une étiquette a un avis de sécurité connu, une roue en pointillé n’est plus entretenue.', unit: ['mois sans', 'mise à jour'], key: ['à jour', 'en retard', 'avis connu', 'plus entretenue'], box: ['À jour', 'Une version majeure de retard', 'Un avis de sécurité connu', 'Plus entretenues'], foot: 'Un exemple, pas une prévision. Exemple construit.' },
  },
  en: {
    cover: { eyebrow: 'Application · Algeria · 2027', title: ['Source', 'code', 'audit'], titleSize: 120, subtitle: ['The dial tells the time.', 'The movement tells the rest.'] },
    preuves: { l: 'en', title: 'Eight proofs, no code to read', header: 'Fourteen questions an owner asks', alt: 'Eight numbered brass weights, one for each proof. A proof you have seen is a weight hung on its chain; a missing proof is a weight resting on the cloth. Below, fourteen questions: a ruby in its setting when the question is answered, an empty hole when it is open, a dash when no code can answer it.', on: 'seen', off: 'to ask for', asks: 'The fourteen questions', st: ['answered', 'open', 'not in the code'], box: ['Answered', 'Still open', 'not in the code'], best: 'The most useful missing proof', tie: 'Among the most useful to ask for', none: 'No proof is missing', foot: 'Questions and proofs are invented. Constructed example.' },
    plans: { l: 'en', title: 'Keep, repair, rewrite', header: 'Ten parts that drive one another', alt: 'Ten numbered toothed wheels, one for each part of the application. Two wheels that touch are two parts that depend on each other. A tied label is a part being repaired; a blued-steel wheel is a part being rewritten; a glass dome is a frozen part. Below, the table of the ten parts: test, rules known only by the code, incidents, parts that depend on it, and what the plan does with it.', cols: ['test', 'rules', 'incidents', 'rely on it', 'plan'], sort: ['kept', 'repaired', 'rewritten'], key: ['protected by a test', 'repaired', 'rewritten', 'frozen'], box: ['Parts treated', 'Incidents there, out of 20', 'Rules to write first', 'Frozen at the same moment'], foot: 'Located there does not mean removed. Constructed example.' },
    copies: { l: 'en', title: 'The same rule, how many times?', header: 'The delivery charge, changed six times in a year', alt: 'Nine small enamel dials, one for each screen that shows the delivery charge. A winding crown marks a dial that has its own copy of the rule; the others read the first one. When a place has been forgotten, its dial shows a different time from the others.', unit: ['places where', 'the rule is written'], unit1: ['place where', 'the rule is written'], st: ['written here', 'reads the first', 'another amount'], box: ['Edits in a year', 'Checks on screen', 'Differing screens'], foot: 'Above three places, one is forgotten at each change.', foot2: 'A calculation rule we chose. Constructed example.' },
    tri: { l: 'en', title: 'Forty-eight remarks', header: 'Five questions to put them in order', alt: 'Five questions, each with the number of remarks that answer yes. Below, forty-eight paper labels numbered as in the report. A label with a ruby is treated now; a label with a clock hand is treated when somebody works in that part; a grey label is left alone.', yes: 'yes', on: 'ticked', off: 'not ticked', key: ['now', 'when there', 'left alone'], box: ['Now', 'When working there', 'Left alone'], first: 'The first one on the list', none: ['Nothing is ticked: no order,', 'and nobody starts.'], foot: 'The remarks are invented. Constructed example.' },
    temps: { l: 'en', title: 'Nobody touches it, and yet', header: 'Thirty libraries, month after month', alt: 'A large dial of twenty-four months with a hand that moves forward. Below, thirty small wheels, one for each library: a brass wheel is up to date, a wheel with a clock hand is one major version behind, a wheel with a label has a known security notice, a dotted wheel is no longer maintained.', unit: ['months without', 'an update'], unit1: ['month without', 'an update'], key: ['up to date', 'behind', 'known notice', 'unmaintained'], box: ['Up to date', 'One major version behind', 'A known security notice', 'No longer maintained'], foot: 'An example, not a forecast. Constructed example.' },
  },
  ar: {
    cover: { eyebrow: 'تطبيق · الجزائر · 2027', title: ['تدقيق', 'الشيفرة', 'المصدرية'], titleSize: 116, subtitle: ['وجه الساعة يعطي الوقت.', 'وآليتها تقول ما بعده.'] },
    preuves: { l: 'ar', title: 'ثمانية أدلة دون قراءة سطر واحد', header: 'أربعة عشر سؤالاً يطرحها صاحب التطبيق', alt: 'ثمانية أثقال نحاسية مرقّمة، واحد لكل دليل. الدليل الذي رأيته ثقل معلّق بسلسلته، والدليل الناقص ثقل موضوع على القماش. وتحتها أربعة عشر سؤالاً: ياقوتة في مكانها حين يُجاب عن السؤال، وثقب فارغ حين يبقى مفتوحاً، وشرطة حين لا تستطيع أي شيفرة أن تجيب عنه.', on: 'رأيته', off: 'يُطلب', asks: 'الأسئلة الأربعة عشر', st: ['أُجيب عنه', 'مفتوح', 'خارج الشيفرة'], box: ['أُجيب عنها', 'ما زالت مفتوحة', 'منها خارج الشيفرة'], best: 'أنفع دليل ناقص', tie: 'من أنفع الأدلة الناقصة', none: 'لا ينقص أي دليل', foot: 'الأسئلة والأدلة مؤلَّفة للصفحة. مثال مركّب.' },
    plans: { l: 'ar', title: 'إبقاء، إصلاح، إعادة كتابة', header: 'عشرة أجزاء يحرّك بعضها بعضاً', alt: 'عشر عجلات مسنّنة مرقّمة، واحدة لكل جزء من التطبيق. عجلتان متلامستان هما جزءان يعتمد أحدهما على الآخر. بطاقة مربوطة تعني جزءاً يُصلَح، وعجلة من الفولاذ الأزرق تعني جزءاً تُعاد كتابته، وغطاء من الزجاج يعني جزءاً مجمّداً. وتحتها جدول الأجزاء العشرة: الاختبار، والقواعد التي لا تعرفها إلا الشيفرة، والحوادث، والأجزاء التي تعتمد عليه، وما تفعله به الخطة.', cols: ['اختبار', 'قواعد', 'حوادث', 'تعتمد عليه', 'الخطة'], sort: ['يبقى', 'يُصلَح', 'يُكتب مجدداً'], key: ['يحميه اختبار', 'يُصلَح', 'يُكتب مجدداً', 'مجمّد'], box: ['الأجزاء المعنيّة', 'حوادث واقعة فيها، من 20', 'قواعد تُكتب قبل البدء', 'مجمّدة في الوقت نفسه'], foot: 'وقوع الحوادث فيها لا يعني زوالها. مثال مركّب.' },
    copies: { l: 'ar', title: 'القاعدة نفسها، كم مرة؟', header: 'رسوم التوصيل، تغيّرت ست مرات في سنة', alt: 'تسعة أوجه ساعات صغيرة من المينا، واحد لكل شاشة تعرض رسوم التوصيل. تاج الملء يدل على شاشة لها نسختها من القاعدة، أما الأخرى فتقرأ النسخة الأولى. وحين يُنسى موضع، تعرض ساعته وقتاً مختلفاً عن الباقي.', unit: ['عدد المواضع', 'التي كُتبت فيها القاعدة'], st: ['مكتوبة هنا', 'تقرأ الأولى', 'مبلغ آخر'], box: ['تعديلات في سنة', 'مراجعات على الشاشة', 'شاشات مختلفة'], foot: 'فوق ثلاثة مواضع، يُنسى موضع في كل تغيير.', foot2: 'قاعدة حساب اخترناها. مثال مركّب.' },
    tri: { l: 'ar', title: 'ثمانٍ وأربعون ملاحظة', header: 'خمسة أسئلة لترتيبها', alt: 'خمسة أسئلة، ومع كل سؤال عدد الملاحظات التي جوابها نعم. وتحتها ثمانٍ وأربعون بطاقة ورقية مرقّمة كما في التقرير. البطاقة ذات الياقوتة تُعالَج الآن، والبطاقة ذات العقرب تُعالَج عند العمل في الجزء، والبطاقة الرمادية تُترك.', yes: 'نعم', on: 'محدَّد', off: 'غير محدَّد', key: ['الآن', 'عند العمل فيه', 'تُترك'], box: ['الآن', 'عند العمل في الجزء', 'تُترك'], first: 'أول ملاحظة في القائمة', none: ['لم يُحدَّد أي سؤال: لا ترتيب،', 'ولا أحد يبدأ.'], foot: 'الملاحظات مؤلَّفة لهذه الصفحة. مثال مركّب.' },
    temps: { l: 'ar', title: 'لا أحد يلمسها، ومع ذلك تتغيّر', header: 'ثلاثون مكتبة برمجية، شهراً بعد شهر', alt: 'وجه ساعة كبير من أربعة وعشرين شهراً يتقدم عقربه. وتحته ثلاثون عجلة صغيرة، واحدة لكل مكتبة برمجية: عجلة نحاسية تعني أنها محدَّثة، وعجلة عليها عقرب تعني أنها متأخرة عن إصدار رئيسي، وعجلة معها بطاقة تعني أن تنبيهاً أمنياً صدر بشأنها، وعجلة منقّطة تعني أنها لم تعد مُصانة.', unit: ['عدد الأشهر', 'دون تحديث'], key: ['محدَّثة', 'متأخرة', 'تنبيه معروف', 'لم تعد مُصانة'], box: ['محدَّثة', 'متأخرة عن إصدار رئيسي', 'صدر بشأنها تنبيه أمني', 'لم تعد مُصانة'], foot: 'هذا مثال، لا توقّع. مثال مركّب.' },
  },
};
export const DRAWN = { ...D, fr: typo(D.fr) };

const C = {
  fr: {
    preuves: { label: 'Preuves que vous avez vues', options: PN.fr, say: prSay('fr') },
    plans: { label: 'Le plan', options: LN.fr, say: plSay('fr') },
    copies: { label: 'Endroits où la règle est écrite', format: (v) => `${v}`, say: liSay('fr') },
    tri: { label: 'On traite d’abord ce qui…', options: SN.fr, say: trSay('fr') },
    temps: { label: 'Mois sans mise à jour', format: (v) => `${v}`, say: moSay('fr') },
  },
  en: {
    preuves: { label: 'Proofs you have seen', options: PN.en, say: prSay('en') },
    plans: { label: 'The plan', options: LN.en, say: plSay('en') },
    copies: { label: 'Places where the rule is written', format: (v) => `${v}`, say: liSay('en') },
    tri: { label: 'Treat first what…', options: SN.en, say: trSay('en') },
    temps: { label: 'Months without an update', format: (v) => `${v}`, say: moSay('en') },
  },
  ar: {
    preuves: { label: 'الأدلة التي رأيتها', options: PN.ar, say: prSay('ar') },
    plans: { label: 'الخطة', options: LN.ar, say: plSay('ar') },
    copies: { label: 'المواضع التي كُتبت فيها القاعدة', format: (v) => `${v}`, say: liSay('ar') },
    tri: { label: 'نعالج أولاً الملاحظة التي', options: SN.ar, say: trSay('ar') },
    temps: { label: 'أشهر دون تحديث', format: (v) => `${v}`, say: moSay('ar') },
  },
};
export const CONTROLS = { ...C, fr: typo(C.fr) };
