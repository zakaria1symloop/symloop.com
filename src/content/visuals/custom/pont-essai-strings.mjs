// Data, arithmetic and words of the figures of pont-essai.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The distribution business and its ordering application, the thirty-six defects, the ten people, the
// twenty-seven remarks, the sixty lines, the forty users and every count are constructed examples: nothing here is a measure or a
// forecast. The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// Arabic: small counts in words, then the right form of the noun
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, sg, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const defAr = (n) => cnt(n, 'لا عيب', 'عيب واحد', 'عيبان', 'عيوب', 'عيباً', 'عيب', arM);
const defGenAr = (n) => (n === 1 ? 'عيباً واحداً' : n === 2 ? 'عيبين' : defAr(n));
const famAr = (n) => cnt(n, 'لا مجموعة', 'مجموعة واحدة', 'مجموعتان', 'مجموعات', 'مجموعة', 'مجموعة', arF);
export const persAr = (n) => cnt(n, 'لا أحد', 'شخص واحد', 'شخصان', 'أشخاص', 'شخصاً', 'شخص', arM);
export const remAr = (n) => cnt(n, 'لا ملاحظة', 'ملاحظة واحدة', 'ملاحظتان', 'ملاحظات', 'ملاحظة', 'ملاحظة', arF);
export const ligAr = (n) => cnt(n, 'لا سطر', 'سطر واحد', 'سطران', 'أسطر', 'سطراً', 'سطر', arM);
const ligGenAr = (n) => (n === 1 ? 'سطر واحد' : n === 2 ? 'سطرين' : ligAr(n));
const choseAr = (n) => cnt(n, 'لا شيء', 'أمر واحد', 'أمران', 'أمور', 'أمراً', 'أمر', arM);
const devAr = (n) => cnt(n, 'لا جهاز', 'جهاز واحد', 'جهازان', 'أجهزة', 'جهازاً', 'جهاز', arM);
export const useAr = (n) => cnt(n, 'لا مستخدم', 'مستخدم واحد', 'مستخدمان', 'مستخدمين', 'مستخدماً', 'مستخدم', arM);
const useAccAr = (n) => (n === 1 ? 'مستخدماً واحداً' : n === 2 ? 'مستخدمين اثنين' : useAr(n));
const low = (l, w) => (l === 'ar' || /^(iPhone|Android)/.test(w) ? w : w[0].toLowerCase() + w.slice(1));
const list = (l, L) => L.map((w) => low(l, w)).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
const sum = (L, f) => L.reduce((a, b) => a + f(b), 0);
// the family or the device that would show the most, among those not ticked
const bestOf = (L, s, count) => { const now = count(s); const miss = L.filter((k) => !s[k]).map((k) => ({ k, gain: count({ ...s, [k]: true }) - now })); const top = Math.max(0, ...miss.map((m) => m.gain)); const best = miss.filter((m) => m.gain === top && top > 0); return { best: best.length ? best[0].k : null, tie: best.length > 1, gain: top }; };

// ── the bend of the deck ──────────────────────────────────────────────────
// a beam resting on the two towers: the bend at x (0 to 1) under one load placed at a (0 to 1), equal to 1 in the middle for a load in the
// middle. Several loads add up. The drawing multiplies this bend so that it can be seen, and says so.
export const bend = (x, a) => { const [p, q] = x <= a ? [x, 1 - a] : [1 - x, a]; return 8 * p * q * (1 - q * q - p * p); };

