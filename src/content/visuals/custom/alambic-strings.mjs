// Data, arithmetic and words of the figures of alambic.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The person and their idea, the twelve pieces, the thirty incidents, the twenty-four customers, the eight
// ingredients and the months are constructed examples: nothing here is a measure, a forecast or legal advice. The figures, the
// sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// Arabic: small counts in words, then the right form of the noun
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, sg, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const itemAr = (n) => cnt(n, 'لا شيء', 'عنصر واحد', 'عنصران', 'عناصر', 'عنصراً', 'عنصر', arM);
export const incAr = (n) => cnt(n, 'لا حادثة', 'حادثة واحدة', 'حادثتان', 'حوادث', 'حادثة', 'حادثة', arF);
const habAr = (n) => cnt(n, 'لا عادة', 'عادة واحدة', 'عادتان', 'عادات', 'عادة', 'عادة', arF);
export const persAr = (n) => cnt(n, 'لا أحد', 'شخص واحد', 'شخصان', 'أشخاص', 'شخصاً', 'شخص', arM);
export const persAccAr = (n) => cnt(n, 'لا أحد', 'شخصاً واحداً', 'شخصين', 'أشخاص', 'شخصاً', 'شخص', arM);
const funAr = (n) => cnt(n, 'لا وظيفة', 'وظيفة واحدة', 'وظيفتان', 'وظائف', 'وظيفة', 'وظيفة', arF);
const callAr = (n) => cnt(n, 'لا طلب', 'طلب واحد', 'طلبان', 'طلبات', 'طلباً', 'طلب', arM);
const doAr = (n) => cnt(n, 'لا شيء', 'عمل واحد', 'عملان', 'أعمال', 'عملاً', 'عمل', arM);
const partAr = (n) => cnt(n, 'لا شريك', 'شريك واحد', 'شريكان', 'شركاء', 'شريكاً', 'شريك', arM);
const ruleAr = (n) => cnt(n, 'لا قاعدة', 'قاعدة واحدة', 'قاعدتان', 'قواعد', 'قاعدة', 'قاعدة', arF);
const compAr = (n) => cnt(n, 'لا شكوى', 'شكوى واحدة', 'شكويان', 'شكاوى', 'شكوى', 'شكوى', arF);
const custAr = (n) => cnt(n, 'لا زبون', 'زبون واحد', 'زبونان', 'زبائن', 'زبوناً', 'زبون', arM);
export const monthAr = (n) => cnt(n, 'صفر', 'شهر واحد', 'شهران', 'أشهر', 'شهراً', 'شهر', arM);
const monthGenAr = (n) => (n === 1 ? 'شهر واحد' : n === 2 ? 'شهرين' : monthAr(n));
const low = (l, w) => (l === 'ar' || /^(INAPI)/.test(w) ? w : w[0].toLowerCase() + w.slice(1));
const list = (l, L) => L.map((w) => low(l, w)).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. who hears what: twelve pieces of one project, seven people ─────────
// s shown · r on written request · k kept
export const PIECES = ['prob', 'qui', 'prom', 'ecr', 'regle', 'liste', 'chif', 'nom', 'comp', 'cles', 'cli', 'suite'];
export const GENS = ['ami', 'client', 'premier', 'construit', 'invest', 'partenaire', 'magasin']; export const GENS_DEF = 'premier';
const WHO = { ami: 'ssskkkkkkkkk', client: 'ssskkkkkkkks', premier: 'sssrrkkkkkks', construit: 'ssssskrsrkks', invest: 'ssssrrssrkks', partenaire: 'ssssrkkskkks', magasin: 'sssskkkskkkk' };
export const partage = (k) => { const rows = WHO[k].split(''); const of = (c) => PIECES.filter((p, i) => rows[i] === c); return { rows, s: of('s'), r: of('r'), k: of('k') }; };
export const PN = {
  fr: { prob: 'Le problème', qui: 'Pour qui', prom: 'La promesse en une phrase', ecr: 'Les écrans', regle: 'La règle détaillée', liste: 'La liste des partenaires', chif: 'Les chiffres', nom: 'Le nom', comp: 'Les comptes', cles: 'Les clés', cli: 'Les données des clients', suite: 'La prochaine étape' },
  en: { prob: 'The problem', qui: 'Who it is for', prom: 'The promise in one sentence', ecr: 'The screens', regle: 'The detailed rule', liste: 'The list of partners', chif: 'The figures', nom: 'The name', comp: 'The accounts', cles: 'The keys', cli: 'The customers’ data', suite: 'The next step' },
  ar: { prob: 'المشكلة', qui: 'لمن هو التطبيق', prom: 'الوعد في جملة واحدة', ecr: 'الشاشات', regle: 'القاعدة المفصّلة', liste: 'قائمة الشركاء', chif: 'الأرقام', nom: 'الاسم', comp: 'الحسابات', cles: 'المفاتيح', cli: 'بيانات الزبائن', suite: 'الخطوة التالية' },
};
// the same pieces, cut in two lines for a drawer
export const PL = {
  fr: { prob: ['Le problème'], qui: ['Pour qui'], prom: ['La promesse', 'en une phrase'], ecr: ['Les écrans'], regle: ['La règle', 'détaillée'], liste: ['La liste des', 'partenaires'], chif: ['Les chiffres'], nom: ['Le nom'], comp: ['Les comptes'], cles: ['Les clés'], cli: ['Les données', 'des clients'], suite: ['La prochaine', 'étape'] },
  en: { prob: ['The problem'], qui: ['Who it is for'], prom: ['The promise,', 'one sentence'], ecr: ['The screens'], regle: ['The detailed', 'rule'], liste: ['The list of', 'partners'], chif: ['The figures'], nom: ['The name'], comp: ['The accounts'], cles: ['The keys'], cli: ['Customers’', 'data'], suite: ['The next step'] },
  ar: { prob: ['المشكلة'], qui: ['لمن هو', 'التطبيق'], prom: ['الوعد في', 'جملة واحدة'], ecr: ['الشاشات'], regle: ['القاعدة', 'المفصّلة'], liste: ['قائمة الشركاء'], chif: ['الأرقام'], nom: ['الاسم'], comp: ['الحسابات'], cles: ['المفاتيح'], cli: ['بيانات الزبائن'], suite: ['الخطوة التالية'] },
};
export const GN = {
  fr: { ami: 'Un ami', client: 'Un futur client', premier: 'L’entreprise, premier échange', construit: 'L’entreprise qui construit', invest: 'Un investisseur, une banque', partenaire: 'Un partenaire du réseau', magasin: 'La page publique du magasin' },
  en: { ami: 'A friend', client: 'A future customer', premier: 'The company, first exchange', construit: 'The company that builds', invest: 'An investor, a bank', partenaire: 'A partner in the network', magasin: 'The public page on the store' },
  ar: { ami: 'صديق', client: 'زبون محتمل', premier: 'الشركة، أول تواصل', construit: 'الشركة التي تبني', invest: 'مستثمر أو بنك', partenaire: 'شريك في الشبكة', magasin: 'الصفحة العامة في المتجر' },
};
export const SAY = {
  fr: {
    ami: 'Je cherche à faire venir un artisan chez les gens le jour promis. Connaissez-vous quelqu’un qui a attendu pour rien ?',
    client: 'La dernière fois qu’un artisan n’est pas venu, qu’avez-vous fait ensuite ?',
    premier: 'Voici le problème, pour qui, et la promesse. Les écrans et la règle viendront après un accord écrit. Que vous manque-t-il pour répondre ?',
    construit: 'Voici les écrans et la règle détaillée. Les comptes sont à mon nom, chaque accès porte un nom, et les essais se font avec des personnes inventées.',
    invest: 'Voici le problème, ce que j’ai vérifié et ce que je demande. La règle et la liste existent : je les montre sur demande écrite.',
    partenaire: 'Voici ce que vous verrez, ce que vous ferez, et la règle qui vous concerne. Le reste du réseau n’est pas dans ce document.',
    magasin: 'Un artisan vérifié vient le jour promis. Voici les écrans et ce que vous pouvez faire.',
  },
  en: {
    ami: 'I am trying to get a craftsperson to people’s homes on the day promised. Do you know somebody who waited for nothing?',
    client: 'The last time a craftsperson did not come, what did you do next?',
    premier: 'Here is the problem, who it is for, and the promise. The screens and the rule will follow a written agreement. What do you still need to answer me?',
    construit: 'Here are the screens and the detailed rule. The accounts are in my name, each access carries a name, and the tests use invented people.',
    invest: 'Here is the problem, what I have checked and what I am asking for. The rule and the list exist: I show them on written request.',
    partenaire: 'Here is what you will see, what you will do, and the rule that concerns you. The rest of the network is not in this document.',
    magasin: 'A verified craftsperson comes on the day promised. Here are the screens and what you can do.',
  },
  ar: {
    ami: 'أحاول أن يصل الحرفي إلى بيوت الناس في اليوم الموعود. هل تعرف أحداً انتظر بلا فائدة؟',
    client: 'في آخر مرة لم يأتِ فيها الحرفي، ماذا فعلت بعد ذلك؟',
    premier: 'هذه هي المشكلة، ولمن الحل، والوعد. أما الشاشات والقاعدة فتأتي بعد اتفاق مكتوب. ماذا ينقصكم لتجيبوني؟',
    construit: 'هذه هي الشاشات والقاعدة المفصّلة. الحسابات باسمي، وكل دخول يحمل اسم صاحبه، والاختبارات تُجرى بأشخاص مختلَقين.',
    invest: 'هذه هي المشكلة، وما تحققت منه، وما أطلبه. القاعدة والقائمة موجودتان: أعرضهما بطلب مكتوب.',
    partenaire: 'هذا ما ستراه، وما ستفعله، والقاعدة التي تخصك. أما باقي الشبكة فليس في هذه الوثيقة.',
    magasin: 'حرفي متحقَّق منه يأتي في اليوم الموعود. هذه هي الشاشات، وهذا ما يمكنك فعله.',
  },
};
const geSay = (l) => (k) => { const q = partage(k); const J = (L) => (L.length ? ` (${list(l, L.map((p) => PN[l][p]))})` : ''); const T = PIECES.length;
  if (l === 'fr') return `${GN.fr[k]}. Sur ${T} éléments, montrés : ${q.s.length}${J(q.s)} ; sur demande écrite : ${q.r.length}${J(q.r)} ; gardés : ${q.k.length}. Ce que l’on peut dire : « ${SAY.fr[k]} » ${EX.fr}`;
  if (l === 'en') return `${GN.en[k]}. Out of ${T} pieces, shown: ${q.s.length}${J(q.s)}; on written request: ${q.r.length}${J(q.r)}; kept: ${q.k.length}. What can be said: “${SAY.en[k]}” ${EX.en}`;
  return `${GN.ar[k]}. من بين ${T} عنصراً، ما يُعرض: ${itemAr(q.s.length)}${J(q.s)}؛ وما يُعطى بطلب مكتوب: ${itemAr(q.r.length)}${J(q.r)}؛ وما يُحفظ: ${itemAr(q.k.length)}. ما يمكن قوله: «${SAY.ar[k]}» ${EX.ar}`; };

