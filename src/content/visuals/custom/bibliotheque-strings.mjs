// Data and words of the figures of bibliotheque.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: the library, the books, the authors, the readers, the
// loan rules, the dates and the numbers are invented to explain how a lending library tool is built. None is the rule of
// a real library, a statistic or a result obtained by anybody. No amount of money, no percentage.
const iso = (x) => '\u2066' + x + '\u2069';
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const num = (lang) => (x) => (lang === 'ar' ? iso(x) : String(x));

// ── 1. one title, four copies ─────────────────────────────────────────────
export const COPIES = [{ n: '0417', st: 'in' }, { n: '0418', st: 'out' }, { n: '0419', st: 'fix' }, { n: '0420', st: 'lost' }];

// ── 2. the loan desk: who, how many, how long, which day ──────────────────
export const LO_OPT = ['prof', 'max', 'res', 'closed'];
export const LO_DEF = { prof: false, max: false, res: false, closed: true };
export const LO_COMBOS = span(0, 15).map((n) => Object.fromEntries(LO_OPT.map((o, i) => [o, !!(n & (1 << i))])));
export const RULE = { eleve: { cap: 2, days: 14, held: 1 }, prof: { cap: 5, days: 28, held: 3 } };
export const GRID = { first: 10, today: 12, days: 35 }; // Sunday 10 January 2027 is cell 0, the loan is on Tuesday 12
export const kindOf = (s) => (s.prof ? 'prof' : 'eleve');
export const held = (s) => (s.max ? RULE[kindOf(s)].cap : RULE[kindOf(s)].held);
export const blocked = (s) => s.max || s.res;
export const planned = (s) => GRID.today + RULE[kindOf(s)].days; // counted in days of January
export const due = (s) => planned(s) + (s.closed ? 1 : 0);
const dayMonth = (d) => (d > 31 ? [d - 31, 1] : [d, 0]);
const WEEK = {
  fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
};
const MONTH = { fr: ['janvier', 'février'], en: ['January', 'February'], ar: ['جانفي', 'فيفري'] };
export const dateText = (lang, d) => { const [j, m] = dayMonth(d); const w = WEEK[lang][(d - GRID.first) % 7]; return `${w} ${num(lang)(j)} ${MONTH[lang][m]}`; };