// ── 1. six families of situations, thirty-six defects ─────────────────────
// a defect is seen when all the families it names have been played; "-" means that no family shows it
export const FA = ['jour', 'erreur', 'deux', 'reseau', 'droits', 'soir']; export const FA_DEF = { jour: true };
const FK = { J: 'jour', E: 'erreur', D: 'deux', R: 'reseau', A: 'droits', S: 'soir' };
export const DEFAUTS = 'J E A S R ED E D S ER J A R E DS S RS E D - A ES R E S DR J A E ER S D R RS AS -'.split(' ').map((w, i) => ({ id: i + 1, need: w === '-' ? [] : w.split('').map((c) => FK[c]) }));
export const JAMAIS = DEFAUTS.filter((d) => !d.need.length).length;
export const familles = (s) => { const has = (z) => DEFAUTS.map((d) => d.need.length > 0 && d.need.every((k) => z[k])); const n = (z) => has(z).filter(Boolean).length; const vus = n(s); return { on: FA.filter((k) => !!s[k]), rows: has(s), vus, apres: DEFAUTS.length - vus, ...bestOf(FA, s, n) }; };
export const FN = {
  fr: { jour: 'Une journée ordinaire', erreur: 'L’erreur', deux: 'Deux personnes en même temps', reseau: 'Le réseau qui part', droits: 'Qui voit et fait quoi', soir: 'Le soir : totaux, annulations, retours' },
  en: { jour: 'An ordinary day', erreur: 'The mistake', deux: 'Two people at the same moment', reseau: 'The network that goes', droits: 'Who sees and does what', soir: 'The evening: totals, cancellations, returns' },
  ar: { jour: 'يوم عادي', erreur: 'الخطأ في الإدخال', deux: 'شخصان في اللحظة نفسها', reseau: 'انقطاع الشبكة', droits: 'من يرى ماذا ومن يفعل ماذا', soir: 'المساء: المجاميع والإلغاءات والإرجاعات' },
};
// the same families, short enough for a painted card
export const FS = {
  fr: { jour: 'Une journée ordinaire', erreur: 'L’erreur', deux: 'Deux à la fois', reseau: 'Le réseau qui part', droits: 'Qui voit quoi', soir: 'Le soir, les retours' },
  en: { jour: 'An ordinary day', erreur: 'The mistake', deux: 'Two at once', reseau: 'The network that goes', droits: 'Who sees what', soir: 'The evening, returns' },
  ar: { jour: 'يوم عادي', erreur: 'الخطأ في الإدخال', deux: 'شخصان معاً', reseau: 'انقطاع الشبكة', droits: 'من يرى ماذا', soir: 'المساء والإرجاعات' },
};
const faSay = (l) => (s) => { const q = familles(s); const k = q.on.length; const T = FA.length; const J = q.on.map((x) => low(l, FN[l][x])).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; '); const M = q.best && low(l, FN[l][q.best]); const D = DEFAUTS.length;
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'famille jouée', 'familles jouées')} sur ${T} : ${J}.` : 'Aucune famille jouée.'} Sur ${D} défauts, vus avant l’ouverture : ${q.vus} ; rencontrés ensuite par les clients ou l’équipe : ${q.apres}, ${q.apres === JAMAIS ? 'ceux' : `dont ${JAMAIS}`} qu’aucune famille ne montre. ${M ? `${q.tie ? 'Parmi les familles qui en montreraient le plus' : 'La famille qui en montrerait le plus'} : ${M} (${q.gain} de plus).` : 'Un essai ne prouve jamais qu’il ne reste rien.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'family', 'families')} run out of ${T}: ${J}.` : 'No family run.'} Out of ${D} defects, seen before opening: ${q.vus}; met later by customers or staff: ${q.apres}, ${q.apres === JAMAIS ? 'the ones' : `including ${JAMAIS}`} that no family shows. ${M ? `${q.tie ? 'Among the families that would show the most' : 'The family that would show the most'}: ${M} (${q.gain} more).` : 'A test never proves that nothing is left.'} ${EX.en}`;
  return `${k ? `${k === T ? 'جُرّبت المجموعات الست كلها' : `جُرّبت ${famAr(k)} من أصل ست`}: ${J}.` : 'لم تُجرَّب أي مجموعة.'} من بين ${D} عيباً، ما شوهد قبل الافتتاح: ${defAr(q.vus)}؛ وما يصادفه الزبائن أو الفريق بعده: ${defAr(q.apres)}، ${q.apres === JAMAIS ? 'ولا تُظهرهما أي مجموعة' : 'ومنها عيبان لا تُظهرهما أي مجموعة'}. ${M ? `${q.tie ? 'من المجموعات التي تُظهر أكثر الآن' : 'المجموعة التي تُظهر أكثر الآن'}: ${M} (تضيف ${defGenAr(q.gain)}).` : 'لا يُثبت أي اختبار أنه لم يبقَ شيء.'} ${EX.ar}`; };

// ── 2. one check, four wordings, ten people ───────────────────────────────
// P says it passes · f says it fails for another reason · F says it fails and has found the real defect · ? asks what to look at
export const MOTS = ['tester', 'marche', 'douze', 'complete']; export const MO_DEF = 'marche';
const AVIS = { tester: 'P?P??fP??P', marche: 'PPPFPP?PPP', douze: 'PFF?PF?PF?', complete: 'FFFFFFFFFF' };
export const mots = (k) => { const rows = AVIS[k].split(''); const n = (z) => rows.filter((r) => z.includes(r)).length; return { k, rows, passe: n('P'), echoue: n('Ff'), demande: n('?'), trouve: n('F'), rejouable: k === 'complete' }; };
export const WN = {
  fr: { tester: '« Tester les commandes »', marche: '« Créer une commande et vérifier que ça marche »', douze: '« Commander 12 boîtes alors qu’il en reste 10 »', complete: 'La même, avec le départ, le résultat attendu et qui la joue' },
  en: { tester: '“Test the orders”', marche: '“Create an order and check that it works”', douze: '“Order 12 boxes when 10 are left”', complete: 'The same, with the starting data, the expected result and who runs it' },
  ar: { tester: '«اختبار الطلبات»', marche: '«إنشاء طلب والتأكد من أنه يعمل»', douze: '«طلب 12 علبة والمتبقي 10»', complete: 'السطر نفسه مع بيانات البداية والنتيجة المتوقعة ومن يجرّبه' },
};
const WX = {
  fr: { tester: 'Chacun a testé autre chose.', marche: 'Une seule personne a pensé à dépasser le stock.', douze: 'L’application accepte la commande, et la ligne ne dit pas si c’est normal.', complete: 'Le résultat attendu était écrit : le doute a disparu.' },
  en: { tester: 'Everybody tested something else.', marche: 'Only one person thought of going over the stock.', douze: 'The application accepts the order, and the line does not say whether that is right.', complete: 'The expected result was written: the doubt has gone.' },
  ar: { tester: 'كل واحد اختبر شيئاً آخر.', marche: 'شخص واحد فقط فكّر في تجاوز المخزون.', douze: 'التطبيق يقبل الطلب، والسطر لا يقول هل هذا صحيح.', complete: 'النتيجة المتوقعة مكتوبة، فزال الشك.' },
};
const moSay = (l) => (k) => { const q = mots(k); const name = WN[l][k];
  if (l === 'fr') return `${name}. Sur dix personnes, disent « passe » : ${q.passe} ; disent « échoue » : ${q.echoue} ; demandent quoi regarder : ${q.demande}. Ont trouvé le vrai défaut : ${q.trouve} sur 10. Rejouable à l’identique demain : ${q.rejouable ? 'oui' : 'non'}. ${WX.fr[k]} ${EX.fr}`;
  if (l === 'en') return `${name}. Out of ten people, say “pass”: ${q.passe}; say “fail”: ${q.echoue}; ask what to look at: ${q.demande}. Found the real defect: ${q.trouve} out of 10. Can be rerun identically tomorrow: ${q.rejouable ? 'yes' : 'no'}. ${WX.en[k]} ${EX.en}`;
  return `${name}. من بين عشرة أشخاص، من قالوا «نجح»: ${persAr(q.passe)}؛ ومن قالوا «فشل»: ${persAr(q.echoue)}؛ ومن سألوا إلى ماذا ينظرون: ${persAr(q.demande)}. ومن وجدوا العيب الحقيقي: ${persAr(q.trouve)}. هل يمكن إعادته غداً كما هو: ${q.rejouable ? 'نعم' : 'لا'}. ${WX.ar[k]} ${EX.ar}`; };

// ── 3. twenty-seven remarks, four answers ─────────────────────────────────
// first letter: A stops the work · G hinders, a detour exists · D detail. Second letter: N north depot · S south depot · R on the road · T everybody
export const REM = 'GN DT AS GR DN GT AR DS GS GR DR AT DN GN GS DR AR GT DT GR AS DN GN DR GS DS GR'.split(' ').map((w, i) => ({ id: i + 1, g: w[0], p: w[1] }));
export const GR = [{ k: 'N', n: 10 }, { k: 'S', n: 8 }, { k: 'R', n: 6 }]; export const GENS = sum(GR, (g) => g.n);
export const REP = ['tout', 'ecrit', 'partie', 'pas']; export const REP_DEF = 'ecrit';
export const reponse = (k) => { const G = { tout: ['N', 'S', 'R'], ecrit: ['N', 'S', 'R'], partie: ['N'], pas: [] }[k]; const part = sum(GR.filter((g) => G.includes(g.k)), (g) => g.n); const met = (r) => part > 0 && (r.p === 'T' || G.includes(r.p)); const n = (g) => REM.filter((r) => r.g === g && met(r)).length; const ecrites = k === 'tout' ? 0 : REM.length; return { k, groupes: G, part, reste: GENS - part, arret: n('A'), detour: n('G'), met: REM.filter((r) => r.g === 'A' && met(r)).map((r) => r.id), ecrites, perdues: REM.length - ecrites }; };
export const GRAV = { A: REM.filter((r) => r.g === 'A').length, G: REM.filter((r) => r.g === 'G').length, D: REM.filter((r) => r.g === 'D').length };
export const RN = {
  fr: { tout: 'Oui à tout', ecrit: 'Oui, avec les remarques écrites et datées', partie: 'Oui pour le dépôt Nord d’abord', pas: 'Pas encore' },
  en: { tout: 'Yes to everything', ecrit: 'Yes, with the issues written and dated', partie: 'Yes for the North depot first', pas: 'Not yet' },
  ar: { tout: 'نعم على كل شيء', ecrit: 'نعم، مع كتابة الملاحظات وتواريخها', partie: 'نعم لمستودع الشمال أولاً', pas: 'ليس بعد' },
};
const RX = {
  fr: { tout: 'Tout le monde commence, et chaque remarque reste dans la tête de celui qui l’a vue.', ecrit: 'Tout le monde commence, avec la liste de ce qui bloque sous les yeux.', partie: 'Un dépôt apprend, les deux autres groupes attendent leur tour.', pas: 'Personne ne rencontre de blocage, et personne ne gagne encore rien.' },
  en: { tout: 'Everybody starts, and each issue stays in the head of the person who saw it.', ecrit: 'Everybody starts, with the list of blockers in front of them.', partie: 'One depot learns, the two other groups wait for their turn.', pas: 'Nobody meets a blocker, and nobody gains anything yet.' },
  ar: { tout: 'الجميع يبدأ، وتبقى كل ملاحظة في رأس من رآها.', ecrit: 'الجميع يبدأ، وقائمة ما يمنع العمل أمام أعينهم.', partie: 'مستودع واحد يتعلّم، والمجموعتان الأخريان تنتظران دورهما.', pas: 'لا أحد يصادف مانعاً، ولا أحد يستفيد بعد.' },
};
const reSay = (l) => (k) => { const q = reponse(k); const T = REM.length;
  if (l === 'fr') return `${RN.fr[k]}. Commencent dimanche : ${q.part} ${s2(l, q.part, 'personne', 'personnes')} sur ${GENS} ; gardent l’ancien outil : ${q.reste}. Ces personnes rencontrent des remarques qui arrêtent le travail : ${q.arret} ; qui gênent, avec un détour : ${q.detour}. Sur ${T} remarques, écrites et suivies : ${q.ecrites} ; connues seulement de la personne qui les a vues : ${q.perdues}. ${RX.fr[k]} ${EX.fr}`;
  if (l === 'en') return `${RN.en[k]}. Starting on Sunday: ${q.part} people out of ${GENS}; keeping the old tool: ${q.reste}. Those people meet issues that stop the work: ${q.arret}; that slow it down, with a workaround: ${q.detour}. Out of ${T} issues, written and followed: ${q.ecrites}; known only to the person who saw them: ${q.perdues}. ${RX.en[k]} ${EX.en}`;
  return `${RN.ar[k]}. من بين ${GENS} شخصاً، من يبدأ يوم الأحد: ${persAr(q.part)}؛ ومن يبقى على الأداة القديمة: ${persAr(q.reste)}. الملاحظات المانعة التي يصادفها من بدأ: ${remAr(q.arret)}؛ والملاحظات المعيقة التي لها حل بديل: ${remAr(q.detour)}. من بين ${T} ملاحظة، ما كُتب ويُتابَع: ${remAr(q.ecrites)}؛ وما لا يعرفه إلا من رآه: ${remAr(q.perdues)}. ${RX.ar[k]} ${EX.ar}`; };

// ── 4. four deliveries of corrections, seven things that moved ────────────
// each one is seen from one line of the notebook only; the lines are played in order, money and stock first
export const LI = { min: 0, max: 20, step: 1, def: 6 }; export const LIGNES = 60; export const TOURS = 4;
export const BOUGE = [{ c: 1, l: 5 }, { c: 1, l: 13 }, { c: 2, l: 2 }, { c: 3, l: 6 }, { c: 3, l: 37 }, { c: 4, l: 10 }, { c: 4, l: 18 }];
export const rejeu = (n) => { const rows = BOUGE.map((b) => b.l <= n); const vus = rows.filter(Boolean).length; return { n, rows, vus, client: BOUGE.length - vus, total: n * TOURS }; };
export const BN = {
  fr: { 5: 'Le stock après une annulation', 13: 'La commande sans réseau', 2: 'Le total avec une remise', 6: 'Le retour de 3 articles sur 10', 37: 'Le bon de livraison en arabe', 10: 'Le numéro de la facture', 18: 'Les prix cachés au magasinier' },
  en: { 5: 'The stock after a cancellation', 13: 'The order taken with no network', 2: 'The total with a discount', 6: 'The return of 3 items out of 10', 37: 'The delivery note in Arabic', 10: 'The number of the invoice', 18: 'Prices hidden from the storekeeper' },
  ar: { 5: 'المخزون بعد إلغاء طلب', 13: 'الطلب المسجَّل دون شبكة', 2: 'المجموع مع تخفيض', 6: 'إرجاع ثلاث علب من عشر', 37: 'وصل التوصيل بالعربية', 10: 'رقم الفاتورة', 18: 'الأسعار المخفية عن عامل المستودع' },
};
const liSay = (l) => (n) => { const q = rejeu(n); const B = BOUGE.length; const X = LIGNES;
  if (l === 'fr') return `${n === 0 ? 'Aucune ancienne ligne rejouée' : `${n} ${s2(l, n, 'ancienne ligne rejouée', 'anciennes lignes rejouées')} sur ${X}`} après chaque livraison de corrections. Sur ${B} choses qui marchaient et qui se sont déréglées, vues le jour même : ${q.vus} ; revenues chez les clients : ${q.client}. Lignes rejouées en tout, sur les quatre livraisons : ${q.total}. ${EX.fr}`;
  if (l === 'en') return `${n === 0 ? 'No old line rerun' : `${n} old ${s2(l, n, 'line', 'lines')} out of ${X} rerun`} after each delivery of fixes. Out of ${B} things that worked and then broke, seen the same day: ${q.vus}; found by customers: ${q.client}. Lines rerun in all, over the four deliveries: ${q.total}. ${EX.en}`;
  return `${n === 0 ? 'لا يُعاد أي سطر قديم' : `إعادة ${ligGenAr(n)} من أصل ${X}`} بعد كل دفعة تصحيحات. من بين سبعة أمور كانت تعمل ثم تغيّرت، ما شوهد في اليوم نفسه: ${choseAr(q.vus)}؛ وما وصل إلى الزبائن: ${choseAr(q.client)}. مجموع الأسطر المعادة في الدفعات الأربع: ${ligAr(q.total)}. ${EX.ar}`; };

// ── 5. seven devices to borrow, forty users ───────────────────────────────
// a user counts as seen when each particular feature of their device has been tried at least once, even on two different devices
export const AP = ['android', 'vieux', 'petit', 'iphone', 'tablette', 'arabe', 'comptoir']; export const AP_DEF = { android: true, iphone: true };
const AK = { A: 'android', O: 'vieux', P: 'petit', I: 'iphone', T: 'tablette', R: 'arabe', C: 'comptoir' };
export const SITU = '9A 5AR 4O 3OP 3OR 2P 4I 1IR 5T 4C'.split(' ').map((w, i) => ({ id: i + 1, n: Number(w[0]), need: w.slice(1).split('').map((c) => AK[c]) }));
export const USERS = sum(SITU, (u) => u.n);
export const appareils = (s) => { const ok = (z) => SITU.map((u) => u.need.every((k) => z[k])); const n = (z) => sum(SITU.filter((u, i) => ok(z)[i]), (u) => u.n); const vus = n(s); return { on: AP.filter((k) => !!s[k]), rows: ok(s), vus, reste: USERS - vus, ...bestOf(AP, s, n) }; };
export const AN = {
  fr: { android: 'Un Android récent', vieux: 'Un Android de quelques années, presque plein', petit: 'Un petit écran', iphone: 'Un iPhone', tablette: 'La tablette du dépôt', arabe: 'Un téléphone réglé en arabe', comptoir: 'Le vieil ordinateur du comptoir' },
  en: { android: 'A recent Android phone', vieux: 'An Android a few years old, almost full', petit: 'A small screen', iphone: 'An iPhone', tablette: 'The depot tablet', arabe: 'A phone set in Arabic', comptoir: 'The old computer at the counter' },
  ar: { android: 'هاتف Android حديث', vieux: 'هاتف Android عمره سنوات وذاكرته شبه ممتلئة', petit: 'هاتف بشاشة صغيرة', iphone: 'هاتف iPhone', tablette: 'لوح المستودع', arabe: 'هاتف مضبوط على العربية', comptoir: 'حاسوب قديم في مكتب البيع' },
};
export const SI = {
  fr: ['Android récent', 'Android récent, en arabe', 'Android ancien, presque plein', 'Ancien et petit écran', 'Ancien, en arabe', 'Petit écran', 'iPhone', 'iPhone en arabe', 'Tablette du dépôt', 'Ordinateur du comptoir'],
  en: ['Recent Android', 'Recent Android, in Arabic', 'Old Android, almost full', 'Old, with a small screen', 'Old, in Arabic', 'Small screen', 'iPhone', 'iPhone in Arabic', 'Depot tablet', 'Counter computer'],
  ar: ['Android حديث', 'Android حديث بالعربية', 'Android قديم شبه ممتلئ', 'قديم بشاشة صغيرة', 'قديم بالعربية', 'شاشة صغيرة', 'iPhone', 'iPhone بالعربية', 'لوح المستودع', 'حاسوب مكتب البيع'],
};
const apSay = (l) => (s) => { const q = appareils(s); const k = q.on.length; const T = AP.length; const J = list(l, q.on.map((x) => AN[l][x])); const M = q.best && low(l, AN[l][q.best]);
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'appareil essayé', 'appareils essayés')} sur ${T} : ${J}.` : 'Aucun appareil essayé.'} Sur ${USERS} utilisateurs, situation vue au moins une fois : ${q.vus} ; pas encore vue : ${q.reste}. ${M ? `${q.tie ? 'À emprunter ensuite, parmi les plus utiles' : 'À emprunter ensuite'} : ${M} (${q.gain} ${s2(l, q.gain, 'personne', 'personnes')} de plus).` : k === T ? 'Chaque situation a été vue une fois : c’est un minimum, pas une preuve.' : 'Un appareil seul n’ajoute plus rien : il en faut deux.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'device', 'devices')} tried out of ${T}: ${J}.` : 'No device tried.'} Out of ${USERS} users, situation seen at least once: ${q.vus}; not seen yet: ${q.reste}. ${M ? `${q.tie ? 'To borrow next, among the most useful' : 'To borrow next'}: ${M} (${q.gain} more ${s2(l, q.gain, 'person', 'people')}).` : k === T ? 'Each situation has been seen once: that is a minimum, not a proof.' : 'One more device adds nothing on its own: it takes two.'} ${EX.en}`;
  return `${k ? `${k === T ? 'جُرّبت الأجهزة السبعة كلها' : `${k < 3 ? 'جُرّب' : 'جُرّبت'} ${devAr(k)} من أصل سبعة`}: ${J}.` : 'لم يُجرَّب أي جهاز.'} من بين ${USERS} مستخدماً، من شوهدت حالتهم مرة على الأقل: ${useAr(q.vus)}؛ ومن لم تُشاهَد حالتهم بعد: ${useAr(q.reste)}. ${M ? `${q.tie ? 'ما تستعيره بعد ذلك، من بين الأنفع' : 'ما تستعيره بعد ذلك'}: ${M} (يضيف ${useAccAr(q.gain)}).` : k === T ? 'كل حالة شوهدت مرة واحدة: هذا حد أدنى، لا دليل.' : 'جهاز واحد إضافي لا يضيف شيئاً وحده: يلزم جهازان.'} ${EX.ar}`; };