// ── 2. thirty ways to lose a project, seven habits ────────────────────────
// each incident names the habits that are needed, all together, so that it no longer takes the project away; - means that no habit does
export const HA = ['comptes', 'code', 'acces', 'inventees', 'trace', 'accord', 'nom']; export const HA_DEF = { accord: true };
const HK = { C: 'comptes', K: 'code', A: 'acces', I: 'inventees', T: 'trace', R: 'accord', N: 'nom' };
export const INCIDENTS = 'C C C C CA K K K KA K A A A AI I I I T T T TR TR R R N N N - - -'.split(' ').map((w, i) => ({ id: i + 1, need: w === '-' ? null : w.split('').map((c) => HK[c]) }));
export const pertes = (s) => { const rows = INCIDENTS.map((x) => (!x.need ? 'rien' : x.need.every((h) => s[h]) ? 'ferme' : 'ouvert')); const n = (k) => rows.filter((r) => r === k).length; return { on: HA.filter((h) => !!s[h]), rows, ferme: n('ferme'), ouvert: n('ouvert') + n('rien'), rien: n('rien') }; };
export const seule = (h) => pertes({ [h]: true }).ferme;
export const HN = {
  fr: { comptes: 'Les comptes ouverts à votre nom', code: 'Le code déposé chaque semaine chez vous', acces: 'Un accès nominatif par personne', inventees: 'Des données inventées pour les essais', trace: 'Une trace datée, envoyée à plusieurs', accord: 'Un accord écrit, lu par un avocat', nom: 'Le nom vérifié et demandé à l’INAPI' },
  en: { comptes: 'Accounts opened in your name', code: 'Code stored each week in your space', acces: 'One named access per person', inventees: 'Invented data for the tests', trace: 'A dated record, sent to several people', accord: 'A written agreement, read by a lawyer', nom: 'Name checked, then requested at INAPI' },
  ar: { comptes: 'الحسابات مفتوحة باسمك', code: 'الشيفرة تُودَع كل أسبوع عندك', acces: 'دخول باسم كل شخص', inventees: 'بيانات مختلَقة للاختبارات', trace: 'أثر مؤرَّخ يُرسَل إلى عدة أشخاص', accord: 'اتفاق مكتوب قرأه محامٍ', nom: 'الاسم متحقَّق منه ومطلوب لدى INAPI' },
};
const haSay = (l) => (s) => { const q = pertes(s); const k = q.on.length; const T = INCIDENTS.length; const J = list(l, q.on.map((x) => HN[l][x])); const all = k === HA.length;
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'habitude', 'habitudes')} en place sur ${HA.length} : ${J}.` : 'Aucune habitude en place.'} Sur ${T} incidents, fermés : ${q.ferme} ; encore ouverts : ${q.ouvert}, dont ${q.rien} qu’aucune habitude ne ferme. ${all ? 'Les derniers se jouent ailleurs : dans le service rendu, et dans ce que vous ajoutez.' : 'Chaque habitude absente laisse passer ses propres incidents.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'habit', 'habits')} in place out of ${HA.length}: ${J}.` : 'No habit in place.'} Out of ${T} incidents, closed: ${q.ferme}; still open: ${q.ouvert}, including ${q.rien} that no habit closes. ${all ? 'The last ones are settled elsewhere: in the service you give, and in what you add.' : 'Each missing habit lets its own incidents through.'} ${EX.en}`;
  return `${k ? `العادات القائمة من أصل سبع: ${habAr(k)}: ${J}.` : 'لا توجد أي عادة.'} من بين ${T} حادثة، ما أُغلق: ${incAr(q.ferme)}؛ وما بقي مفتوحاً: ${incAr(q.ouvert)}، ومنها ${incAr(q.rien)} لا تغلقها أي عادة. ${all ? 'الحوادث الأخيرة تُحسم في مكان آخر: في الخدمة التي تقدمها، وفيما تضيفه.' : 'كل عادة غائبة تترك حوادثها تمرّ.'} ${EX.ar}`; };

// ── 3. the cost of silence: twenty-four future customers ──────────────────
// b the need is confirmed · e the need is elsewhere · u1 planned function 1 is useless · m1 a function is missing · d already uses something else
// * would be able and willing to build the same thing
export const SI = { min: 0, max: 24, step: 1, def: 12 };
export const PREVUES = 12;
export const CLIENTS = 'b d u1 e b m1* u2 b d u1 m2 b u3 e b m1 d* u4 b u2 e m3 u5 b'.split(' ').map((w, i) => ({ id: i + 1, k: w[0], f: Number((w.match(/\d+/) || [0])[0]), able: w.includes('*') }));
export const silence = (n) => { const L = CLIENTS.slice(0, n); const c = (k) => L.filter((x) => x.k === k).length; const u = (k) => new Set(L.filter((x) => x.k === k).map((x) => x.f)).size; return { n, besoin: c('b'), ailleurs: c('e'), autre: c('d'), moins: u('u'), plus: u('m'), able: L.filter((x) => x.able).length }; };
const siSay = (l) => (n) => { const q = silence(n);
  if (l === 'fr') return `${n === 0 ? 'Aucun futur client questionné' : `${n} ${s2(l, n, 'futur client questionné', 'futurs clients questionnés')}`}. Appris : besoin confirmé, ${q.besoin} ; besoin ailleurs, ${q.ailleurs} ; utilise déjà autre chose, ${q.autre}. Fonctions abandonnées avant d’être construites : ${q.moins} sur ${PREVUES} ; fonctions qui manquaient : ${q.plus}. Personnes capables de construire la même chose qui ont entendu le problème : ${q.able} ; qui ont entendu la recette : 0. ${n === 0 ? 'Personne n’a rien entendu, et vous n’avez rien appris.' : 'Comparez les deux colonnes, et décidez.'} ${EX.fr}`;
  if (l === 'en') return `${n === 0 ? 'No future customer questioned' : `${n} future ${s2(l, n, 'customer', 'customers')} questioned`}. Learned: need confirmed, ${q.besoin}; need elsewhere, ${q.ailleurs}; already uses something else, ${q.autre}. Functions dropped before being built: ${q.moins} out of ${PREVUES}; functions that were missing: ${q.plus}. People able to build the same thing who heard the problem: ${q.able}; who heard the recipe: 0. ${n === 0 ? 'Nobody has heard anything, and you have learned nothing.' : 'Compare the two sides, and decide.'} ${EX.en}`;
  return `${n === 0 ? 'لم يُسأل أي زبون محتمل' : `الزبائن المحتملون الذين سُئلوا: ${persAr(n)}`}. ما تعلّمناه: حاجة مؤكَّدة: ${persAr(q.besoin)}؛ وحاجة في مكان آخر: ${persAr(q.ailleurs)}؛ ومن يستعمل شيئاً آخر: ${persAr(q.autre)}. الوظائف المتروكة قبل بنائها، من أصل ${PREVUES}: ${funAr(q.moins)}؛ والوظائف التي كانت ناقصة: ${funAr(q.plus)}. القادرون على بناء الشيء نفسه ممن سمعوا المشكلة: ${persAr(q.able)}؛ وممن سمعوا الوصفة: لا أحد. ${n === 0 ? 'لم يسمع أحد شيئاً، ولم تتعلم شيئاً.' : 'قارن بين الجانبين، ثم قرّر.'} ${EX.ar}`; };

// ── 4. in the phone or on the server: eight ingredients ───────────────────
export const IG = ['prix', 'ordre', 'liste', 'cle', 'cli', 'textes', 'controles', 'derniere']; export const IG_DEF = { ordre: true, liste: true, cle: true, textes: true };
export const SECRET = ['prix', 'ordre', 'liste', 'cle', 'cli'];
// six things a person may want to do without a network, and what must already be in the phone for each
export const GESTES = [['textes'], ['textes', 'controles'], ['textes', 'derniere'], ['textes', 'prix'], ['textes', 'liste'], ['textes', 'liste', 'ordre']];
export const lieu = (s) => { const on = IG.filter((k) => !!s[k]); return { on, lu: on.length, garder: on.filter((k) => SECRET.includes(k)).length, seul: GESTES.filter((g) => g.every((k) => s[k])).length,
  // one search: texts and pictures (2), two form fields checked (2), the sorted and priced list (1), the paid service (1), the return to the list (1)
  appels: (s.textes ? 0 : 2) + (s.controles ? 0 : 2) + (s.prix && s.ordre && s.liste ? 0 : 1) + (s.cle ? 0 : 1) + (s.derniere ? 0 : 1) }; };
export const IN = {
  fr: { prix: 'La règle de prix', ordre: 'L’ordre des résultats', liste: 'La liste des partenaires et leurs numéros', cle: 'La clé d’un service payant', cli: 'Le fichier des clients', textes: 'Les textes et images des écrans', controles: 'Les vérifications des formulaires', derniere: 'La dernière liste consultée' },
  en: { prix: 'The price rule', ordre: 'The order of the results', liste: 'The list of partners and their numbers', cle: 'The key of a paid service', cli: 'The customers’ file', textes: 'The texts and pictures of the screens', controles: 'The checks on the forms', derniere: 'The last list viewed' },
  ar: { prix: 'قاعدة السعر', ordre: 'ترتيب النتائج', liste: 'قائمة الشركاء وأرقامهم', cle: 'مفتاح خدمة مدفوعة', cli: 'ملف الزبائن', textes: 'نصوص الشاشات وصورها', controles: 'فحص الاستمارات', derniere: 'آخر قائمة شوهدت' },
};
const luSay = (l) => (s) => { const q = lieu(s); const k = q.on.length; const J = list(l, q.on.map((x) => IN[l][x]));
  const good = q.garder === 0 && s.textes && s.controles && s.derniere;
  if (l === 'fr') return `${k ? `Dans le téléphone, ${k} ${s2(l, k, 'ingrédient', 'ingrédients')} sur ${IG.length} : ${J}.` : 'Rien dans le téléphone : tout est sur le serveur.'} Lisibles par quelqu’un qui ouvre l’application installée : ${q.lu}, dont ${q.garder || 'aucun'} à garder chez vous. Gestes possibles sans réseau : ${q.seul} sur ${GESTES.length}. Demandes au serveur pour une recherche : ${q.appels}. ${good ? 'La recette et les clés sont au serveur, le confort est dans la poche.' : q.garder ? 'Ce qui doit rester secret n’a pas sa place dans le téléphone.' : 'Rien de secret ne sort, mais la personne attend le réseau.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `In the phone, ${k} ${s2(l, k, 'ingredient', 'ingredients')} out of ${IG.length}: ${J}.` : 'Nothing in the phone: everything is on the server.'} Readable by somebody who opens the installed app: ${q.lu}, including ${q.garder || 'none'} that should stay with you. Things that can be done without a network: ${q.seul} out of ${GESTES.length}. Requests to the server for one search: ${q.appels}. ${good ? 'The recipe and the keys are on the server, the comfort is in the pocket.' : q.garder ? 'What must stay secret does not belong in the phone.' : 'Nothing secret goes out, but the person waits for the network.'} ${EX.en}`;
  return `${k ? `ما يوجد في الهاتف من أصل ثمانية: ${itemAr(k)}: ${J}.` : 'لا شيء في الهاتف: كل شيء على الخادم.'} ما يستطيع قراءته من يفتح التطبيق المثبَّت: ${itemAr(q.lu)}، وما كان يجب حفظه عندك منه: ${itemAr(q.garder)}. ما يمكن فعله دون شبكة من أصل ستة أعمال: ${doAr(q.seul)}. الطلبات إلى الخادم لبحث واحد: ${callAr(q.appels)}. ${good ? 'الوصفة والمفاتيح على الخادم، والراحة في الجيب.' : q.garder ? 'ما يجب أن يبقى سراً لا مكان له في الهاتف.' : 'لا يخرج أي سر، لكن الشخص ينتظر الشبكة.'} ${EX.ar}`; };