// ── 3. the search: six invented books, five ways of typing ────────────────
export const BOOKS = [
  { id: 'ahlam', title: 'أحلام البحر', by: ['أمين بلقاسم', 'Amine Belkacem'], show: 0, st: 'in', at: 'A 2' },
  { id: 'reves', title: 'Les Rêves de la mer', by: ['Amine Belkacem', 'أمين بلقاسم'], show: 0, st: 'out', at: '26/01' },
  { id: 'etoiles', title: 'Étoiles du désert', by: ['Samia Haddad', 'سامية حداد'], show: 0, st: 'in', at: 'B 3' },
  { id: 'atfal', title: 'أطفال الواحة', by: ['سامية حداد', 'Samia Haddad'], show: 0, st: 'in', at: 'A 4' },
  { id: 'atlas', title: 'Atlas des oiseaux', by: ['Karim Meziane', 'كريم مزيان'], show: 0, st: 'site', at: 'C 1' },
  { id: 'jabr', title: 'مدخل إلى الجبر', by: ['ليلى عمراني', 'Leila Amrani'], show: 0, st: 'out', at: '19/01' },
];
export const SE_OPT = ['exact', 'accent', 'hamza', 'latin', 'faute'];
export const SE_DEF = 'latin';
export const QUERY = { exact: 'Étoiles du désert', accent: 'reves de la mer', hamza: 'احلام البحر', latin: 'أمين بلقاسم', faute: 'etoilles du desert' };
// letter by letter: only what is printed on the cover, compared as typed
export const plainFind = (q) => BOOKS.filter((b) => b.title.includes(q) || b.by[0].includes(q)).map((b) => b.id);
// prepared: accents, hamza, vowel signs and the article are set aside, both scripts of the author are read, one wrong letter passes
export const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u0655\u0670]/g, '').toLowerCase().replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').split(/[\s'’]+/).map((w) => (/^ال.{3,}/.test(w) ? w.slice(2) : w)).filter((w) => w.length > 2 || /[\u0600-\u06ff]/.test(w));
export const near = (a, b) => { if (a === b) return true; if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i += 1; let j = 0; while (j < Math.min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j += 1; return Math.max(a.length, b.length) - i - j <= 1; };
export const smartFind = (q) => BOOKS.filter((b) => { const bag = fold(`${b.title} ${b.by.join(' ')}`); return fold(q).every((w) => bag.some((z) => near(w, z))); }).map((b) => b.id);
const book = (id) => BOOKS.find((b) => b.id === id);

// ── 4. one shelf read by the scanner ──────────────────────────────────────
export const IN_OPT = ['miss', 'mis', 'back'];
export const IN_DEF = { miss: true, mis: true, back: true };
export const IN_COMBOS = span(0, 7).map((n) => Object.fromEntries(IN_OPT.map((o, i) => [o, !!(n & (1 << i))])));
export const SHELF = { own: 14, loan: [4, 10], gone: [2, 8], back: 10 }; // indexes on the shelf, 0 to 13; the stranger stands at 14
export const expected = SHELF.own - SHELF.loan.length;
export const gone = (s) => (s.miss ? SHELF.gone.length : 0);
export const stranger = (s) => (s.mis ? 1 : 0);
export const returned = (s) => (s.back ? 1 : 0);
export const scanned = (s) => expected - gone(s) + stranger(s) + returned(s);
export const toCheck = (s) => gone(s) + stranger(s) + returned(s);
export const sumIn = (s) => { const parts = `${expected}${gone(s) ? ` − ${gone(s)}` : ''}${stranger(s) ? ' + 1' : ''}${returned(s) ? ' + 1' : ''}`; return toCheck(s) ? `${parts} = ${scanned(s)}` : String(expected); };

// ── 5. readers waiting for the same title ─────────────────────────────────
export const QU = { min: 0, max: 9, def: 5, weeks: 2, limit: 6, copies: [1, 2, 3] };
export const waitWeeks = (v, copies) => Math.ceil(v / copies) * QU.weeks;
export const needed = (v) => Math.max(1, Math.ceil(v / (QU.limit / QU.weeks)));

// ── small Arabic counting helpers ─────────────────────────────────────────
const arWeeks = (n) => (n === 2 ? 'أسبوعين' : n <= 10 ? `${iso(n)} أسابيع` : `${iso(n)} أسبوعاً`);
const arWait = (n) => (n === 1 ? 'قارئ واحد ينتظر' : n === 2 ? 'قارئان ينتظران' : `${iso(n)} قرّاء ينتظرون`);

// ── the sentences under the controls ──────────────────────────────────────
function loSay(lang, s) {
  const N = num(lang); const r = RULE[kindOf(s)]; const h = held(s); const D = (d) => dateText(lang, d);
  if (lang === 'fr') {
    const who = s.prof ? 'Enseignant' : 'Élève'; const base = `${who}, ${r.cap} livres au plus pour ${r.days} jours, ${h} déjà ${h > 1 ? 'empruntés' : 'emprunté'}.`;
    if (blocked(s)) return `${base} Le prêt est bloqué : ${[s.max && 'le maximum est atteint', s.res && 'ce livre est mis de côté pour un autre lecteur, dont le nom ne se dit pas au comptoir'].filter(Boolean).join(', et ')}. ${s.max && s.res ? 'Rendre un livre ne suffirait pas : il faut aussi choisir un autre titre ou entrer dans la file.' : s.max ? 'Un livre rendu, et le prêt passe.' : 'L’écran propose la file d’attente ou un autre titre.'}${s.closed ? ' Aucune date n’est donnée, puisque rien ne sort.' : ''} ${EX.fr}`;
    return `${base} Prêt accepté : ${h} + 1 = ${h + 1} livres. ${s.closed ? `Le ${D(planned(s))}, la bibliothèque est fermée : la date passe toute seule au ${D(due(s))}.` : `À rendre le ${D(due(s))}.`} ${EX.fr}`;
  }
  if (lang === 'en') {
    const who = s.prof ? 'Teacher' : 'Pupil'; const base = `${who}, at most ${r.cap} books for ${r.days} days, ${h} already borrowed.`;
    if (blocked(s)) return `${base} The loan is blocked: ${[s.max && 'the maximum has been reached', s.res && 'this book is set aside for another reader, whose name is not said at the desk'].filter(Boolean).join(', and ')}. ${s.max && s.res ? 'Returning a book would not be enough: the reader must also choose another title or join the queue.' : s.max ? 'Return one book and the loan goes through.' : 'The screen suggests the queue or another title.'}${s.closed ? ' No date is given, since nothing leaves.' : ''} ${EX.en}`;
    return `${base} Loan accepted: ${h} + 1 = ${h + 1} books. ${s.closed ? `On ${D(planned(s))} the library is closed: the date moves by itself to ${D(due(s))}.` : `Due back on ${D(due(s))}.`} ${EX.en}`;
  }
  const base = s.prof ? `أستاذ: ${N(5)} كتب على الأكثر لمدة ${N(28)} يوماً، ${s.max ? `وعنده ${N(5)} كتب` : `وعنده الآن ${N(3)} كتب`}.` : `تلميذ: كتابان على الأكثر لمدة ${N(14)} يوماً، ${s.max ? 'وعنده كتابان' : 'وعنده الآن كتاب واحد'}.`;
  if (blocked(s)) return `${base} الإعارة متوقّفة: ${[s.max && 'بلغ القارئ الحدّ الأقصى', s.res && 'هذه النسخة محجوزة لقارئ آخر لا يُذكر اسمه عند المكتب'].filter(Boolean).join('، و')}. ${s.max && s.res ? 'إرجاع كتاب لا يكفي: يجب أيضاً اختيار عنوان آخر أو دخول قائمة الانتظار.' : s.max ? 'يُرجع كتاباً فتمرّ الإعارة.' : 'تقترح الشاشة قائمة الانتظار أو عنواناً آخر.'}${s.closed ? ' ولا يُعطى أي تاريخ لأن لا شيء يخرج.' : ''} ${EX.ar}`;
  return `${base} الإعارة مقبولة، فيصير عنده ${s.prof ? `${N(4)} كتب` : 'كتابان'}. ${s.closed ? `المكتبة مغلقة يوم ${D(planned(s))}، فينتقل التاريخ وحده إلى يوم ${D(due(s))}.` : `يُرجَع يوم ${D(due(s))}.`} ${EX.ar}`;
}
const WHY = {
  fr: { exact: 'Titre écrit exactement.', accent: 'Sans accent : « reves » vaut « rêves ».', hamza: 'Sans hamza : « احلام » vaut « أحلام ».', latin: 'Un nom d’auteur en arabe : sa fiche garde aussi l’écriture latine.', faute: 'Une lettre de trop et pas d’accents : « etoilles » reste proche de « étoiles ».' },
  en: { exact: 'The title typed exactly.', accent: 'No accents: “reves” counts as “rêves”.', hamza: 'No hamza: “احلام” counts as “أحلام”.', latin: 'An author’s name in Arabic: the author’s record also holds the Latin spelling.', faute: 'One letter too many and no accents: “etoilles” is still close to “étoiles”.' },
  ar: { exact: 'العنوان مكتوب كما هو تماماً.', accent: `دون علامات فرنسية: «${iso('reves')}» تساوي «${iso('rêves')}».`, hamza: 'دون همزة: «احلام» تساوي «أحلام».', latin: 'اسم المؤلّف بالعربية: بطاقته تحفظ أيضاً كتابته باللاتينية.', faute: `حرف زائد ودون علامات: «${iso('etoilles')}» تبقى قريبة من «${iso('étoiles')}».` },
};
const quote = (lang, x) => (lang === 'en' ? `“${x}”` : lang === 'fr' ? `« ${x} »` : `«${/[A-Za-z]/.test(x) ? iso(x) : x}»`);
const where = (lang, b) => ({
  fr: { in: `en rayon ${b.at}`, out: `prêté, retour prévu le ${b.at}`, site: `à lire sur place, rayon ${b.at}` },
  en: { in: `on shelf ${b.at}`, out: `out, due back on ${b.at}`, site: `read on site, shelf ${b.at}` },
  ar: { in: `متوفّر في الرفّ ${iso(b.at)}`, out: `مُعار، يُنتظر إرجاعه يوم ${iso(b.at)}`, site: `للمطالعة في القاعة، الرفّ ${iso(b.at)}` },
}[lang][b.st]);
function seSay(lang, k) {
  const N = num(lang); const p = plainFind(QUERY[k]).length; const f = smartFind(QUERY[k]).map(book);
  const list = f.map((b) => `${quote(lang, b.title)}${lang === 'ar' ? '،' : ','} ${where(lang, b)}`).join(lang === 'ar' ? '؛ ' : lang === 'fr' ? ' ; ' : '; ');
  if (lang === 'fr') return `${WHY.fr[k]} Lettre à lettre : ${p ? `${p} livre` : 'aucun livre'}. Recherche préparée : ${f.length} livre${f.length > 1 ? 's' : ''}. ${list}. Le lecteur ne voit jamais qui a emprunté. ${EX.fr}`;
  if (lang === 'en') return `${WHY.en[k]} Letter by letter: ${p ? `${p} book` : 'no book'}. Prepared search: ${f.length} book${f.length > 1 ? 's' : ''}. ${list}. The reader never sees who borrowed it. ${EX.en}`;
  return `${WHY.ar[k]} حرفاً بحرف: ${p ? 'كتاب واحد' : 'لا كتاب'}. بحث مُعدّ: ${f.length === 1 ? 'كتاب واحد' : f.length === 2 ? 'كتابان' : `${N(f.length)} كتب`}. ${list}. ولا يرى القارئ أبداً من استعار الكتاب. ${EX.ar}`;
}
function inSay(lang, s) {
  const n = toCheck(s); const same = n > 0 && scanned(s) === expected; const E = `${SHELF.own} − ${SHELF.loan.length} = ${expected}`;
  if (lang === 'fr') {
    const w = [gone(s) && `${gone(s)} livres à chercher`, stranger(s) && '1 livre d’un autre rayon à remettre à sa place', returned(s) && '1 livre noté « prêté » alors qu’il est là'].filter(Boolean);
    return `L’étagère compte ${SHELF.own} livres, dont ${SHELF.loan.length} prêtés : ${E} attendus. Le scanner en lit ${sumIn(s)}. ${n ? `À vérifier : ${w.join(', ')}${w.length > 1 ? `, soit ${n}` : ''}.` : 'Rien à vérifier.'}${same ? ' Le total tombe juste et l’étagère est fausse : compter ne suffit pas.' : ''} ${EX.fr}`;
  }
  if (lang === 'en') {
    const w = [gone(s) && `${gone(s)} books to look for`, stranger(s) && '1 book from another shelf to put back', returned(s) && '1 book marked “on loan” although it is here'].filter(Boolean);
    return `The shelf holds ${SHELF.own} books, ${SHELF.loan.length} of them on loan: ${E} expected. The scanner reads ${sumIn(s)}. ${n ? `To check: ${w.join(', ')}${w.length > 1 ? `, so ${n}` : ''}.` : 'Nothing to check.'}${same ? ' The total is right and the shelf is wrong: counting is not enough.' : ''} ${EX.en}`;
  }
  const w = [gone(s) && 'كتابان يجب البحث عنهما', stranger(s) && 'كتاب من رفّ آخر يُعاد إلى مكانه', returned(s) && 'كتاب مسجّل «مُعاراً» وهو هنا'].filter(Boolean);
  const total = n === 1 ? 'حالة واحدة' : n === 2 ? 'حالتان' : `${iso(n)} حالات`;
  return `للرفّ ${iso(SHELF.own)} كتاباً منها كتابان مُعاران، فالمنتظَر ${iso(E)}. ويقرأ الماسح ${iso(sumIn(s))}. ${n ? `للتحقّق: ${w.join('، و')}${w.length > 1 ? `، أي ${total}` : ''}.` : 'لا شيء للتحقّق.'}${same ? ' المجموع صحيح والرفّ خاطئ: العدّ وحده لا يكفي.' : ''} ${EX.ar}`;
}
function quSay(lang, v) {
  const [a, b, d] = QU.copies.map((c) => waitWeeks(v, c)); const n = needed(v);
  if (lang === 'fr') {
    if (!v) return `Personne n’attend ce titre : le prochain exemplaire rendu retourne en rayon, et il n’y a rien à acheter. ${EX.fr}`;
    return `${v} lecteur${v > 1 ? 's attendent' : ' attend'}, et chacun garde le livre ${QU.weeks} semaines. ${v > 1 ? 'Le dernier' : 'Il'} l’obtient au bout de ${a} semaines avec 1 exemplaire, ${b} avec 2, ${d} avec 3. Pour que personne n’attende plus de ${QU.limit} semaines, la limite choisie ici, ${n === 1 ? '1 exemplaire suffit : inutile d’en acheter un autre.' : `il en faut ${n} : la liste d’attente justifie l’achat.`} ${EX.fr}`;
  }
  if (lang === 'en') {
    if (!v) return `Nobody is waiting for this title: the next copy returned goes back to its shelf, and there is nothing to buy. ${EX.en}`;
    return `${v} reader${v > 1 ? 's are' : ' is'} waiting, and each keeps the book for ${QU.weeks} weeks. ${v > 1 ? 'The last one' : 'That reader'} gets it after ${a} weeks with 1 copy, ${b} with 2, ${d} with 3. For nobody to wait more than ${QU.limit} weeks, the limit chosen here, ${n === 1 ? '1 copy is enough: no need to buy another.' : `${n} copies are needed: the waiting list justifies the purchase.`} ${EX.en}`;
  }
  if (!v) return `لا أحد ينتظر هذا العنوان: النسخة التي تُرجَع تعود إلى رفّها، ولا حاجة إلى الشراء. ${EX.ar}`;
  return `${arWait(v)}، وكل قارئ يحتفظ بالكتاب أسبوعين. ${v > 2 ? 'يصل الكتاب إلى آخرهم' : v === 2 ? 'يصل الكتاب إلى الثاني' : 'يصل إليه الكتاب'} بعد ${arWeeks(a)} بنسخة واحدة، وبعد ${arWeeks(b)} بنسختين، وبعد ${arWeeks(d)} بثلاث نسخ. وحتى لا ينتظر أحد أكثر من ${arWeeks(QU.limit)}، وهو الحدّ المختار هنا، ${n === 1 ? 'تكفي نسخة واحدة ولا حاجة إلى شراء أخرى.' : `نحتاج إلى ${n === 2 ? 'نسختين' : 'ثلاث نسخ'}: قائمة الانتظار تبرّر الشراء.`} ${EX.ar}`;
}

export const CONTROLS = {
  fr: {
    pret: { label: 'Au comptoir', options: ['c’est un enseignant', 'il a déjà son maximum', 'le livre est réservé', 'bibliothèque fermée ce jour-là'], say: (s) => loSay('fr', s) },
    recherche: { label: 'Le lecteur tape', options: ['le titre exact', 'sans accents', 'l’arabe sans hamza', 'l’auteur dans l’autre écriture', 'avec une faute'], say: (k) => seSay('fr', k) },
    inventaire: { label: 'Sur l’étagère', options: ['deux livres manquent', 'un livre vient d’ailleurs', 'un « prêté » est là'], say: (s) => inSay('fr', s) },
    attente: { label: 'Lecteurs en attente', format: (v) => String(v), say: (v) => quSay('fr', v) },
  },
  en: {
    pret: { label: 'At the desk', options: ['it is a teacher', 'already at the maximum', 'the book is reserved', 'library closed on that day'], say: (s) => loSay('en', s) },
    recherche: { label: 'The reader types', options: ['the exact title', 'without accents', 'Arabic without hamza', 'the author in the other script', 'with a typing mistake'], say: (k) => seSay('en', k) },
    inventaire: { label: 'On the shelf', options: ['two books are missing', 'one book is from elsewhere', 'one “on loan” is here'], say: (s) => inSay('en', s) },
    attente: { label: 'Readers waiting', format: (v) => String(v), say: (v) => quSay('en', v) },
  },
  ar: {
    pret: { label: 'عند مكتب الإعارة', options: ['القارئ أستاذ', 'بلغ الحدّ الأقصى', 'الكتاب محجوز', 'المكتبة مغلقة ذلك اليوم'], say: (s) => loSay('ar', s) },
    recherche: { label: 'يكتب القارئ', options: ['العنوان كما هو', 'دون علامات فرنسية', 'العربية دون همزة', 'المؤلّف بالكتابة الأخرى', 'بخطأ في الكتابة'], say: (k) => seSay('ar', k) },
    inventaire: { label: 'على الرفّ', options: ['كتابان ناقصان', 'كتاب من رفّ آخر', 'كتاب «مُعار» وهو هنا'], say: (s) => inSay('ar', s) },
    attente: { label: 'القرّاء المنتظرون', format: (v) => iso(v), say: (v) => quSay('ar', v) },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Écoles, universités, communes · Algérie · 2027', title: ['Logiciel gestion', 'bibliothèque'], titleSize: 80, subtitle: ['Catalogue, prêts, retours,', 'réservations, inventaire :', 'savoir où est chaque livre'], hole: 'Prêté à qui ?' },
    exemplaires: {
      title: 'Un titre, quatre exemplaires',
      alt: 'Une fiche de catalogue, « Les Rêves de la mer » d’Amine Belkacem, reliée à quatre exemplaires. Le 0417 est en rayon B 3. Le 0418 est prêté, retour prévu le 26/01. Le 0419 est en réparation. Le 0420 est introuvable depuis l’inventaire. Un titre, quatre exemplaires, un seul à prêter maintenant. Exemple construit.',
      header: 'On demande un titre ; on prête un exemplaire · exemple construit', card: ['Les Rêves de la mer', 'Belkacem, Amine · بلقاسم، أمين', 'roman · français'], drawer: 'une fiche',
      st: { in: ['en rayon', 'étagère B 3'], out: ['prêté', 'retour le 26/01'], fix: ['en réparation', 'à l’atelier'], lost: ['introuvable', 'à l’inventaire'] },
      tally: ['titre', 'exemplaires', 'à prêter maintenant'],
      line1: '« Combien de livres ? » : la question a trois réponses justes.', foot: 'Exemple construit : livre, auteur et numéros inventés.',
    },
    pret: {
      lang: 'fr', title: 'Deux lectures, et l’écran répond',
      alt: 'Un comptoir de prêt construit pour l’exemple, le mardi 12 janvier. Un élève peut garder 2 livres pendant 14 jours, un enseignant 5 livres pendant 28 jours. Le prêt est accepté et daté, sauf si le maximum est atteint ou si le livre est mis de côté pour un autre lecteur. Si la bibliothèque est fermée le jour prévu, la date passe au jour d’ouverture suivant : du mardi 26 au mercredi 27 janvier pour un élève, du mardi 9 au mercredi 10 février pour un enseignant. Exemple construit.',
      header: 'Changez la situation au comptoir · exemple construit', ok: 'Prêt accepté', no: 'Prêt bloqué', back: (d) => `à rendre le ${d}`, moved: (d) => `fermé le ${d} : date décalée`, open: 'jour d’ouverture : la date ne bouge pas',
      max: (n) => `${n} livres sur ${n} : maximum atteint`, res: 'mis de côté pour un autre lecteur', fixMax: 'Rendre un livre, puis recommencer', fixRes: 'Proposer la file d’attente ou un autre titre', card: 'Carte de lecteur', who: { eleve: 'Élève', prof: 'Enseignant' }, rule: (r) => `${r.cap} livres · ${r.days} jours`,
      has: (h, cap) => `${h} sur ${cap}, rien ne sort`, plus: (h, cap) => `${h} + 1 = ${h + 1} sur ${cap}`, cal: 'janvier, février', days: ['D', 'L', 'M', 'M', 'J', 'V', 'S'], today: 'prêt', dueK: 'retour', shut: 'fermé',
      line1: 'La raison s’affiche ; personne ne discute avec un bip.', foot: 'Exemple construit : règles, dates et lecteurs inventés.',
    },
    recherche: {
      title: 'Ce que le lecteur tape, ce qu’il trouve',
      alt: 'Six livres inventés, en français et en arabe, et cinq façons de chercher. Le titre exact « Étoiles du désert » donne 1 livre. « reves de la mer », sans accents, en donne 0 lettre à lettre et 1 avec une recherche préparée. « احلام البحر », sans hamza, 0 et 1. Le nom d’auteur « أمين بلقاسم », 1 et 2, car sa fiche garde les deux écritures. « etoilles du desert », avec une faute, 0 et 1. Exemple construit.',
      header: 'Choisissez la façon d’écrire · exemple construit', plain: 'lettre à lettre', smart: 'recherche préparée', st: { in: (a) => `rayon ${a}`, out: (a) => `retour ${a}`, site: (a) => `sur place, ${a}` },
      line1: 'Le lecteur voit où est le livre, jamais qui l’a emprunté.', foot: 'Exemple construit : titres, auteurs et rayons inventés.',
    },
    inventaire: {
      title: 'Une étagère lue par le scanner',
      alt: 'Une étagère construite pour l’exemple : 14 livres lui appartiennent, 2 sont prêtés, 12 sont donc attendus. Selon les cas, 2 livres manquent, 1 livre vient d’un autre rayon, 1 livre noté prêté est là. Avec les trois à la fois, le scanner lit 12 − 2 + 1 + 1 = 12 livres : le total est juste, et pourtant 4 livres sont à vérifier. Exemple construit.',
      header: 'Activez ce qui cloche sur l’étagère · exemple construit', loan: 'prêté', here: 'là !', tally: ['attendus', 'lus', 'à vérifier'], todo: { miss: '2 à chercher', mis: '1 à replacer', back: '1 retour à noter' },
      line1: 'Un total juste peut cacher une étagère fausse.', foot: 'Exemple construit : 14 livres, dont 2 prêtés, donc 12 attendus.',
    },
    attente: {
      title: 'Même file, un, deux ou trois exemplaires',
      alt: `Des lecteurs attendent le même titre ; chacun le garde 2 semaines. Avec 5 lecteurs, le dernier l’obtient après ${waitWeeks(5, 1)} semaines avec 1 exemplaire, ${waitWeeks(5, 2)} avec 2, ${waitWeeks(5, 3)} avec 3. Avec 9 lecteurs : ${waitWeeks(9, 1)}, ${waitWeeks(9, 2)} et ${waitWeeks(9, 3)} semaines. Une limite de 6 semaines, choisie pour l’exemple, dit combien d’exemplaires il faut. Exemple construit.`,
      header: 'Allongez la file d’attente · exemple construit', copy: ['1 exemplaire', '2 exemplaires', '3 exemplaires'], weeks: (n) => `${n} semaines`, none: 'pas d’attente', limit: 'limite : 6 semaines', axis: 'semaines d’attente', empty: 'personne n’attend',
      need: (n) => (n === 1 ? 'Pour tenir la limite : 1 exemplaire suffit' : `Pour tenir la limite : ${n} exemplaires`), zero: 'Rien à acheter pour ce titre',
      line1: 'La file dit quoi acheter, sans classer un seul lecteur.', foot: 'Exemple construit : prêts de 2 semaines, sans renouvellement.',
    },
  },
  en: {
    cover: { eyebrow: 'Schools, universities, towns · Algeria · 2027', title: ['Library management', 'software'], titleSize: 74, subtitle: ['Catalogue, loans, returns,', 'reservations, stocktaking:', 'know where every book is'], hole: 'Lent to whom?' },
    exemplaires: {
      title: 'One title, four copies',
      alt: 'A catalogue card, “Les Rêves de la mer” by Amine Belkacem, linked to four copies. Copy 0417 is on shelf B 3. Copy 0418 is on loan, due back on 26/01. Copy 0419 is being repaired. Copy 0420 has not been found since the stocktake. One title, four copies, a single one to lend now. Constructed example.',
      header: 'People ask for a title; you lend a copy · constructed example', card: ['Les Rêves de la mer', 'Belkacem, Amine · بلقاسم، أمين', 'novel · French'], drawer: 'one record',
      st: { in: ['on the shelf', 'shelf B 3'], out: ['on loan', 'due 26/01'], fix: ['in repair', 'at the workshop'], lost: ['not found', 'at stocktake'] },
      tally: ['title', 'copies', 'to lend now'],
      line1: '“How many books?” is a question with three right answers.', foot: 'Constructed example: invented book, author and numbers.',
    },
    pret: {
      lang: 'en', title: 'Two scans, and the screen answers',
      alt: 'A loan desk constructed for the example, on Tuesday 12 January. A pupil may keep 2 books for 14 days, a teacher 5 books for 28 days. The loan is accepted and dated, unless the maximum has been reached or the book is set aside for another reader. If the library is closed on the planned day, the date moves to the next open day: from Tuesday 26 to Wednesday 27 January for a pupil, from Tuesday 9 to Wednesday 10 February for a teacher. Constructed example.',
      header: 'Change what happens at the desk · constructed example', ok: 'Loan accepted', no: 'Loan blocked', back: (d) => `due back on ${d}`, moved: (d) => `closed on ${d}: date moved`, open: 'the library is open: the date stands',
      max: (n) => `${n} books out of ${n}: maximum reached`, res: 'set aside for another reader', fixMax: 'Return one book, then try again', fixRes: 'Suggest the queue or another title', card: 'Reader’s card', who: { eleve: 'Pupil', prof: 'Teacher' }, rule: (r) => `${r.cap} books · ${r.days} days`,
      has: (h, cap) => `${h} of ${cap}, nothing leaves`, plus: (h, cap) => `${h} + 1 = ${h + 1} of ${cap}`, cal: 'January, February', days: ['S', 'M', 'T', 'W', 'T', 'F', 'S'], today: 'loan', dueK: 'due', shut: 'closed',
      line1: 'The reason is on the screen; nobody argues with a beep.', foot: 'Constructed example: invented rules, dates and readers.',
    },
    recherche: {
      title: 'What the reader types, what comes up',
      alt: 'Six invented books, in French and Arabic, and five ways of searching. The exact title “Étoiles du désert” gives 1 book. “reves de la mer”, without accents, gives 0 letter by letter and 1 with a prepared search. “احلام البحر”, without hamza, 0 and 1. The author’s name “أمين بلقاسم”, 1 and 2, because the author’s record holds both scripts. “etoilles du desert”, with a mistake, 0 and 1. Constructed example.',
      header: 'Choose a way of typing · constructed example', plain: 'letter by letter', smart: 'prepared search', st: { in: (a) => `shelf ${a}`, out: (a) => `due ${a}`, site: (a) => `on site, ${a}` },
      line1: 'The reader sees where the book is, never who has it.', foot: 'Constructed example: invented titles, authors and shelves.',
    },
    inventaire: {
      title: 'One shelf read by the scanner',
      alt: 'A shelf constructed for the example: 14 books belong to it, 2 are on loan, so 12 are expected. Depending on the case, 2 books are missing, 1 book comes from another shelf, 1 book marked on loan is here. With all three at once, the scanner reads 12 − 2 + 1 + 1 = 12 books: the total is right, and yet 4 books need checking. Constructed example.',
      header: 'Switch on what is wrong on the shelf · constructed example', loan: 'on loan', here: 'here!', tally: ['expected', 'read', 'to check'], todo: { miss: '2 to look for', mis: '1 to put back', back: '1 return to record' },
      line1: 'A right total can hide a wrong shelf.', foot: 'Constructed example: 14 books, 2 on loan, so 12 expected.',
    },
    attente: {
      title: 'Same queue: one, two or three copies',
      alt: `Readers are waiting for the same title; each keeps it for 2 weeks. With 5 readers, the last one gets it after ${waitWeeks(5, 1)} weeks with 1 copy, ${waitWeeks(5, 2)} with 2, ${waitWeeks(5, 3)} with 3. With 9 readers: ${waitWeeks(9, 1)}, ${waitWeeks(9, 2)} and ${waitWeeks(9, 3)} weeks. A limit of 6 weeks, chosen for the example, says how many copies are needed. Constructed example.`,
      header: 'Make the waiting list longer · constructed example', copy: ['1 copy', '2 copies', '3 copies'], weeks: (n) => `${n} weeks`, none: 'no wait', limit: 'limit: 6 weeks', axis: 'weeks of waiting', empty: 'nobody is waiting',
      need: (n) => (n === 1 ? 'To keep the limit: 1 copy is enough' : `To keep the limit: ${n} copies`), zero: 'Nothing to buy for this title',
      line1: 'The queue says what to buy, without ranking any reader.', foot: 'Constructed example: loans of 2 weeks, no renewal.',
    },
  },
  ar: {
    cover: { eyebrow: `مدارس وجامعات وبلديات · الجزائر · ${iso(2027)}`, title: ['برنامج تسيير', 'مكتبة'], titleSize: 92, subtitle: ['الفهرس والإعارة والإرجاع', 'والحجز والجرد:', 'أن نعرف أين كل كتاب'], hole: 'عند من؟' },
    exemplaires: {
      title: 'عنوان واحد وأربع نسخ',
      alt: `بطاقة فهرس لكتاب «${iso('Les Rêves de la mer')}» لأمين بلقاسم، مرتبطة بأربع نسخ. النسخة ${iso('0417')} على الرفّ ${iso('B 3')}. والنسخة ${iso('0418')} مُعارة ويُنتظر إرجاعها يوم ${iso('26/01')}. والنسخة ${iso('0419')} في الإصلاح. والنسخة ${iso('0420')} لم توجد منذ الجرد. عنوان واحد، وأربع نسخ، ونسخة واحدة فقط يمكن إعارتها الآن. مثال مركّب.`,
      header: 'القارئ يطلب عنواناً ونحن نعير نسخة · مثال مركّب', card: ['Les Rêves de la mer', 'بلقاسم، أمين · Belkacem, Amine', 'رواية · بالفرنسية'], drawer: 'بطاقة واحدة',
      st: { in: ['على الرفّ', `الرفّ ${iso('B 3')}`], out: ['مُعارة', `تعود ${iso('26/01')}`], fix: ['في الإصلاح', 'عند الورشة'], lost: ['غير موجودة', 'عند الجرد'] },
      tally: ['عنوان', 'نسخ', 'يمكن إعارتها الآن'],
      line1: '«كم كتاباً عندنا؟» سؤال له ثلاثة أجوبة صحيحة.', foot: 'مثال مركّب: الكتاب والمؤلّف والأرقام من الخيال.',
    },
    pret: {
      lang: 'ar', title: 'مسحتان والشاشة تجيب',
      alt: `مكتب إعارة مركّب للمثال، يوم الثلاثاء ${iso(12)} جانفي. للتلميذ كتابان لمدة ${iso(14)} يوماً، وللأستاذ ${iso(5)} كتب لمدة ${iso(28)} يوماً. تُقبل الإعارة ويُحدَّد تاريخها إلا إذا بلغ القارئ الحدّ الأقصى أو كان الكتاب محجوزاً لقارئ آخر. وإذا كانت المكتبة مغلقة في اليوم المنتظر انتقل التاريخ إلى يوم الفتح التالي: من الثلاثاء ${iso(26)} إلى الأربعاء ${iso(27)} جانفي للتلميذ، ومن الثلاثاء ${iso(9)} إلى الأربعاء ${iso(10)} فيفري للأستاذ. مثال مركّب.`,
      header: 'غيّروا ما يحدث عند المكتب · مثال مركّب', ok: 'الإعارة مقبولة', no: 'الإعارة متوقّفة', back: (d) => `تُرجَع يوم ${d}`, moved: (d) => `مغلقة يوم ${d}: تأخّر التاريخ يوماً`, open: 'المكتبة مفتوحة: التاريخ لا يتغيّر',
      max: (n) => `بلغ الحدّ الأقصى: ${n === 2 ? 'كتابان' : `${iso(n)} كتب`}`, res: 'محجوز لقارئ آخر', fixMax: 'يُرجع كتاباً ثم نعيد المحاولة', fixRes: 'نقترح قائمة الانتظار أو عنواناً آخر', card: 'بطاقة القارئ', who: { eleve: 'تلميذ', prof: 'أستاذ' }, rule: (r) => `${r.cap === 2 ? 'كتابان' : `${iso(r.cap)} كتب`} · ${iso(r.days)} يوماً`,
      has: (h, cap) => `${iso(h)} من ${iso(cap)}، لا شيء يخرج`, plus: (h, cap) => `بعد الإعارة: ${iso(h + 1)} من ${iso(cap)}`, cal: 'جانفي وفيفري', days: ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'], today: 'الإعارة', dueK: 'الإرجاع', shut: 'مغلقة',
      line1: 'السبب مكتوب على الشاشة، فلا جدال أمام صفّارة.', foot: 'مثال مركّب: القواعد والتواريخ والقرّاء من الخيال.',
    },
    recherche: {
      title: 'ما يكتبه القارئ وما يجده',
      alt: `ستة كتب من الخيال بالعربية والفرنسية، وخمس طرق للبحث. العنوان كما هو «${iso('Étoiles du désert')}» يعطي كتاباً واحداً. و«${iso('reves de la mer')}» دون علامات لا يعطي شيئاً حرفاً بحرف، ويعطي كتاباً واحداً ببحث مُعدّ. و«احلام البحر» دون همزة كذلك. واسم المؤلّف «أمين بلقاسم» يعطي كتاباً واحداً ثم كتابين، لأن بطاقته تحفظ الكتابتين. و«${iso('etoilles du desert')}» بخطأ لا يعطي شيئاً ثم كتاباً واحداً. مثال مركّب.`,
      header: 'اختاروا طريقة الكتابة · مثال مركّب', plain: 'حرفاً بحرف', smart: 'بحث مُعدّ', st: { in: (a) => `الرفّ ${iso(a)}`, out: (a) => `يعود ${iso(a)}`, site: (a) => `في القاعة، ${iso(a)}` },
      line1: 'يرى القارئ أين الكتاب، ولا يرى أبداً من استعاره.', foot: 'مثال مركّب: العناوين والمؤلّفون والرفوف من الخيال.',
    },
    inventaire: {
      title: 'رفّ يقرؤه الماسح',
      alt: `رفّ مركّب للمثال: له ${iso(14)} كتاباً، منها كتابان مُعاران، فالمنتظَر ${iso(12)}. وحسب الحالة ينقص كتابان، أو يأتي كتاب من رفّ آخر، أو يوجد كتاب مسجّل مُعاراً. وحين تجتمع الحالات الثلاث يقرأ الماسح ${iso('12 − 2 + 1 + 1 = 12')}: المجموع صحيح ومع ذلك ${iso(4)} كتب تحتاج إلى تحقّق. مثال مركّب.`,
      header: 'فعّلوا ما هو خاطئ على الرفّ · مثال مركّب', loan: 'مُعار', here: 'هنا!', tally: ['منتظَرة', 'مقروءة', 'للتحقّق'], todo: { miss: 'كتابان للبحث', mis: 'كتاب يعود إلى رفّه', back: 'إرجاع يُسجَّل' },
      line1: 'مجموع صحيح قد يخفي رفّاً خاطئاً.', foot: `مثال مركّب: ${iso(14)} كتاباً منها كتابان مُعاران، فالمنتظَر ${iso(12)}.`,
    },
    attente: {
      title: 'الطابور نفسه بنسخة أو نسختين أو ثلاث',
      alt: `قرّاء ينتظرون العنوان نفسه، وكل واحد يحتفظ به أسبوعين. مع ${iso(5)} قرّاء يصل الكتاب إلى آخرهم بعد ${arWeeks(waitWeeks(5, 1))} بنسخة واحدة، وبعد ${arWeeks(waitWeeks(5, 2))} بنسختين، وبعد ${arWeeks(waitWeeks(5, 3))} بثلاث نسخ. وحدّ من ${iso(6)} أسابيع، اختير للمثال، يبيّن كم نسخة نحتاج. مثال مركّب.`,
      header: 'أطيلوا قائمة الانتظار · مثال مركّب', copy: ['نسخة واحدة', 'نسختان', `${iso(3)} نسخ`], weeks: (n) => (n === 2 ? 'أسبوعان' : arWeeks(n)), none: 'دون انتظار', limit: `الحدّ: ${iso(6)} أسابيع`, axis: 'أسابيع الانتظار', empty: 'لا أحد ينتظر',
      need: (n) => (n === 1 ? 'لاحترام الحدّ تكفي نسخة واحدة' : n === 2 ? 'لاحترام الحدّ نحتاج إلى نسختين' : `لاحترام الحدّ نحتاج إلى ${iso(3)} نسخ`), zero: 'لا شيء يُشترى لهذا العنوان',
      line1: 'الطابور يقول ماذا نشتري، دون ترتيب أي قارئ.', foot: 'مثال مركّب: إعارات من أسبوعين دون تمديد.',
    },
  },
};