// ── lists for the captions ────────────────────────────────────────────────
const set = (L) => Object.fromEntries(L.map((k) => [k, true]));
const co = (l) => (l === 'fr' ? ' : ' : ': ');
export const listFamilles = (l) => span(0, FA.length).map((n) => { const q = familles(set(FA.slice(0, n))); return `${n}${co(l)}${q.vus}/${q.apres}`; }).join(' · ');
export const listMots = (l) => MOTS.map((k) => { const q = mots(k); return `${WN[l][k]}${co(l)}${q.passe}/${q.echoue}/${q.demande}/${q.trouve}`; }).join(' · ');
export const listReponses = (l) => REP.map((k) => { const q = reponse(k); return `${RN[l][k]}${co(l)}${q.part}/${q.arret}/${q.ecrites}/${q.perdues}`; }).join(' · ');
export const listRejeu = (l) => [0, 3, 6, 10, 13, 18, 20].map((n) => { const q = rejeu(n); return `${n}${co(l)}${q.vus}/${q.client}/${q.total}`; }).join(' · ');
export const listAppareils = (l) => [[], ['android'], ['android', 'iphone'], ['android', 'iphone', 'arabe'], AP].map((L) => { const q = appareils(set(L)); return `${L.length}${co(l)}${q.vus}/${q.reste}`; }).join(' · ');