// ── 5. what is seen from outside, and what is not ─────────────────────────
export const MO = { min: 1, max: 18, step: 1, def: 9 };
export const ECRANS = 14; export const VU = ECRANS + 2; export const ARRET = 6;
const SERIE = { part: [3, 3, 4, 4, 5, 5, 4, 5, 4, 5, 4, 4, 5, 4, 3, 4, 3, 3], regle: [2, 3, 2, 2, 1, 2, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1], plainte: [4, 6, 5, 7, 6, 8, 7, 6, 8, 7, 6, 7, 6, 5, 6, 5, 6, 5], retour: [0, 2, 3, 5, 6, 8, 9, 11, 12, 13, 15, 16, 17, 18, 20, 21, 22, 23] };
export const mois = (m) => { const c = (k) => SERIE[k].slice(0, m).reduce((a, b) => a + b, 0); const q = { m, part: c('part'), regle: c('regle'), plainte: c('plainte'), retour: c('retour') }; return { ...q, cache: q.part + q.regle + q.plainte + q.retour, vu: VU }; };
export const arret = (m) => mois(Math.min(m, ARRET)).cache;
const moSay = (l) => (m) => { const q = mois(m); const a = arret(m); const late = m > ARRET;
  if (l === 'fr') return `${m} mois après l’ouverture. Vu de l’extérieur : ${q.vu} éléments (${ECRANS} écrans, le nom, la grille de prix), comme au premier jour. Ce qu’une personne qui arrive n’a pas : ${q.cache} éléments, soit ${q.part} partenaires vérifiés un par un, ${q.regle} règles corrigées, ${q.plainte} réclamations traitées et ${q.retour} ${s2(l, q.retour, 'client revenu', 'clients revenus')}. ${late ? `En s’arrêtant au mois ${ARRET}, vous en seriez toujours à ${a} : ${q.cache - a} de moins.` : `La ligne pointillée, celle d’un arrêt au mois ${ARRET}, n’a pas encore quitté l’autre.`} Un exemple, pas une prévision. ${EX.fr}`;
  if (l === 'en') return `${m} ${s2(l, m, 'month', 'months')} after opening. Seen from outside: ${q.vu} things (${ECRANS} screens, the name, the price list), as on the first day. What a newcomer does not have: ${q.cache} things, that is ${q.part} partners verified one by one, ${q.regle} corrected rules, ${q.plainte} complaints dealt with and ${q.retour} ${s2(l, q.retour, 'customer', 'customers')} who came back. ${late ? `Had you stopped at month ${ARRET}, you would still be at ${a}: ${q.cache - a} fewer.` : `The dotted line, a stop at month ${ARRET}, has not left the other one yet.`} An example, not a forecast. ${EX.en}`;
  return `بعد ${monthGenAr(m)} من الافتتاح. ما يُرى من الخارج: ${itemAr(q.vu)}، أي ${ECRANS} شاشة والاسم وقائمة الأسعار، كما في اليوم الأول. وما لا يملكه من يصل الآن: ${itemAr(q.cache)}، منها شركاء جرى التحقق منهم واحداً واحداً: ${partAr(q.part)}؛ وقواعد مصحَّحة: ${ruleAr(q.regle)}؛ وشكاوى مُعالَجة: ${compAr(q.plainte)}؛ وزبائن عادوا: ${custAr(q.retour)}. ${late ? `ولو توقفت في الشهر السادس، لبقيت عند ${itemAr(a)}، والفرق: ${itemAr(q.cache - a)}.` : 'والخط المنقّط، أي التوقف في الشهر السادس، لم يبتعد بعد عن الخط الآخر.'} هذا مثال، لا توقّع. ${EX.ar}`; };

