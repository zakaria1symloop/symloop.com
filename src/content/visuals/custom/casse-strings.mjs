// Data, arithmetic and words of the figures of casse.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. The bridge, the newsroom, the readers, the widths and all counts are constructed examples; everything else is
// arithmetic on them. The figures, the sentences under them, the captions and the check script all use the functions below: a number
// can only be wrong in one place.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
// numbers: 160 000 and 5,5 in French, 160,000 and 5.5 in English and Arabic
export const nf = (l, v) => { const [a, b] = String(v).split('.'); const g = a.replace(/\B(?=(\d{3})+(?!\d))/g, l === 'fr' ? '\u00a0' : ','); return b ? `${g}${l === 'fr' ? ',' : '.'}${b}` : g; };
export const pc = (l, v) => `${nf(l, v)}${l === 'fr' ? '\u00a0' : ''}%`;
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; const f = nf('ar', n); return n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${f} ${few}` : r >= 11 ? `${f} ${many}` : `${f} ${sg}`; };
const N = '\u00a0';
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':'); const sep = (l) => (l === 'ar' ? '، ' : ', ');
export const quote = (l, x) => (l === 'en' ? `“${x}”` : l === 'fr' ? `«${N}${x}${N}»` : `«${x}»`);
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. the minute of the big news ─────────────────────────────────────────
// a page rebuilt for every reader asks the database ASK questions; a page prepared once is remade every EVERY seconds
export const RE = [500, 1000, 2000, 5000, 10000, 20000, 50000]; export const MI = { min: 0, max: RE.length - 1, step: 1, def: 4 }; export const ASK = 60; export const EVERY = 10; export const MAKES = 60 / EVERY;
export const minute = (i) => { const n = RE[i]; return { n, a: ASK * n, as: (ASK * n) / 60, b: MAKES * ASK, bs: (MAKES * ASK) / 60 }; };
export const SHEET = 30000; export const sheets = (v) => (v < SHEET ? 0 : v / SHEET); // 0: an offcut, fewer than 30,000 questions
const readersAr = (n) => arN(n, 'قارئ', 'قارئ واحد', 'قارئان', 'قرّاء', 'قارئاً');
export const asksAr = (n) => arN(n, 'سؤال', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً');
const miSay = (l) => (i) => { const q = minute(i); const f = (v) => nf(l, v);
  if (l === 'fr') return `${f(q.n)} personnes ouvrent le même article dans la même minute. Page refaite pour chacune : ${ASK} × ${f(q.n)} = ${f(q.a)} questions à la base de données, soit ${f(q.as)} par seconde. Page préparée une fois, refaite toutes les ${EVERY} secondes : ${ASK} × ${MAKES} = ${f(q.b)} questions, soit ${q.bs} par seconde, quel que soit le nombre. ${EX.fr}`;
  if (l === 'en') return `${f(q.n)} people open the same article in the same minute. Page rebuilt for each of them: ${ASK} × ${f(q.n)} = ${f(q.a)} questions put to the database, so ${f(q.as)} per second. Page prepared once, remade every ${EVERY} seconds: ${ASK} × ${MAKES} = ${f(q.b)} questions, so ${q.bs} per second, whatever the number. ${EX.en}`;
  return `${readersAr(q.n)} يفتحون المقال نفسه في الدقيقة نفسها. صفحة يُعاد بناؤها لكل واحد منهم: ${ASK} × ${f(q.n)} = ${asksAr(q.a)} لقاعدة البيانات، أي ${f(q.as)} في الثانية. صفحة تُحضَّر مرة واحدة ويُعاد إعدادها كل ${EVERY} ثوانٍ: ${ASK} × ${MAKES} = ${asksAr(q.b)}، أي ${q.bs} في الثانية، مهما كان العدد. ${EX.ar}`; };

// ── 2. one mistake, eight places ──────────────────────────────────────────
export const WRONG = 5; export const RIGHT = 3; // months of repairs, in the constructed item
export const PLACES = ['article', 'accueil', 'rubrique', 'langue', 'copie', 'apercu', 'notif', 'lettre'];
export const ER_OPT = ['listes', 'version', 'appli', 'partage', 'message']; export const ER_DEF = { listes: true, version: false, appli: false, partage: true, message: false };
export const FIXES = { listes: ['accueil', 'rubrique'], version: ['langue'], appli: ['copie'], partage: ['apercu'], message: ['notif', 'lettre'] };
export const OWNER = Object.fromEntries(Object.entries(FIXES).flatMap(([k, L]) => L.map((p) => [p, k])));
export const FOLLOWED = ['langue', 'notif', 'lettre']; // not erased: flagged, or followed by a message
export const erreur = (s) => { const on = ER_OPT.filter((k) => s[k]); const wrong = PLACES.filter((p) => p !== 'article' && !s[OWNER[p]]); return { on, wrong, done: PLACES.length - wrong.length }; };
export const PN = {
  fr: { article: 'l’article', accueil: 'la page d’accueil', rubrique: 'la page de la rubrique', langue: 'la version dans l’autre langue', copie: 'la copie hors ligne dans l’application', apercu: 'l’aperçu du lien partagé', notif: 'la notification déjà envoyée', lettre: 'la lettre déjà envoyée' },
  en: { article: 'the article', accueil: 'the home page', rubrique: 'the section page', langue: 'the version in the other language', copie: 'the offline copy in the app', apercu: 'the preview of the shared link', notif: 'the notification already sent', lettre: 'the newsletter already sent' },
  ar: { article: 'المقال', accueil: 'الصفحة الرئيسية', rubrique: 'صفحة القسم', langue: 'النسخة باللغة الأخرى', copie: 'النسخة المحفوظة في التطبيق', apercu: 'معاينة الرابط المشارَك', notif: 'الإشعار المرسَل', lettre: 'النشرة المرسَلة' },
};
const placesAr = (n) => arN(n, 'مكان', 'مكان واحد', 'مكانان', 'أماكن', 'مكاناً'); const funcAr = (n) => (n === 0 ? 'لا وظيفة مفعّلة' : `الوظائف المفعّلة: ${n}`);
const erSay = (l) => (s) => { const q = erreur(s); const w = q.wrong.map((p) => PN[l][p]).join(sep(l)); const n = q.on.length; const t = PLACES.length;
  if (l === 'fr') return `${n} ${s2(l, n, 'fonction cochée', 'fonctions cochées')} sur ${ER_OPT.length}. ${q.done} ${s2(l, q.done, 'endroit corrigé ou suivi', 'endroits corrigés ou suivis')} d’une correction sur ${t}. ${q.wrong.length ? `Encore faux (${q.wrong.length}) : ${w}.` : 'Plus aucun endroit ne garde l’erreur sans correction.'} ${s.partage ? 'Les partages déjà faits peuvent garder l’ancien aperçu. ' : ''}${s.message ? 'Un message envoyé ne revient pas : il est suivi, pas effacé. ' : ''}${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'function', 'functions')} ticked out of ${ER_OPT.length}. ${q.done} ${s2(l, q.done, 'place', 'places')} put right or followed by a correction out of ${t}. ${q.wrong.length ? `Still wrong (${q.wrong.length}): ${w}.` : 'No place keeps the mistake without a correction any more.'} ${s.partage ? 'Shares already made may keep the old preview. ' : ''}${s.message ? 'A sent message does not come back: it is followed, not erased. ' : ''}${EX.en}`;
  return `${funcAr(n)} من ${ER_OPT.length}. الأماكن التي صُحّحت أو تبعها تصحيح: ${q.done} من ${t}. ${q.wrong.length ? `ما زال الخطأ في ${placesAr(q.wrong.length).replace('مكانان', 'مكانين')}: ${w}.` : 'لم يبق أي مكان يحمل الخطأ بلا تصحيح.'} ${s.partage ? 'والمشاركات السابقة قد تحتفظ بالمعاينة القديمة. ' : ''}${s.message ? 'والرسالة المرسلة لا تعود: نُتبعها بتصحيح ولا نمحوها. ' : ''}${EX.ar}`; };

// ── 3. one headline, four widths ──────────────────────────────────────────
export const LA_OPT = ['accueil', 'recherche', 'partage', 'verrou']; export const LA_DEF = 'verrou'; export const WIDE = { accueil: 110, recherche: 60, partage: 70, verrou: 40 };
export const HEAD = { fr: 'Le pont du marché rouvre vendredi après trois mois de travaux, mais pas encore aux camions', en: 'The market bridge reopens on Friday after three months of repairs, but not yet to trucks', ar: 'يعود جسر السوق إلى الخدمة يوم الجمعة بعد ثلاثة أشهر من الأشغال، لكن ليس للشاحنات بعد' };
export const SHORT = {
  fr: { recherche: 'Pont du marché : ouvert vendredi, sauf pour les camions', partage: 'Le pont du marché rouvre vendredi, mais pas encore aux camions', verrou: 'Pont ouvert vendredi, sauf aux camions' },
  en: { recherche: 'Market bridge reopens Friday, trucks still have to wait', partage: 'The market bridge reopens on Friday, but not to trucks yet', verrou: 'Bridge open Friday, but not to trucks' },
  ar: { recherche: 'جسر السوق يفتح يوم الجمعة، والشاحنات تنتظر', partage: 'جسر السوق يعود إلى الخدمة يوم الجمعة، لكن ليس للشاحنات بعد', verrou: 'الجسر مفتوح يوم الجمعة، إلا للشاحنات' },
};
export const len = (x) => [...x.replace(/[\u064B-\u0652]/g, '')].length;
// whole words only, and the three dots take one character
export const largeur = (l, k) => { const w = WIDE[k]; const h = HEAD[l]; const full = len(h); if (full <= w) return { w, full, shown: h, kept: full, lost: '', re: h, relen: full, same: true };
  const W = h.split(' '); let i = W.length; while (len(W.slice(0, i).join(' ').replace(/[,،]$/, '')) + 1 > w) i -= 1;
  const shown = `${W.slice(0, i).join(' ').replace(/[,،]$/, '')}…`; const re = typoOf(l, SHORT[l][k]); return { w, full, shown, kept: len(shown), lost: W.slice(i).join(' '), re, relen: len(re), same: false, n: i }; };
const typoOf = (l, x) => (l === 'fr' ? typo(x) : x);
export const LN = {
  fr: { accueil: 'Page d’accueil', recherche: 'Résultat de recherche', partage: 'Lien partagé', verrou: 'Écran verrouillé' },
  en: { accueil: 'Home page', recherche: 'Search result', partage: 'Shared link', verrou: 'Lock screen' },
  ar: { accueil: 'الصفحة الرئيسية', recherche: 'نتيجة البحث', partage: 'الرابط المشارَك', verrou: 'شاشة القفل' },
};
export const charsAr = (n) => arN(n, 'حرف', 'حرف واحد', 'حرفان', 'أحرف', 'حرفاً');
const laSay = (l) => (k) => { const q = largeur(l, k); const nm = LN[l][k];
  if (l === 'fr') return q.same ? `${nm} : ${q.w} caractères dans cet exemple. Le titre en compte ${q.full}, il passe en entier. Rien n’est perdu : gardez-le. ${EX.fr} Les vraies largeurs changent avec le téléphone, la police et le service.` : `${nm} : ${q.w} caractères dans cet exemple. On lit ${quote(l, q.shown)}, ${q.kept} caractères sur les ${q.full} du titre. Perdu : ${quote(l, q.lost)}. Réécrit pour cette place, en ${q.relen} caractères : ${quote(l, q.re)}. ${EX.fr} Les vraies largeurs changent avec le téléphone, la police et le service.`;
  if (l === 'en') return q.same ? `${nm}: ${q.w} characters in this example. The headline has ${q.full}, it fits whole. Nothing is lost: keep it. ${EX.en} Real widths change with the phone, the font and the service.` : `${nm}: ${q.w} characters in this example. People read ${quote(l, q.shown)}, ${q.kept} characters out of the ${q.full} of the headline. Lost: ${quote(l, q.lost)}. Rewritten for this place, in ${q.relen} characters: ${quote(l, q.re)}. ${EX.en} Real widths change with the phone, the font and the service.`;
  return q.same ? `${nm}: ${charsAr(q.w)} في هذا المثال، وفي العنوان ${charsAr(q.full)}، فيظهر كاملاً. لا يضيع شيء: احتفظ به. ${EX.ar} أما العرض الحقيقي فيتغيّر بحسب الهاتف والخط والخدمة.` : `${nm}: ${charsAr(q.w)} في هذا المثال. يقرأ الناس ${quote(l, q.shown)}، أي ${charsAr(q.kept)} من أصل ${q.full} في العنوان. الضائع: ${quote(l, q.lost)}. وكُتب من جديد لهذا المكان في ${charsAr(q.relen)}: ${quote(l, q.re)}. ${EX.ar} أما العرض الحقيقي فيتغيّر بحسب الهاتف والخط والخدمة.`; };

// ── 4. free articles before the wall ──────────────────────────────────────
// how many of the 10,000 readers of the month read exactly r articles; nobody reads exactly 9, and that compartment is empty
export const CASES = [[1, 7000], [2, 1200], [3, 600], [4, 400], [5, 250], [6, 150], [7, 120], [8, 80], [9, 0], [10, 120], [15, 80]]; export const ALL = CASES.reduce((a, [, n]) => a + n, 0);
export const QT = { min: 1, max: 10, step: 1, def: 3 }; export const SORT = 10; // one sort = 10 readers
export const quota = (q) => { const M = CASES.filter(([r]) => r > q); const meet = M.reduce((a, [, n]) => a + n, 0); return { q, meet, share: Math.round((meet / ALL) * 1000) / 10, never: ALL - meet, beyond: M.reduce((a, [r, n]) => a + (r - q) * n, 0) }; };
export const artAr = (n) => arN(n, 'مقال', 'مقال واحد', 'مقالان', 'مقالات', 'مقالاً');
export const persAr = (n) => arN(n, 'قارئ', 'قارئ واحد', 'قارئان', 'قرّاء', 'قارئاً');
const freeAr = (n) => (n === 1 ? 'مقال مجاني واحد' : n === 2 ? 'مقالان مجانيان' : `${n} مقالات مجانية`);
const quSay = (l) => (v) => { const q = quota(v); const f = (x) => nf(l, x);
  if (l === 'fr') return `${v} ${s2(l, v, 'article libre', 'articles libres')} par mois. ${f(q.meet)} personnes sur ${f(ALL)} rencontrent la limite, soit ${pc(l, q.share)}. ${f(q.never)} ne la voient jamais. Articles lus au-delà de la limite, ceux que le mur met en jeu : ${f(q.beyond)}. ${EX.fr}`;
  if (l === 'en') return `${v} free ${s2(l, v, 'article', 'articles')} a month. ${f(q.meet)} people out of ${f(ALL)} meet the limit, so ${pc(l, q.share)}. ${f(q.never)} never see it. Articles read beyond the limit, those the wall puts at stake: ${f(q.beyond)}. ${EX.en}`;
  return `${freeAr(v)} في الشهر. يصل إلى الحد ${persAr(q.meet)} من أصل ${f(ALL)}، أي ${pc(l, q.share)}. ولا يراه أبداً ${persAr(q.never)}. والمقالات المقروءة بعد الحد، وهي ما يضعه الجدار على المحك: ${artAr(q.beyond)}. ${EX.ar}`; };

// ── 5. the route of a text ────────────────────────────────────────────────
export const STOPS = ['ecrit', 'faits', 'relu', 'image', 'titre', 'publie', 'suivi', 'date'];
export const RO_OPT = ['breve', 'enquete', 'direct', 'tribune']; export const RO_DEF = 'breve';
export const ROUTE = { breve: ['ecrit', 'faits', 'titre', 'publie', 'suivi'], enquete: STOPS, direct: ['ecrit', 'faits', 'publie', 'suivi'], tribune: ['ecrit', 'faits', 'relu', 'titre', 'publie', 'suivi'] };
export const route = (k) => ({ stops: ROUTE[k], n: ROUTE[k].length, off: STOPS.filter((x) => !ROUTE[k].includes(x)) });
export const SN = {
  fr: { ecrit: ['Texte', 'écrit'], faits: ['Faits', 'vérifiés'], relu: ['Deuxième', 'lecture'], image: ['Image, source', 'et permission'], titre: ['Titre et', 'titre court'], publie: ['Publié'], suivi: ['Surveillé', 'après'], date: ['Relu à', 'une date'] },
  en: { ecrit: ['Text', 'written'], faits: ['Facts', 'checked'], relu: ['Second', 'reader'], image: ['Picture, source', 'and permission'], titre: ['Headline and', 'short title'], publie: ['Published'], suivi: ['Watched', 'afterwards'], date: ['Reviewed', 'at a date'] },
  ar: { ecrit: ['النص', 'مكتوب'], faits: ['الوقائع', 'مدقّقة'], relu: ['قارئ', 'ثانٍ'], image: ['الصورة ومصدرها', 'والإذن'], titre: ['العنوان', 'والعنوان القصير'], publie: ['منشور'], suivi: ['متابعة', 'بعد النشر'], date: ['مراجعة', 'في موعد'] },
};
export const RW = {
  fr: { breve: { nom: 'Brève', who: 'une autre personne que celle qui a écrit', after: 'le chiffre et le jour, une deuxième fois' }, enquete: { nom: 'Enquête', who: 'la personne qui dirige la rédaction', after: 'les réponses reçues, puis tout, à la date notée' }, direct: { nom: 'Direct', who: 'la personne de garde, nommée ce jour-là', after: 'chaque correction, visible, avec son heure' }, tribune: { nom: 'Tribune', who: 'la personne responsable de la rubrique', after: 'le mot « opinion », sur la page et dans la liste' } },
  en: { breve: { nom: 'Short item', who: 'somebody other than the author', after: 'the figure and the day, a second time' }, enquete: { nom: 'Investigation', who: 'the person who runs the newsroom', after: 'the replies received, then all of it, on the date noted' }, direct: { nom: 'Live thread', who: 'the person on duty, named for that day', after: 'every correction, visible, with its time' }, tribune: { nom: 'Guest column', who: 'the person in charge of the section', after: 'the word “opinion”, on the page and in the list' } },
  ar: { breve: { nom: 'خبر قصير', who: 'شخص آخر غير الكاتب', after: 'الرقم واليوم، مرة ثانية' }, enquete: { nom: 'تحقيق', who: 'من يدير هيئة التحرير', after: 'الردود الواردة، ثم كل شيء في الموعد المسجّل' }, direct: { nom: 'تغطية مباشرة', who: 'الشخص المناوب، المعيَّن لذلك اليوم', after: 'كل تصحيح ظاهر، ومعه ساعته' }, tribune: { nom: 'مقال رأي', who: 'المسؤول عن القسم', after: 'كلمة «رأي»، في الصفحة وفي القائمة' } },
};
const stopsAr = (n) => arN(n, 'محطة', 'محطة واحدة', 'محطتان', 'محطات', 'محطة');
const roSay = (l) => (k) => { const q = route(k); const w = RW[l][k]; const nm = (L) => L.map((x) => SN[l][x].join(' ').toLowerCase()).join(semi(l)); const m = STOPS.length;
  if (l === 'fr') return `${w.nom} : ${q.n} arrêts sur ${m}${q.off.length ? `. Arrêts sautés : ${nm(q.off)}` : ', aucun n’est sauté'}. Qui appuie sur « publier » : ${w.who}. À vérifier après : ${w.after}. ${EX.fr} La route se règle, genre par genre.`;
  if (l === 'en') return `${w.nom}: ${q.n} stops out of ${m}${q.off.length ? `. Stops skipped: ${nm(q.off)}` : ', none is skipped'}. Who presses “publish”: ${w.who}. To check afterwards: ${w.after}. ${EX.en} The route is yours to set, kind by kind.`;
  return `${w.nom}: ${stopsAr(q.n)} من ${m}${q.off.length ? `. المحطات المتجاوزة: ${nm(q.off)}` : '، ولا تُتجاوز أي محطة'}. من يضغط «نشر»: ${w.who}. ما نتحقق منه بعد ذلك: ${w.after}. ${EX.ar} والمسار تضبطه أنت لكل نوع.`; };

const CONTROLS0 = {
  fr: {
    minute: { label: 'Lecteurs dans la même minute', format: (v) => nf('fr', RE[v]), say: miSay('fr') },
    erreur: { label: 'Ce que l’outil fait seul', options: { listes: 'Listes tirées de l’article', version: 'Traduction signalée', appli: 'Copie remplacée à l’ouverture', partage: 'Aperçu refait', message: 'Message de correction' }, say: erSay('fr') },
    largeur: { label: 'Où lit-on le titre ?', options: LN.fr, say: laSay('fr') },
    quota: { label: 'Articles libres par mois', format: (v) => String(v), say: quSay('fr') },
    route: { label: 'Le texte', options: Object.fromEntries(RO_OPT.map((k) => [k, RW.fr[k].nom])), say: roSay('fr') },
  },
  en: {
    minute: { label: 'Readers in the same minute', format: (v) => nf('en', RE[v]), say: miSay('en') },
    erreur: { label: 'What the tool does by itself', options: { listes: 'Lists drawn from the article', version: 'Translation flagged', appli: 'Copy replaced on opening', partage: 'Preview rebuilt', message: 'Correction message' }, say: erSay('en') },
    largeur: { label: 'Where is the headline read?', options: LN.en, say: laSay('en') },
    quota: { label: 'Free articles a month', format: (v) => String(v), say: quSay('en') },
    route: { label: 'The text', options: Object.fromEntries(RO_OPT.map((k) => [k, RW.en[k].nom])), say: roSay('en') },
  },
  ar: {
    minute: { label: 'القرّاء في الدقيقة نفسها', format: (v) => nf('ar', RE[v]), say: miSay('ar') },
    erreur: { label: 'ما تفعله الأداة وحدها', options: { listes: 'قوائم مأخوذة من المقال', version: 'تنبيه الترجمة', appli: 'استبدال النسخة عند الفتح', partage: 'معاينة جديدة', message: 'رسالة تصحيح' }, say: erSay('ar') },
    largeur: { label: 'أين يُقرأ العنوان؟', options: LN.ar, say: laSay('ar') },
    quota: { label: 'المقالات المجانية في الشهر', format: (v) => String(v), say: quSay('ar') },
    route: { label: 'النص', options: Object.fromEntries(RO_OPT.map((k) => [k, RW.ar[k].nom])), say: roSay('ar') },
  },
};
export const CONTROLS = { ...CONTROLS0, fr: typo(CONTROLS0.fr) };

// ── lists used by the captions and the descriptions ───────────────────────
export const listMinute = (l) => span(MI.min, MI.max).map((i) => { const q = minute(i); return `${nf(l, q.n)}${col(l)} ${nf(l, q.a)}`; }).join(semi(l));
export const listErreur = (l) => ER_OPT.map((k) => `${CONTROLS[l].erreur.options[k]}${col(l)} ${FIXES[k].length}`).join(semi(l));
export const listLargeur = (l) => LA_OPT.map((k) => { const q = largeur(l, k); return `${LN[l][k]}${col(l)} ${q.w} / ${q.kept} / ${q.relen}`; }).join(semi(l));
export const listQuota = (l) => span(QT.min, QT.max).map((v) => `${v}${col(l)} ${nf(l, quota(v).meet)}`).join(semi(l));
export const listRoute = (l) => RO_OPT.map((k) => `${RW[l][k].nom}${col(l)} ${route(k).n}`).join(semi(l));

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Journal, magazine, application · 2027', title: ['Créer un journal', 'en ligne'], titleSize: 80, subtitle: ['Publier est un bouton.', 'Le journal, c’est avant et après.'], letters: ['J', 'O', 'U', 'R', 'N', 'A', 'L', '&', 'W', 'E', 'B', ''] },
    minute: { l: 'fr', title: 'La minute de la grande nouvelle', header: 'Questions posées à la base de données en une minute', alt: `Deux piles d’épreuves sur l’établi d’un imprimeur : l’une grandit avec le nombre de lecteurs, l’autre ne bouge jamais. Lecteurs, puis questions quand la page est refaite pour chaque personne : ${listMinute('fr')}. Page préparée une fois : ${MAKES * ASK}, toujours. Exemple construit.`, players: 'personnes', a: ['Page refaite', 'pour chaque personne'], b: ['Page préparée,', `refaite toutes les ${EVERY} s`], ask: 'questions', per: 'par seconde', fix: 'ne bouge pas', scale: `1 feuille = ${nf('fr', SHEET)} questions · 1 rognure = moins`, foot: `Exemple construit. ${ASK} questions par page fabriquée.` },
    erreur: { l: 'fr', title: 'Une erreur, huit endroits', header: `Le pont a pris ${RIGHT} mois de travaux, pas ${WRONG}`, alt: `Une galée d’imprimeur à huit cases. Dans chacune, un caractère de plomb porte le chiffre faux, ${WRONG}, ou le chiffre juste, ${RIGHT}. L’article est corrigé à la main ; chaque fonction de l’outil corrige ou fait suivre un certain nombre d’autres endroits : ${listErreur('fr')}. Exemple construit.`, place: { article: 'L’article', accueil: 'Page d’accueil', rubrique: 'Page de la rubrique', langue: 'Version autre langue', copie: 'Copie hors ligne', apercu: 'Aperçu du lien', notif: 'Notification envoyée', lettre: 'Lettre envoyée' }, ok: { article: 'corrigé à la main', accueil: 'corrigée avec l’article', rubrique: 'corrigée avec l’article', langue: '« en cours de correction »', copie: 'remplacée à l’ouverture', apercu: 'juste aux prochains partages', notif: 'suivie d’une correction', lettre: 'suivie d’une correction' }, bad: 'encore faux', done: ['endroit corrigé ou suivi', 'endroits corrigés ou suivis'], fn: ['fonction cochée', 'fonctions cochées'], foot: 'Exemple construit. L’article seul ne suffit pas.' },
    largeur: { l: 'fr', title: 'Un titre, quatre largeurs', header: 'Un petit plomb = un caractère, espaces comprises', alt: `Un composteur d’imprimeur dont la longueur est la largeur de la place. Place, caractères disponibles, caractères lus, puis longueur du titre réécrit : ${listLargeur('fr')}. Exemple construit.`, read: 'On lit', lost: 'Resté sur la table', none: 'Rien. Le titre passe en entier.', re: 'Réécrit pour cette place', keep: 'À garder tel quel', ch: 'caractères', foot: 'Largeurs d’exemple : essayez sur de vrais téléphones.' },
    quota: { l: 'fr', title: 'Combien rencontrent la limite ?', header: `${nf('fr', ALL)} personnes, rangées par articles lus en un mois`, alt: `Une casse d’imprimeur : chaque case contient les personnes qui ont lu ce nombre d’articles, un caractère pour ${SORT} personnes. Une règle de laiton glisse au nombre d’articles libres. Articles libres, puis personnes qui rencontrent la limite : ${listQuota('fr')}. Exemple construit.`, art: ['article', 'articles'], rule: (v) => `${v} ${v < 2 ? 'libre' : 'libres'}`, meet: ['rencontrent', 'la limite'], never: ['ne la voient', 'jamais'], beyond: ['articles lus', 'au-delà'], scale: `1 plomb = ${SORT} personnes`, foot: 'Exemple construit. Regardez vos propres chiffres.' },
    route: { l: 'fr', title: 'La route d’un texte', header: 'Huit arrêts possibles, une route par genre', alt: `Un casier de huit galées. Un paquet de composition ficelé passe par les galées utilisées, les autres sont retournées. Nombre d’arrêts : ${listRoute('fr')}. Exemple construit.`, skip: 'sauté', stops: 'arrêts', who: 'Qui publie', after: 'À vérifier après', foot: 'Exemple construit. La route se règle, genre par genre.' },
  },
  en: {
    cover: { eyebrow: 'Newspaper, magazine, news app · 2027', title: ['Create an online', 'newspaper'], titleSize: 82, subtitle: ['Publishing is one button.', 'The paper is before and after it.'], letters: ['N', 'E', 'W', 'S', 'P', 'A', 'G', 'E', 'W', 'E', 'B', ''] },
    minute: { l: 'en', title: 'The minute of the big news', header: 'Questions put to the database in one minute', alt: `Two piles of proofs on a printer’s bench: one grows with the number of readers, the other never moves. Readers, then questions when the page is rebuilt for each person: ${listMinute('en')}. Page prepared once: ${MAKES * ASK}, always. Constructed example.`, players: 'people', a: ['Page rebuilt', 'for each person'], b: ['Page prepared,', `remade every ${EVERY} s`], ask: 'questions', per: 'per second', fix: 'never moves', scale: `1 sheet = ${nf('en', SHEET)} questions · 1 offcut = fewer`, foot: `Constructed example. ${ASK} questions for each page made.` },
    erreur: { l: 'en', title: 'One mistake, eight places', header: `The bridge took ${RIGHT} months of repairs, not ${WRONG}`, alt: `A printer’s galley with eight slots. In each, a lead sort carries the wrong figure, ${WRONG}, or the right one, ${RIGHT}. The article is corrected by hand; each function of the tool corrects or follows up a number of other places: ${listErreur('en')}. Constructed example.`, place: { article: 'The article', accueil: 'Home page', rubrique: 'Section page', langue: 'Other language', copie: 'Offline copy', apercu: 'Link preview', notif: 'Notification sent', lettre: 'Newsletter sent' }, ok: { article: 'corrected by hand', accueil: 'corrected with the article', rubrique: 'corrected with the article', langue: 'says “being corrected”', copie: 'replaced on opening', apercu: 'right for the next shares', notif: 'followed by a correction', lettre: 'followed by a correction' }, bad: 'still wrong', done: ['place right or followed up', 'places right or followed up'], fn: ['function ticked', 'functions ticked'], foot: 'Constructed example. The article alone is not enough.' },
    largeur: { l: 'en', title: 'One headline, four widths', header: 'One small sort = one character, spaces included', alt: `A printer’s composing stick whose length is the width of the place. Place, characters available, characters read, then length of the rewritten headline: ${listLargeur('en')}. Constructed example.`, read: 'People read', lost: 'Left on the table', none: 'Nothing. The headline fits whole.', re: 'Rewritten for this place', keep: 'Keep it as it is', ch: 'characters', foot: 'Example widths: test on real phones.' },
    quota: { l: 'en', title: 'How many meet the limit?', header: `${nf('en', ALL)} people, sorted by articles read in a month`, alt: `A printer’s type case: each compartment holds the people who read that number of articles, one sort for ${SORT} people. A brass rule slides to the number of free articles. Free articles, then people who meet the limit: ${listQuota('en')}. Constructed example.`, art: ['article', 'articles'], rule: (v) => `${v} free`, meet: ['meet', 'the limit'], never: ['never', 'see it'], beyond: ['articles read', 'beyond it'], scale: `1 sort = ${SORT} people`, foot: 'Constructed example. Look at your own counts.' },
    route: { l: 'en', title: 'The route of a text', header: 'Eight possible stops, one route for each kind', alt: `A rack of eight galleys. A tied page of type goes through the galleys in use, the others are turned over. Number of stops: ${listRoute('en')}. Constructed example.`, skip: 'skipped', stops: 'stops', who: 'Who publishes', after: 'To check afterwards', foot: 'Constructed example. The route is set kind by kind.' },
  },
  ar: {
    cover: { eyebrow: 'جريدة ومجلة وموقع إخباري وتطبيق · 2027', title: ['إنشاء جريدة', 'إلكترونية'], titleSize: 108, subtitle: ['النشر زرّ واحد.', 'والجريدة ما يسبقه وما يليه.'], letters: ['ج', 'ر', 'ي', 'د', 'ة', 'خ', 'ب', 'ر', 'ع', 'ن', 'و', 'ق'] },
    minute: { l: 'ar', title: 'دقيقة الخبر الكبير', header: 'الأسئلة المطروحة على قاعدة البيانات في دقيقة', alt: `رزمتان من تجارب الطبع على طاولة مطبعة: واحدة تكبر مع عدد القرّاء، والأخرى لا تتحرك أبداً. عدد القرّاء، ثم الأسئلة حين يُعاد بناء الصفحة لكل شخص: ${listMinute('ar')}. الصفحة المحضَّرة مرة واحدة: ${MAKES * ASK} دائماً. مثال مركّب.`, players: 'قارئ', a: ['صفحة يُعاد بناؤها', 'لكل شخص'], b: ['صفحة محضَّرة،', `تُعاد كل ${EVERY} ثوانٍ`], ask: 'سؤال', askB: 'سؤالاً', per: 'في الثانية', fix: 'لا تتحرك', scale: `الورقة ${nf('ar', SHEET)} سؤال، والقصاصة أقل من ذلك`, foot: `مثال مركّب. ${ASK} سؤالاً لكل صفحة تُصنع.` },
    erreur: { l: 'ar', title: 'خطأ واحد في ثمانية أماكن', header: `دامت أشغال الجسر ${RIGHT} أشهر، لا ${WRONG}`, alt: `لوح طبّاع فيه ثماني خانات. في كل خانة حرف من الرصاص يحمل الرقم الخاطئ ${WRONG} أو الرقم الصحيح ${RIGHT}. يُصحَّح المقال باليد، وكل وظيفة في الأداة تصحّح عدداً من الأماكن الأخرى أو تُتبعها بتصحيح: ${listErreur('ar')}. مثال مركّب.`, place: { article: 'المقال', accueil: 'الصفحة الرئيسية', rubrique: 'صفحة القسم', langue: 'النسخة باللغة الأخرى', copie: 'النسخة في التطبيق', apercu: 'معاينة الرابط', notif: 'الإشعار المرسَل', lettre: 'النشرة المرسَلة' }, ok: { article: 'صُحّح باليد', accueil: 'صُحّحت مع المقال', rubrique: 'صُحّحت مع المقال', langue: 'عليها «قيد التصحيح»', copie: 'تُستبدل عند الفتح', apercu: 'صحيحة في المشاركات القادمة', notif: 'تبعه تصحيح', lettre: 'تبعها تصحيح' }, bad: 'ما زال خاطئاً', done: ['مكان صُحّح أو تبعه تصحيح', 'أماكن صُحّحت أو تبعها تصحيح'], fn: ['وظيفة مفعّلة', 'وظائف مفعّلة'], foot: 'مثال مركّب. تصحيح المقال وحده لا يكفي.' },
    largeur: { l: 'ar', title: 'عنوان واحد وأربعة مقاسات', header: 'كل قطعة رصاص صغيرة حرف واحد، مع المسافات', alt: `مصفّ حروف طوله عرض المكان. المكان، ثم الأحرف المتاحة، ثم الأحرف المقروءة، ثم طول العنوان المكتوب من جديد: ${listLargeur('ar')}. مثال مركّب.`, read: 'ما يُقرأ', lost: 'ما بقي على الطاولة', none: 'لا شيء. يظهر العنوان كاملاً.', re: 'كُتب من جديد لهذا المكان', keep: 'احتفظ به كما هو', ch: 'حرفاً', foot: 'مقاسات للمثال: جرّب على هواتف حقيقية.' },
    quota: { l: 'ar', title: 'كم قارئاً يصل إلى الحد؟', header: `${nf('ar', ALL)} قارئ، مرتّبون حسب ما قرؤوه في شهر`, alt: `صندوق حروف طبّاع: كل خانة فيها من قرؤوا هذا العدد من المقالات، والقطعة الواحدة تمثل ${SORT} قرّاء. مسطرة من النحاس تنزلق إلى عدد المقالات المجانية. المقالات المجانية، ثم من يصلون إلى الحد: ${listQuota('ar')}. مثال مركّب.`, rule: (v) => (v === 1 ? 'مقال مجاني' : v === 2 ? 'مقالان' : `${v} مجانية`), meet: ['يصلون', 'إلى الحد'], never: ['لا يرونه', 'أبداً'], beyond: ['مقالات قُرئت', 'بعد الحد'], scale: `القطعة الواحدة ${SORT} قرّاء`, foot: 'مثال مركّب. انظر إلى أرقامك أنت.' },
    route: { l: 'ar', title: 'مسار النص', header: 'ثماني محطات ممكنة، ولكل نوع مساره', alt: `خزانة فيها ثمانية ألواح. تمرّ صفحة مربوطة بخيط على الألواح المستعملة، والأخرى مقلوبة. عدد المحطات: ${listRoute('ar')}. مثال مركّب.`, skip: 'متجاوزة', stops: 'محطات', who: 'من ينشر', after: 'ما نتحقق منه بعد النشر', foot: 'مثال مركّب. يُضبط المسار لكل نوع.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