const D = {
  fr: {
    cover: { eyebrow: 'Application · Algérie · 2027', title: ['Cahier', 'de recette', 'informatique'], titleSize: 98, subtitle: ['Avant d’ouvrir le pont,', 'les camions chargés.'] },
    familles: { l: 'fr', title: 'Quels camions faites-vous passer ?', header: 'Six familles de situations, trente-six défauts', alt: 'Un pont suspendu au-dessus d’une gorge, le matin avant son ouverture. Chaque famille de situations jouée est un camion chargé posé sur le tablier, et le tablier fléchit davantage à chaque camion. Dessous, trente-six repères : un drapeau orange levé est un défaut vu avant l’ouverture, un anneau vide est un défaut que quelqu’un rencontrera ensuite, un point d’interrogation est un défaut qu’aucune famille ne montre.', on: 'sur le pont', off: 'attend', asks: 'Les trente-six défauts', key: ['vu avant', 'rencontré après', 'aucune famille'], box: ['Vus avant l’ouverture', 'Rencontrés ensuite'], best: 'Le camion à ajouter maintenant', tie: 'Parmi les plus utiles à ajouter', none: 'Tout est passé, et il en reste deux', foot: 'La flèche du tablier est exagérée. Exemple construit.' },
    mots: { l: 'fr', title: 'La même vérification, quatre fois écrite', header: 'Dix personnes, une application, un vrai défaut', alt: 'Un camion traverse le pont suspendu. Sa charge dépend de la façon dont la ligne est écrite : le tablier bouge à peine sous une ligne vague, il fléchit nettement sous une ligne précise. Dessous, la ligne telle qu’elle est écrite, puis les dix personnes qui l’ont jouée : une coche pour « passe », un drapeau orange pour « échoue », un point d’interrogation pour « que dois-je regarder ? ».', card: 'La ligne du cahier', text: { tester: ['« Tester les commandes »'], marche: ['« Créer une commande', 'et vérifier que ça marche »'], douze: ['« Commander 12 boîtes', 'alors qu’il en reste 10 »'], complete: ['Départ : il reste 10 boîtes. Compte vendeur.', 'Action : commander 12 boîtes.', 'Attendu : refus, message « Il en reste 10 »,', 'et le stock est toujours à 10.', 'Jouée par : un vendeur, sur son téléphone.'] }, ten: 'Les dix personnes', key: ['passe', 'échoue', 'quoi regarder ?'], box: ['Disent « passe »', 'Disent « échoue »', 'Demandent', 'Ont trouvé le vrai défaut', 'Rejouable demain'], yes: 'oui', no: 'non', foot: 'La flèche du tablier est exagérée. Exemple construit.' },
    reponses: { l: 'fr', title: 'Vingt-sept remarques, quatre réponses', header: 'Vingt-quatre personnes devraient commencer dimanche', alt: 'Le pont suspendu, le jour de la décision. Chaque petite voiture est une personne qui commence dimanche. Le ruban est coupé quand la réponse est oui ; il reste tendu quand la réponse est « pas encore », et des cônes ferment l’entrée. Dessous, les vingt-sept remarques en drapeaux : rouge avec une barre quand le travail s’arrête, ocre quand un détour existe, gris pour un détail. Un drapeau sur une fiche numérotée est écrit ; un drapeau pâle sans fiche est connu d’une seule personne ; un cercle entoure les blocages rencontrés dimanche.', groups: { N: 'Dépôt Nord', S: 'Dépôt Sud', R: 'Sur la route' }, on: 'commence', off: 'attend', asks: 'Les vingt-sept remarques', key: ['arrête', 'gêne', 'détail', 'bloque dimanche'], box: ['Commencent dimanche', 'Gardent l’ancien outil', 'Blocages rencontrés', 'Détours à expliquer', 'Remarques écrites', 'Connues d’une personne'], foot: 'Aucune réponse n’est toujours la bonne. Exemple construit.' },
    rejeu: { l: 'fr', title: 'On corrige, puis on repasse', header: 'Quatre livraisons, sept choses qui se sont déréglées', alt: 'Une file de petits camions repasse sur le pont après chaque livraison de corrections : un camion par ancienne ligne rejouée. Dessous, sept choses qui marchaient et qui se sont déréglées, avec la livraison et la ligne du cahier qui les montre. Un drapeau orange veut dire que la chose est vue le jour même ; une petite voiture veut dire qu’un client la rencontre.', unit: ['anciennes lignes', 'rejouées chaque fois'], unit1: ['ancienne ligne', 'rejouée chaque fois'], cols: ['livraison', 'ligne', 'ce qui s’est déréglé'], st: ['le jour même', 'chez le client'], box: ['Vues le jour même', 'Chez les clients', 'Rejouées en tout'], foot: 'D’abord les lignes d’argent et de stock. Exemple construit.' },
    appareils: { l: 'fr', title: 'Sept appareils à emprunter une heure', header: 'Quarante utilisateurs, dix situations', alt: 'Des camions à plateau portent chacun un appareil sur le pont : téléphone récent, téléphone ancien, petit écran, iPhone, tablette, téléphone en arabe, ordinateur du comptoir. Dessous, les quarante utilisateurs rangés par situation : une petite voiture par personne, en couleur quand sa situation a été vue au moins une fois, pâle quand elle ne l’a pas été.', st: ['vue', 'pas vue'], box: ['Utilisateurs vus', 'Pas encore vus'], best: 'L’appareil à emprunter ensuite', tie: 'Parmi les plus utiles à emprunter', none: 'Chaque situation a été vue une fois', pair: 'Il en faut deux de plus', foot: 'Vu une fois ne veut pas dire sans défaut. Exemple construit.' },
  },
  en: {
    cover: { eyebrow: 'Application · Algeria · 2027', title: ['User', 'acceptance', 'testing'], titleSize: 112, subtitle: ['Before the bridge opens,', 'the loaded lorries.'] },
    familles: { l: 'en', title: 'Which lorries do you drive across?', header: 'Six families of situations, thirty-six defects', alt: 'A suspension bridge over a gorge, on the morning before it opens. Each family of situations that is run is a loaded lorry standing on the deck, and the deck bends more with each lorry. Below, thirty-six marks: a raised orange flag is a defect seen before opening, an empty ring is a defect that somebody will meet later, a question mark is a defect that no family shows.', on: 'on the bridge', off: 'waiting', asks: 'The thirty-six defects', key: ['seen before', 'met later', 'no family'], box: ['Seen before opening', 'Met later'], best: 'The lorry to add now', tie: 'Among the most useful to add', none: 'Everything went across, and two remain', foot: 'The bend of the deck is exaggerated. Constructed example.' },
    mots: { l: 'en', title: 'The same check, written four times', header: 'Ten people, one application, one real defect', alt: 'A lorry crosses the suspension bridge. Its load depends on how the line is written: the deck hardly moves under a vague line, and bends clearly under a precise one. Below, the line as it is written, then the ten people who run it: a tick for “pass”, an orange flag for “fail”, a question mark for “what should I look at?”.', card: 'The line in the notebook', text: { tester: ['“Test the orders”'], marche: ['“Create an order', 'and check that it works”'], douze: ['“Order 12 boxes', 'when 10 are left”'], complete: ['Start: 10 boxes left. Seller account.', 'Action: order 12 boxes.', 'Expected: refusal, message “10 left”,', 'and the stock still shows 10.', 'Run by: a seller, on their phone.'] }, ten: 'The ten people', key: ['pass', 'fail', 'look at what?'], box: ['Say “pass”', 'Say “fail”', 'Ask', 'Found the real defect', 'Same test tomorrow'], yes: 'yes', no: 'no', foot: 'The bend of the deck is exaggerated. Constructed example.' },
    reponses: { l: 'en', title: 'Twenty-seven issues, four answers', header: 'Twenty-four people are due to start on Sunday', alt: 'The suspension bridge on the day of the decision. Each small car is a person who starts on Sunday. The ribbon is cut when the answer is yes; it stays tied when the answer is “not yet”, and cones close the entrance. Below, the twenty-seven issues as flags: red with a bar when the work stops, ochre when a workaround exists, grey for a detail. A flag on a numbered card is written down; a faded flag without a card is known to one person only; a circle surrounds the blockers met on Sunday.', groups: { N: 'North depot', S: 'South depot', R: 'On the road' }, on: 'starts', off: 'waits', asks: 'The twenty-seven issues', key: ['stops', 'slows', 'detail', 'blocks on Sunday'], box: ['Start on Sunday', 'Keep the old tool', 'Blockers met', 'Workarounds to explain', 'Issues written', 'Known to one person'], foot: 'No answer is always the right one. Constructed example.' },
    rejeu: { l: 'en', title: 'Fix, then drive across again', header: 'Four deliveries, seven things that broke', alt: 'A line of small lorries crosses the bridge again after each delivery of fixes: one lorry for each old line rerun. Below, seven things that worked and then broke, with the delivery and the line of the notebook that shows them. An orange flag means that it is seen the same day; a small car means that a customer meets it.', unit: ['old lines', 'rerun each time'], unit1: ['old line', 'rerun each time'], cols: ['delivery', 'line', 'what broke'], st: ['same day', 'customer'], box: ['Seen the same day', 'At the customers’', 'Rerun in all'], foot: 'Money and stock lines come first. Constructed example.' },
    appareils: { l: 'en', title: 'Seven devices to borrow for an hour', header: 'Forty users, ten situations', alt: 'Flatbed lorries each carry a device across the bridge: a recent phone, an old phone, a small screen, an iPhone, a tablet, a phone in Arabic, the counter computer. Below, the forty users sorted by situation: one small car per person, in colour when their situation has been seen at least once, pale when it has not.', st: ['seen', 'not seen'], box: ['Users seen', 'Not seen yet'], best: 'The device to borrow next', tie: 'Among the most useful to borrow', none: 'Each situation has been seen once', pair: 'It takes two more', foot: 'Seen once does not mean free of defects. Constructed example.' },
  },
  ar: {
    cover: { eyebrow: 'تطبيق · الجزائر · 2027', title: ['اختبار', 'قبول', 'البرمجيات'], titleSize: 118, subtitle: ['قبل فتح الجسر،', 'تمرّ الشاحنات المحمَّلة.'] },
    familles: { l: 'ar', title: 'أي شاحنات تجعلها تعبر الجسر؟', header: 'ست مجموعات من المواقف، وستة وثلاثون عيباً', alt: 'جسر معلّق فوق وادٍ عميق، في الصباح الذي يسبق افتتاحه. كل مجموعة مواقف جُرّبت هي شاحنة محمَّلة تقف على سطح الجسر، ويزداد انحناء السطح مع كل شاحنة. وتحته ستة وثلاثون علامة: الراية البرتقالية المرفوعة عيب شوهد قبل الافتتاح، والحلقة الفارغة عيب سيصادفه شخص ما بعده، وعلامة الاستفهام عيب لا تُظهره أي مجموعة.', on: 'على الجسر', off: 'تنتظر', asks: 'العيوب الستة والثلاثون', key: ['شوهد قبل', 'يظهر بعد', 'لا تُظهره مجموعة'], box: ['شوهدت قبل الافتتاح', 'تظهر بعد الافتتاح'], best: 'الشاحنة التي تُضاف الآن', tie: 'من أنفع الشاحنات الآن', none: 'عبرت كل الشاحنات، وبقي عيبان', foot: 'انحناء الجسر مبالغ فيه للتوضيح. مثال مركّب.' },
    mots: { l: 'ar', title: 'التحقق نفسه، مكتوب أربع مرات', header: 'عشرة أشخاص، وتطبيق واحد، وعيب حقيقي واحد', alt: 'شاحنة تعبر الجسر المعلّق. حمولتها تتغيّر بحسب طريقة كتابة السطر: يكاد سطح الجسر لا يتحرك تحت سطر غامض، وينحني بوضوح تحت سطر دقيق. وتحته السطر كما كُتب، ثم الأشخاص العشرة الذين جرّبوه: علامة صح لمن قال «نجح»، وراية برتقالية لمن قال «فشل»، وعلامة استفهام لمن سأل «إلى ماذا أنظر؟».', card: 'السطر في دفتر الاختبار', text: { tester: ['«اختبار الطلبات»'], marche: ['«إنشاء طلب', 'والتأكد من أنه يعمل»'], douze: ['«طلب 12 علبة', 'والمتبقي 10»'], complete: ['البداية: المتبقي 10 علب، وحساب بائع.', 'الفعل: طلب 12 علبة.', 'النتيجة المتوقعة: رفض ورسالة «المتبقي 10»،', 'ويبقى المخزون عند 10.', 'من يجرّبه: بائع، على هاتفه.'] }, ten: 'الأشخاص العشرة', key: ['نجح', 'فشل', 'إلى ماذا أنظر؟'], box: ['قالوا «نجح»', 'قالوا «فشل»', 'سألوا', 'وجدوا العيب الحقيقي', 'يُعاد غداً كما هو'], yes: 'نعم', no: 'لا', foot: 'انحناء الجسر مبالغ فيه للتوضيح. مثال مركّب.' },
    reponses: { l: 'ar', title: 'سبع وعشرون ملاحظة، وأربعة أجوبة', header: 'أربعة وعشرون شخصاً من المقرر أن يبدؤوا يوم الأحد', alt: 'الجسر المعلّق يوم اتخاذ القرار. كل سيارة صغيرة شخص يبدأ يوم الأحد. يُقَصّ الشريط حين يكون الجواب نعم، ويبقى مشدوداً حين يكون الجواب «ليس بعد»، وتغلق أقماع المدخل. وتحته الملاحظات السبع والعشرون على شكل رايات: حمراء بخط حين يتوقف العمل، وصفراء حين يوجد حل بديل، ورمادية للتفاصيل. الراية فوق بطاقة مرقّمة ملاحظة مكتوبة، والراية الباهتة دون بطاقة لا يعرفها إلا شخص واحد، والدائرة تحيط بالموانع التي تُصادَف يوم الأحد.', groups: { N: 'مستودع الشمال', S: 'مستودع الجنوب', R: 'على الطريق' }, on: 'يبدأ', off: 'ينتظر', asks: 'الملاحظات السبع والعشرون', key: ['مانعة', 'معيقة', 'تفصيل', 'تمنع يوم الأحد'], box: ['يبدؤون يوم الأحد', 'على الأداة القديمة', 'موانع تُصادَف', 'حلول بديلة تُشرح', 'ملاحظات مكتوبة', 'يعرفها شخص واحد'], foot: 'لا يوجد جواب صحيح دائماً. مثال مركّب.' },
    rejeu: { l: 'ar', title: 'نصحّح، ثم نعبر من جديد', header: 'أربع دفعات تصحيح، وسبعة أمور تعطّلت', alt: 'صف من الشاحنات الصغيرة يعبر الجسر من جديد بعد كل دفعة تصحيحات: شاحنة لكل سطر قديم يُعاد. وتحته سبعة أمور كانت تعمل ثم تغيّرت، مع رقم الدفعة وسطر الدفتر الذي يُظهرها. الراية البرتقالية تعني أن الأمر شوهد في اليوم نفسه، والسيارة الصغيرة تعني أن زبوناً صادفه.', unit: ['عدد الأسطر القديمة', 'المعادة في كل مرة'], cols: ['الدفعة', 'السطر', 'ما الذي تعطّل'], st: ['في اليوم نفسه', 'عند الزبون'], box: ['شوهدت في يومها', 'وصلت إلى الزبائن', 'مجموع الأسطر المعادة'], foot: 'أسطر المال والمخزون أولاً. مثال مركّب.' },
    appareils: { l: 'ar', title: 'سبعة أجهزة تستعيرها ساعة واحدة', header: 'أربعون مستخدماً، وعشر حالات', alt: 'شاحنات مسطّحة تحمل كل واحدة جهازاً فوق الجسر: هاتف حديث، وهاتف قديم، وشاشة صغيرة، وهاتف iPhone، ولوح المستودع، وهاتف بالعربية، وحاسوب مكتب البيع. وتحتها المستخدمون الأربعون مرتّبون بحسب الحالة: سيارة صغيرة لكل شخص، ملوّنة حين شوهدت حالته مرة على الأقل، وباهتة حين لم تُشاهَد.', st: ['شوهدت', 'لم تُشاهَد'], box: ['شوهدت حالتهم', 'لم تُشاهَد بعد'], best: 'الجهاز الذي تستعيره بعد ذلك', tie: 'من أنفع الأجهزة الآن', none: 'شوهدت كل حالة مرة واحدة', pair: 'يلزم جهازان إضافيان', foot: 'المشاهدة مرة واحدة لا تعني غياب العيوب. مثال مركّب.' },
  },
};
export const DRAWN = { ...D, fr: typo(D.fr) };