// ── lists for the captions ────────────────────────────────────────────────
export const listGens = (l) => GENS.map((k) => { const q = partage(k); return `${GN[l][k]}${l === 'fr' ? ' : ' : ': '}${q.s.length}/${q.r.length}/${q.k.length}`; }).join(' · ');
export const listPertes = (l) => { const S = [[], ['accord'], ['comptes', 'code'], ['comptes', 'code', 'acces'], HA]; return S.map((L) => { const q = pertes(Object.fromEntries(L.map((h) => [h, true]))); return `${L.length}${l === 'fr' ? ' : ' : ': '}${q.ferme}/${q.ouvert}/${q.rien}`; }).join(' · '); };
export const listSilence = (l) => [0, 6, 12, 18, 24].map((n) => { const q = silence(n); return `${n}${l === 'fr' ? ' : ' : ': '}${q.besoin}/${q.ailleurs}/${q.moins}/${q.plus}/${q.able}`; }).join(' · ');
export const IG_GOOD = { textes: true, controles: true, derniere: true };
export const listLieu = (l) => [IG_DEF, IG_GOOD, {}, Object.fromEntries(IG.map((k) => [k, true]))].map((s) => { const q = lieu(s); return `${q.lu}${l === 'fr' ? ' : ' : ': '}${q.garder}/${q.seul}/${q.appels}`; }).join(' · ');
export const listMois = (l) => [1, 3, 6, 9, 12, 18].map((m) => { const q = mois(m); return `${m}${l === 'fr' ? ' : ' : ': '}${q.vu}/${q.cache}`; }).join(' · ');

const D = {
  fr: {
    cover: { eyebrow: 'Idée d’application · Algérie · 2027', title: ['Protéger', 'une idée', 'd’application'], titleSize: 102, subtitle: ['On peut sentir l’eau de rose.', 'Personne n’emporte l’alambic.'] },
    gens: { l: 'fr', title: 'À qui dit-on quoi ?', header: 'Douze éléments d’un projet, sept personnes', alt: 'Un meuble de distillation à douze cases. Une fiole ouverte, dont le parfum sort, est un élément montré ; une fiole bouchée avec une étiquette est donnée sur demande écrite ; un tiroir fermé est gardé. Chaque personne reçoit un partage différent, et une phrase que l’on peut vraiment lui dire.', key: ['montré', 'sur demande écrite', 'gardé'], box: ['Montrés', 'Sur demande', 'Gardés'], say: 'Ce que l’on peut dire', of: 'sur 12', foot: 'Le partage est le nôtre : changez-le. Exemple construit.' },
    pertes: { l: 'fr', title: 'Trente façons de perdre un projet', header: 'Sept habitudes à mettre ou à enlever', alt: 'Une étagère avec sept grandes fioles numérotées, une par habitude : bouchée quand l’habitude est en place, ouverte sinon. Dessous, trente petites fioles : bouchée quand l’incident est fermé, renversée quand il reste ouvert, simple volute quand aucune habitude ne le ferme.', on: 'en place', off: 'absente', people: 'Les trente incidents', key: ['fermé', 'ouvert', 'aucune habitude ne le ferme'], box: ['Fermés', 'Ouverts', 'dont hors de portée'], foot: 'Liste fixe, inventée pour la page. Exemple construit.' },
    silence: { l: 'fr', title: 'Ce que coûte le silence', header: 'Vingt-quatre futurs clients, un par un', alt: 'Une grille de vingt-quatre places. Chaque personne questionnée laisse un signe : une rose pour un besoin confirmé, une fleur d’oranger pour un besoin ailleurs, un pétale barré pour une fonction inutile, une feuille pour une fonction qui manquait, une fiole pour une personne déjà équipée. Un petit alambic marque les deux personnes capables de construire la même chose.', unit: ['futurs clients', 'questionnés'], unit1: ['futur client', 'questionné'], key: ['besoin confirmé', 'besoin ailleurs', 'déjà autre chose', 'fonction inutile', 'fonction absente', 'saurait le faire'], box: ['Besoin confirmé', 'Besoin ailleurs', 'Déjà autre chose', 'Fonctions abandonnées, sur 12', 'Fonctions qui manquaient'], able: ['Personnes capables de construire la même chose :', 'qui ont entendu le problème', 'qui ont entendu la recette'], foot: 'Douze fonctions prévues au départ. Exemple construit.' },
    lieu: { l: 'fr', title: 'Dans le téléphone, ou au serveur ?', header: 'Huit ingrédients à placer', alt: 'À gauche, l’alambic : le serveur. À droite, un petit panier que l’on emporte : le téléphone. Huit ingrédients, chacun une fiole posée d’un côté ou de l’autre, avec ce que cela change : lisible, gardé, disponible ou absent sans réseau.', side: ['Le serveur', 'Le téléphone'], state: { sp: 'lisible dans l’application installée', ss: 'gardé, le serveur s’en sert', cp: 'disponible sans réseau', cs: 'demande le réseau' }, box: ['Lisibles sur le téléphone', 'dont à garder chez vous', 'Gestes sans réseau, sur 6', 'Demandes par recherche'], foot: 'Les écrans se voient de toute façon. Exemple construit.' },
    mois: { l: 'fr', title: 'Vu de l’extérieur', header: 'Ce qui se voit, et ce qui s’ajoute', alt: 'Dix-huit colonnes de verre, une par mois depuis l’ouverture. Une ligne basse et plate : les écrans, le nom et la grille de prix, que tout le monde voit. Un liquide rose qui monte : ce qu’une personne qui arrive n’a pas. Une ligne pointillée montre ce qui se passe si l’on arrête au mois 6.', unit: ['mois depuis', 'l’ouverture'], key: ['vu de l’extérieur', 'pas visible', 'arrêt au mois 6'], box: ['Vu de l’extérieur', 'Pas visible', 'Arrêt au mois 6'], part: ['Partenaires vérifiés', 'Règles corrigées', 'Réclamations traitées', 'Clients revenus'], axis: 'Mois depuis l’ouverture', foot: 'Un exemple, pas une prévision. Exemple construit.' },
  },
  en: {
    cover: { eyebrow: 'App idea · Algeria · 2027', title: ['How to protect', 'an app idea'], titleSize: 94, subtitle: ['Anyone may smell the rose water.', 'Nobody takes the still.'] },
    gens: { l: 'en', title: 'Who hears what?', header: 'Twelve pieces of a project, seven people', alt: 'A distiller’s cabinet with twelve places. An open flask whose scent comes out is a piece that is shown; a stoppered flask with a tag is given on written request; a closed drawer is kept. Each person gets a different share, and a sentence that can really be said to them.', key: ['shown', 'on written request', 'kept'], box: ['Shown', 'On request', 'Kept'], say: 'What can be said', of: 'out of 12', foot: 'This share is ours: change it. Constructed example.' },
    pertes: { l: 'en', title: 'Thirty ways to lose a project', header: 'Seven habits to add or remove', alt: 'A shelf with seven large numbered flasks, one for each habit: stoppered when the habit is in place, open when it is not. Below, thirty small flasks: stoppered when the incident is closed, tipped over when it is still open, a simple curl of scent when no habit closes it.', on: 'in place', off: 'missing', people: 'The thirty incidents', key: ['closed', 'open', 'no habit closes it'], box: ['Closed', 'Open', 'incl. out of reach'], foot: 'A fixed list, invented for this page. Constructed example.' },
    silence: { l: 'en', title: 'What silence costs', header: 'Twenty-four future customers, one by one', alt: 'A grid of twenty-four places. Each person questioned leaves a sign: a rose for a need confirmed, an orange blossom for a need elsewhere, a struck petal for a useless function, a leaf for a missing function, a flask for a person who already uses something else. A small still marks the two people able to build the same thing.', unit: ['future customers', 'questioned'], unit1: ['future customer', 'questioned'], key: ['need confirmed', 'need elsewhere', 'has another way', 'useless function', 'missing function', 'could build it too'], box: ['Need confirmed', 'Need elsewhere', 'Has another way', 'Functions dropped, out of 12', 'Functions that were missing'], able: ['People able to build the same thing:', 'who heard the problem', 'who heard the recipe'], foot: 'Twelve functions planned at the start. Constructed example.' },
    lieu: { l: 'en', title: 'In the phone, or on the server?', header: 'Eight ingredients to place', alt: 'On the left, the still: the server. On the right, a small basket carried away: the phone. Eight ingredients, each one a flask placed on one side or the other, with what this changes: readable, kept, available or missing without a network.', side: ['The server', 'The phone'], state: { sp: 'readable in the installed app', ss: 'kept, the server uses it', cp: 'available without a network', cs: 'needs the network' }, box: ['Readable in the phone', 'that should stay with you', 'Doable offline, out of 6', 'Requests per search'], foot: 'The screens are visible in any case. Constructed example.' },
    mois: { l: 'en', title: 'Seen from outside', header: 'What can be seen, and what is added', alt: 'Eighteen glass columns, one for each month since opening. A low, flat line: the screens, the name and the price list, which everybody sees. A rose liquid that rises: what a newcomer does not have. A dotted line shows what happens if you stop at month 6.', unit: ['months since', 'opening'], unit1: ['month since', 'opening'], key: ['seen from outside', 'not visible', 'stop at month 6'], box: ['Seen from outside', 'Not visible', 'Stop at month 6'], part: ['Partners verified', 'Rules corrected', 'Complaints dealt with', 'Returning customers'], axis: 'Months since opening', foot: 'An example, not a forecast. Constructed example.' },
  },
  ar: {
    cover: { eyebrow: 'فكرة تطبيق · الجزائر · 2027', title: ['كيف تحمي', 'فكرة تطبيق'], titleSize: 112, subtitle: ['للجميع أن يشمّوا ماء الورد.', 'ولا أحد يأخذ الإنبيق.'] },
    gens: { l: 'ar', title: 'لمن نقول ماذا؟', header: 'اثنا عشر عنصراً من مشروع، وسبعة أطراف', alt: 'خزانة تقطير فيها اثنا عشر مكاناً. القارورة المفتوحة التي يخرج عطرها عنصر يُعرض؛ والقارورة المسدودة التي عليها بطاقة تُعطى بطلب مكتوب؛ والدرج المغلق يُحفظ. لكل طرف نصيب مختلف، وجملة يمكن أن تُقال له فعلاً.', key: ['يُعرض', 'بطلب مكتوب', 'يُحفظ'], box: ['يُعرض', 'بطلب مكتوب', 'يُحفظ'], say: 'ما يمكن قوله', of: 'من 12', foot: 'هذا التقسيم من عندنا: غيّره كما تريد. مثال مركّب.' },
    pertes: { l: 'ar', title: 'ثلاثون طريقة لضياع مشروع', header: 'سبع عادات تضعها أو تزيلها', alt: 'رفّ عليه سبع قوارير كبيرة مرقّمة، واحدة لكل عادة: مسدودة حين تكون العادة قائمة، ومفتوحة حين تغيب. وتحتها ثلاثون قارورة صغيرة: مسدودة حين تُغلق الحادثة، ومقلوبة حين تبقى مفتوحة، ومجرد خيط من العطر حين لا تغلقها أي عادة.', on: 'قائمة', off: 'غائبة', people: 'الحوادث الثلاثون', key: ['مغلقة', 'مفتوحة', 'لا تغلقها أي عادة'], box: ['مغلقة', 'مفتوحة', 'منها خارج المتناول'], foot: 'قائمة ثابتة، مؤلَّفة لهذه الصفحة. مثال مركّب.' },
    silence: { l: 'ar', title: 'كم يكلّف الصمت؟', header: '24 زبوناً محتملاً، واحداً بعد واحد', alt: 'شبكة من أربعة وعشرين مكاناً. كل شخص يُسأل يترك علامة: وردة لحاجة مؤكَّدة، وزهرة برتقال لحاجة في مكان آخر، وبتلة مشطوبة لوظيفة بلا فائدة، وورقة خضراء لوظيفة ناقصة، وقارورة لمن يستعمل شيئاً آخر. وإنبيق صغير يميّز الشخصين القادرين على بناء الشيء نفسه.', unit: ['عدد الزبائن المحتملين', 'الذين سُئلوا'], key: ['حاجة مؤكَّدة', 'حاجة في مكان آخر', 'يستعمل شيئاً آخر', 'وظيفة بلا فائدة', 'وظيفة ناقصة', 'قادر على فعل المثل'], box: ['حاجة مؤكَّدة', 'حاجة في مكان آخر', 'يستعمل شيئاً آخر', 'وظائف متروكة، من 12', 'وظائف كانت ناقصة'], able: ['القادرون على بناء الشيء نفسه:', 'سمعوا المشكلة', 'سمعوا الوصفة'], foot: 'اثنتا عشرة وظيفة مخطط لها في البداية. مثال مركّب.' },
    lieu: { l: 'ar', title: 'في الهاتف أم على الخادم؟', header: 'ثمانية عناصر نختار مكانها', alt: 'في جهة، الإنبيق: وهو الخادم. وفي الجهة الأخرى سلة صغيرة نحملها معنا: وهي الهاتف. ثمانية عناصر، كل واحد منها قارورة توضع في هذه الجهة أو تلك، مع ما يتغيّر: يمكن قراءته، أو محفوظ، أو متاح أو غائب دون شبكة.', side: ['الخادم', 'الهاتف'], state: { sp: 'يمكن قراءته في التطبيق المثبَّت', ss: 'محفوظ، والخادم يستعمله', cp: 'متاح دون شبكة', cs: 'يحتاج إلى الشبكة' }, box: ['يُقرأ من الهاتف', 'منه ما يجب حفظه', 'أعمال دون شبكة، من 6', 'طلبات لكل بحث'], foot: 'الشاشات يراها الجميع على كل حال. مثال مركّب.' },
    mois: { l: 'ar', title: 'ما يُرى من الخارج', header: 'ما يظهر، وما يُضاف', alt: 'ثمانية عشر عموداً من الزجاج، واحد لكل شهر منذ الافتتاح. خط منخفض ومستوٍ: الشاشات والاسم وقائمة الأسعار، ويراها الجميع. وسائل وردي يرتفع: ما لا يملكه من يصل الآن. وخط منقّط يبيّن ما يحدث إذا توقفت في الشهر السادس.', unit: ['عدد الأشهر', 'منذ الافتتاح'], key: ['يُرى من الخارج', 'لا يُرى', 'توقف في الشهر السادس'], box: ['يُرى من الخارج', 'لا يُرى', 'توقف في الشهر 6'], part: ['شركاء متحقَّق منهم', 'قواعد مصحَّحة', 'شكاوى مُعالَجة', 'زبائن عادوا'], axis: 'الأشهر منذ الافتتاح', foot: 'هذا مثال، لا توقّع. مثال مركّب.' },
  },
};
export const DRAWN = { ...D, fr: typo(D.fr) };