const C = {
  fr: {
    familles: { label: 'Situations jouées avant l’ouverture', options: FN.fr, say: faSay('fr') },
    mots: { label: 'La ligne est écrite ainsi', options: WN.fr, say: moSay('fr') },
    reponses: { label: 'Votre réponse', options: RN.fr, say: reSay('fr') },
    rejeu: { label: 'Anciennes lignes rejouées', format: (v) => `${v}`, say: liSay('fr') },
    appareils: { label: 'Appareils essayés', options: AN.fr, say: apSay('fr') },
  },
  en: {
    familles: { label: 'Situations run before opening', options: FN.en, say: faSay('en') },
    mots: { label: 'The line is written like this', options: WN.en, say: moSay('en') },
    reponses: { label: 'Your answer', options: RN.en, say: reSay('en') },
    rejeu: { label: 'Old lines rerun', format: (v) => `${v}`, say: liSay('en') },
    appareils: { label: 'Devices tried', options: AN.en, say: apSay('en') },
  },
  ar: {
    familles: { label: 'المواقف المجرَّبة قبل الافتتاح', options: FN.ar, say: faSay('ar') },
    mots: { label: 'كُتب السطر هكذا', options: WN.ar, say: moSay('ar') },
    reponses: { label: 'جوابك', options: RN.ar, say: reSay('ar') },
    rejeu: { label: 'الأسطر القديمة المعادة', format: (v) => `${v}`, say: liSay('ar') },
    appareils: { label: 'الأجهزة المجرَّبة', options: AN.ar, say: apSay('ar') },
  },
};
export const CONTROLS = { ...C, fr: typo(C.fr) };