const C = {
  fr: {
    gens: { label: 'Vous parlez à', options: GN.fr, say: geSay('fr') },
    pertes: { label: 'Habitudes', options: HN.fr, say: haSay('fr') },
    silence: { label: 'Futurs clients questionnés', format: (v) => `${v}`, say: siSay('fr') },
    lieu: { label: 'Cochez ce qui est dans le téléphone', options: IN.fr, say: luSay('fr') },
    mois: { label: 'Mois depuis l’ouverture', format: (v) => `${v}`, say: moSay('fr') },
  },
  en: {
    gens: { label: 'You are speaking to', options: GN.en, say: geSay('en') },
    pertes: { label: 'Habits', options: HN.en, say: haSay('en') },
    silence: { label: 'Future customers questioned', format: (v) => `${v}`, say: siSay('en') },
    lieu: { label: 'Tick what is in the phone', options: IN.en, say: luSay('en') },
    mois: { label: 'Months since opening', format: (v) => `${v}`, say: moSay('en') },
  },
  ar: {
    gens: { label: 'تتحدث إلى', options: GN.ar, say: geSay('ar') },
    pertes: { label: 'العادات', options: HN.ar, say: haSay('ar') },
    silence: { label: 'زبائن محتملون سُئلوا', format: (v) => `${v}`, say: siSay('ar') },
    lieu: { label: 'حدّد ما يوجد في الهاتف', options: IN.ar, say: luSay('ar') },
    mois: { label: 'الأشهر منذ الافتتاح', format: (v) => `${v}`, say: moSay('ar') },
  },
};
export const CONTROLS = { ...C, fr: typo(C.fr) };
