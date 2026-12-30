// Data, arithmetic and words of the figures of feuilletoir.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The film, its versions, the viewers, the rates, the works, the hours and the steps are constructed examples.
// The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const N = '\u00a0';
const sum = (L) => L.reduce((a, b) => a + b, 0);
// Arabic: small counts in words, then the right form of the noun
const arFi = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
const arM = (n) => ['لا شيء', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, sg, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const viewAr = (n) => cnt(n, 'لا أحد', 'مشاهد واحد', 'مشاهدان', 'مشاهدين', 'مشاهداً', 'مشاهد', arM);
const verAr = (n) => cnt(n, 'لا نسخة', 'نسخة واحدة', 'نسختان', 'نسخ', 'نسخة', 'نسخة', arFi);
export const weekAr = (n) => cnt(n, 'صفر', 'أسبوع واحد', 'أسبوعان', 'أسابيع', 'أسبوعاً', 'أسبوع', arM);
export const hourAr = (n) => cnt(n, 'صفر', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة', 'ساعة', arFi);
const tapAr = (n) => cnt(n, 'لا نقرة', 'نقرة واحدة', 'نقرتان', 'نقرات', 'نقرة', 'نقرة', arFi);
const stepAr = (n) => cnt(n, 'لا خطوة', 'خطوة واحدة', 'خطوتان', 'خطوات', 'خطوة', 'خطوة', arFi);
const fieldAr = (n) => cnt(n, 'لا حقل', 'حقل واحد', 'حقلان', 'حقول', 'حقلاً', 'حقل', arM);
const minAr = (n) => cnt(n, '', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', 'دقيقة', arFi);
const secAr = (n) => cnt(n, 'صفر', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية', 'ثانية', arFi);
const low = (l, w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1));
const list = (l, L) => (l === 'ar' ? L.join('، ') : L.map((w) => low(l, w)).join(', '));
// numbers: 4 650 / 4,650 / 4650, and 0,4 / 0.4
export const big = (l, n) => (l === 'ar' ? String(n) : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, l === 'fr' ? N : ','));
export const dec = (l, x) => (l === 'fr' ? x.toFixed(1).replace('.', ',') : x.toFixed(1));
// French: a non-breaking space before : ; ? ! and inside « », and between a number and its unit, everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (h|min|s|Mo|Mbit)(?![\wé’])/g, `$1${N}$2`).replace(/(h|min) (\d\d)(?!\d)/g, `$1${N}$2`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
// a length of time: long in the sentences, short in the drawing
export const lasts = (l, s) => { const m = Math.floor(s / 60); const q = s % 60; if (l === 'ar') return s === 0 ? 'صفر' : [m ? minAr(m) : '', q ? secAr(q) : ''].filter(Boolean).join(' و'); return `${m ? `${m} min` : ''}${m && q ? ' ' : ''}${q || !m ? `${m ? String(q).padStart(2, '0') : q} s` : ''}`; };
export const watch = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// ── 1. which versions to prepare ──────────────────────────────────────────
export const VE = ['240', '360', '480', '720', '1080']; export const VE_DEF = { 1080: true };
export const RATE = { 240: 0.4, 360: 0.8, 480: 1.6, 720: 3.2, 1080: 6.4 };
export const MINUTES = 50;
// size of one version, in megabytes: minutes × 60 seconds × rate ÷ 8 bits
export const sizeOf = (v, min = MINUTES) => Math.round((min * 60 * RATE[v]) / 8);
// twenty people: connection in Mbit/s, then lines of their screen
export const PEOPLE = [[0.3, 480], [0.5, 480], [0.6, 720], [0.9, 720], [1.0, 720], [1.2, 480], [1.5, 720], [1.8, 720], [2.0, 1080], [2.5, 720], [2.8, 480], [3.0, 1080], [3.5, 720], [4.0, 1080], [5.0, 720], [8.0, 720], [10.0, 1080], [12.0, 1080], [20.0, 1080], [40.0, 1080]];
// the player takes the smallest version that fills the screen, among those the connection carries; failing that, the largest one that passes
const pick = (L, [net, screen]) => { const ok = L.filter((v) => RATE[v] <= net); return ok.find((v) => +v >= screen) || ok[ok.length - 1]; };
export const versions = (s) => { const L = VE.filter((v) => !!s[v]); const rows = PEOPLE.map((p) => { const got = pick(L, p); if (!got) return 'stop'; const best = pick(VE, p); return +got < Math.min(+best, p[1]) ? 'less' : 'good'; }); return { on: L, rows, watch: rows.filter((r) => r !== 'stop').length, stop: rows.filter((r) => r === 'stop').length, less: rows.filter((r) => r === 'less').length, size: sum(L.map((v) => sizeOf(v))) }; };
const veSay = (l) => (s) => { const q = versions(s); const k = q.on.length; const P = PEOPLE.length; const J = q.on.join(l === 'ar' ? '، ' : ', ');
  if (l === 'fr') return k ? `${k} ${s2(l, k, 'version préparée', 'versions préparées')} sur ${VE.length} (${J} lignes). Sur ${P} personnes, ${q.watch} regardent sans arrêt, et ${q.stop} ne ${s2(l, q.stop, 'commence', 'commencent')} pas : aucune version ne passe sur ${s2(l, q.stop, 'sa', 'leur')} connexion. ${q.less === 0 ? 'Personne ne voit une image moins fine que possible.' : `${q.less} ${s2(l, q.less, 'voit', 'voient')} une image moins fine que possible.`} Taille sur le disque pour ${MINUTES} minutes : ${big(l, q.size)} Mo. ${EX.fr}` : `Aucune version préparée : il n’y a rien à envoyer. Personne ne regarde, et les ${P} personnes attendent. Taille sur le disque : 0 Mo. ${EX.fr}`;
  if (l === 'en') return k ? `${k} ${s2(l, k, 'version', 'versions')} prepared out of ${VE.length} (${J} lines). Out of ${P} people, ${q.watch} watch without stopping, and ${q.stop} ${s2(l, q.stop, 'does', 'do')} not start: no version fits their connection. ${q.less === 0 ? 'Nobody sees an image less fine than it could be.' : `${q.less} ${s2(l, q.less, 'sees', 'see')} an image less fine than it could be.`} Size on disk for ${MINUTES} minutes: ${big(l, q.size)} MB. ${EX.en}` : `No version prepared: there is nothing to send. Nobody watches, and the ${P} people wait. Size on disk: 0 MB. ${EX.en}`;
  return k ? `النسخ المحضَّرة: ${verAr(k)} من خمس (عدد الأسطر: ${J}). من بين ${P} مشاهداً، يشاهد بلا توقف: ${viewAr(q.watch)}. ولا يبدأ الفيلم عند: ${viewAr(q.stop)}، إذ لا توجد نسخة تمرّ عبر الاتصال. ومن يرى صورة أقل دقة من الممكن: ${viewAr(q.less)}. الحجم على القرص لمدة ${MINUTES} دقيقة: ${q.size} ميغابايت. ${EX.ar}` : `لا نسخة محضَّرة: لا يوجد ما يُرسل. لا أحد يشاهد، و${P} مشاهداً ينتظرون. الحجم على القرص: صفر. ${EX.ar}`; };

// ── 2. the evening of the premiere ────────────────────────────────────────
export const PR = { min: 100, max: 2000, step: 100, def: 1200 };
export const EACH = 2.5; export const NEAR = 90; export const CAP = 1000; export const FULL = CAP / EACH;
export const premiere = (n) => { const all = n * EACH; const near = Math.round((all * (100 - NEAR)) / 100); return { all, near, wait: Math.max(0, n - FULL), full: n >= FULL, times: all / CAP }; };
const prSay = (l) => (n) => { const q = premiere(n);
  if (l === 'fr') return `${big(l, n)} personnes au même moment, ${dec(l, EACH)} Mbit/s chacune : ${big(l, q.all)} Mbit/s au total. Sans points relais, tout arrive à l’origine, qui porte ${big(l, CAP)} Mbit/s, soit ${FULL} personnes : ${q.wait ? `elle est pleine, et le cercle tourne pour ${big(l, q.wait)} personnes` : q.full ? 'elle est pleine, au plus juste' : 'il lui reste de la place'}. Avec des relais qui répondent pour ${NEAR} % des morceaux, l’origine reçoit ${big(l, q.near)} Mbit/s, et tout le monde regarde, dans ce calcul. Une multiplication, pas une prévision. ${EX.fr}`;
  if (l === 'en') return `${big(l, n)} people at the same moment, ${dec(l, EACH)} Mbit/s each: ${big(l, q.all)} Mbit/s in all. Without relay points, everything reaches the origin, which carries ${big(l, CAP)} Mbit/s, that is ${FULL} people: ${q.wait ? `it is full, and the circle turns for ${big(l, q.wait)} people` : q.full ? 'it is exactly full' : 'it still has room'}. With relays that answer for ${NEAR}% of the pieces, the origin receives ${big(l, q.near)} Mbit/s, and everybody watches, in this computation. A multiplication, not a forecast. ${EX.en}`;
  return `في اللحظة نفسها: ${viewAr(n)}، ولكل منهم ${EACH} ميغابت في الثانية، والمجموع ${q.all} ميغابت في الثانية. بلا نقاط توزيع، يصل كل شيء إلى الخادم الأصلي، وهو يحمل ${CAP} ميغابت في الثانية، أي ${viewAr(FULL)}: ${q.wait ? `فهو ممتلئ، والدائرة تدور عند ${viewAr(q.wait)}` : q.full ? 'فهو ممتلئ تماماً' : 'وما زال فيه متسع'}. ومع نقاط توزيع تجيب عن ${NEAR}% من القطع، يصل إلى الخادم الأصلي ${q.near} ميغابت في الثانية، والجميع يشاهد في هذا الحساب. عملية ضرب، وليست توقعاً. ${EX.ar}`; };

// ── 3. what each work allows ──────────────────────────────────────────────
export const WO = ['maison', 'pret', 'docu', 'conf', 'match', 'serie']; export const WO_DEF = 'pret';
export const FI = ['owner', 'proof', 'land', 'dates', 'tongue', 'music', 'people', 'uses'];
// the fields already known for each work of the example: a fixed table
export const KNOWN = { maison: FI, pret: FI, docu: FI.filter((f) => f !== 'music'), conf: ['owner', 'land', 'dates', 'tongue', 'music'], match: ['dates', 'tongue', 'land'], serie: ['tongue'] };
export const droits = (k) => ({ known: KNOWN[k], miss: FI.filter((f) => !KNOWN[k].includes(f)), n: KNOWN[k].length, go: KNOWN[k].length === FI.length });
export const FIN = {
  fr: { owner: 'Propriétaire', proof: 'Preuve écrite', land: 'Pays', dates: 'Dates', tongue: 'Langues', music: 'Musique', people: 'Gens filmés', uses: 'Usages permis' },
  en: { owner: 'Owner', proof: 'Written proof', land: 'Countries', dates: 'Dates', tongue: 'Languages', music: 'Music', people: 'People filmed', uses: 'Allowed uses' },
  ar: { owner: 'صاحب الحق', proof: 'دليل مكتوب', land: 'البلدان', dates: 'التواريخ', tongue: 'اللغات', music: 'الموسيقى', people: 'من ظهر فيه', uses: 'الاستعمالات' },
};
export const WON = {
  fr: { maison: 'Film produit par la plateforme', pret: 'Film sous licence, un pays, deux ans', docu: 'Documentaire avec la musique d’un tiers', conf: 'Conférence filmée', match: 'Match filmé par un club', serie: 'Série reçue avec un simple e-mail' },
  en: { maison: 'Film produced by the platform', pret: 'Licensed film, one country, two years', docu: 'Documentary with somebody else’s music', conf: 'Filmed conference', match: 'Match filmed by a club', serie: 'Series received with only an e-mail' },
  ar: { maison: 'فيلم من إنتاج المنصة', pret: 'فيلم مرخَّص لبلد واحد وسنتين', docu: 'وثائقي بموسيقى شخص آخر', conf: 'محاضرة مصوَّرة', match: 'مباراة صوّرها نادٍ', serie: 'مسلسل وصل مع رسالة إلكترونية فقط' },
};
// what the viewer reads, what the system does the day the right ends, what to ask a specialised legal professional
export const DO = {
  fr: {
    maison: [['« Première le jeudi 14 janvier, à 21 h. »', ''], ['Aucune date de fin : une fois par an,', 'une personne relit la fiche.'], ['Les contrats de l’équipe du film', 'couvrent-ils la mise en ligne ?']],
    pret: [['« Ce film est proposé en Algérie seulement,', 'jusqu’au 28 février 2029. »'], ['Le film se retire à minuit, les copies', 'téléchargées aussi, et la fiche reste.'], ['Une personne abonnée, en voyage,', 'peut-elle regarder ce film ?']],
    docu: [['« Ce documentaire arrive.', 'L’accord pour sa musique est en cours. »'], ['La version sans cette musique', 'prend la place, si elle existe.'], ['Qui autorise l’œuvre musicale,', 'et qui autorise l’enregistrement ?']],
    conf: [['« Vidéo en relecture par la personne', 'qui parle. Retour le 3 février. »'], ['La vidéo et ses extraits se retirent,', 'le titre et la date restent.'], ['Que doit contenir l’accord écrit', 'de la personne filmée ?']],
    match: [['« Le club vérifie ce match avant de l’ouvrir.', 'Des nouvelles dimanche, à 10 h. »'], ['Le match quitte l’accueil,', 'et passe dans l’archive du club.'], ['À qui est l’image du match, et que faire', 'si des mineurs sont filmés ?']],
    serie: [['Rien : la série n’apparaît pas encore', 'au catalogue, et rien n’est promis.'], ['Sans preuve après 30 jours,', 'le dossier se ferme et le fichier s’efface.'], ['Quel document signé faut-il', 'demander à cette société ?']],
  },
  en: {
    maison: [['“First showing on Thursday 14 January,', 'at 21:00.”'], ['No end date: once a year,', 'a person reads the record again.'], ['Do the contracts of the film crew', 'cover putting it online?']],
    pret: [['“This film is offered in Algeria only,', 'until 28 February 2029.”'], ['The film is withdrawn at midnight, and so are', 'downloaded copies; the record stays.'], ['May a subscriber who is travelling', 'watch this film?']],
    docu: [['“This documentary is on its way.', 'The agreement for its music is in progress.”'], ['The version without this music', 'takes its place, if it exists.'], ['Who authorises the musical work,', 'and who authorises the recording?']],
    conf: [['“The speaker is reviewing this video.', 'Back on 3 February.”'], ['The video and its extracts are withdrawn;', 'the title and the date stay.'], ['What must the written agreement', 'of the person filmed contain?']],
    match: [['“The club is checking this match before', 'opening it. News on Sunday, at 10:00.”'], ['The match leaves the home page', 'and goes into the archive of the club.'], ['Who owns the images of the match, and what', 'if minors are filmed?']],
    serie: [['Nothing: the series is not in the catalogue yet,', 'and nothing is promised.'], ['Without proof after 30 days, the record', 'is closed and the file is erased.'], ['Which signed document must', 'this company provide?']],
  },
  ar: {
    maison: [['«العرض الأول يوم الخميس 14 جانفي،', 'على الساعة 21:00.»'], ['لا تاريخ نهاية: مرة في السنة،', 'يراجع شخص البطاقة.'], ['هل تشمل عقود فريق الفيلم', 'نشره على الإنترنت؟']],
    pret: [['«هذا الفيلم متاح في الجزائر فقط،', 'إلى غاية 28 فيفري 2029.»'], ['يُسحب الفيلم عند منتصف الليل،', 'ومعه النسخ المنزَّلة، وتبقى البطاقة.'], ['هل يحقّ لمشترك مسافر', 'أن يشاهد هذا الفيلم؟']],
    docu: [['«هذا الوثائقي قادم.', 'الموافقة على موسيقاه قيد الإنجاز.»'], ['تحلّ محلّه النسخة الخالية', 'من هذه الموسيقى، إن وُجدت.'], ['من يأذن باستعمال اللحن،', 'ومن يأذن باستعمال التسجيل؟']],
    conf: [['«المحاضِر يراجع هذا الفيديو.', 'العودة يوم 3 فيفري.»'], ['يُسحب الفيديو ومقاطعه،', 'ويبقى العنوان والتاريخ.'], ['ماذا يجب أن تتضمّن الموافقة', 'المكتوبة لمن جرى تصويره؟']],
    match: [['«النادي يراجع هذه المباراة قبل فتحها.', 'الجديد يوم الأحد، على الساعة 10:00.»'], ['تغادر المباراة الصفحة الأولى،', 'وتنتقل إلى أرشيف النادي.'], ['لمن تعود صور المباراة،', 'وما العمل إذا ظهر فيها قاصرون؟']],
    serie: [['لا شيء: المسلسل غير ظاهر بعد', 'في الفهرس، ولا وعد لأحد.'], ['بلا دليل بعد 30 يوماً،', 'يُغلق الملف ويُمحى التسجيل.'], ['ما الوثيقة الموقَّعة', 'التي نطلبها من هذه الشركة؟']],
  },
};
const HEADS = { fr: ['Ce que lit la personne, si l’œuvre n’est pas ouverte', 'Le jour où le droit finit', 'À demander à un professionnel du droit'], en: ['What the person reads, if the work is not open', 'The day the right ends', 'To ask a legal professional'], ar: ['ما يقرؤه المشاهد إذا لم يكن العمل متاحاً', 'يوم ينتهي الحق', 'سؤال لمختص في القانون'] };
const whole = (A) => A.filter(Boolean).join(' ');
const woSay = (l) => (k) => { const q = droits(k); const [a, b, c] = DO[l][k].map(whole); const [h1, h2, h3] = HEADS[l]; const F = FI.length; const M = list(l, q.miss.map((f) => FIN[l][f])); const dotted = (w) => (/[.?!؟»”]$/.test(w) ? w : `${w}.`);
  if (l === 'fr') return `${WON.fr[k]} : ${q.n} ${s2(l, q.n, 'champ connu', 'champs connus')} sur ${F}. ${q.go ? 'On publie.' : `On attend. Il manque : ${M}.`} ${h1} : ${dotted(a)} ${h2} : ${low(l, dotted(b))} ${h3} : ${low(l, dotted(c))} ${EX.fr}`;
  if (l === 'en') return `${WON.en[k]}: ${q.n} ${s2(l, q.n, 'field', 'fields')} known out of ${F}. ${q.go ? 'Publish.' : `Wait. Missing: ${M}.`} ${h1}: ${dotted(a)} ${h2}: ${low(l, dotted(b))} ${h3}: ${low(l, dotted(c))} ${EX.en}`;
  return `${WON.ar[k]}: الحقول المعروفة من ثمانية: ${fieldAr(q.n)}. ${q.go ? 'يُنشر.' : `ننتظر. الناقص: ${M}.`} ${h1}: ${dotted(a)} ${h2}: ${dotted(b)} ${h3}: ${dotted(c)} ${EX.ar}`; };

// ── 4. a catalogue runs out ───────────────────────────────────────────────
export const CA = { min: 1, max: 10, step: 1, def: 6 };
export const OPEN = 150; export const SHARE = 40; export const NEW = 5; export const YEAR = 52;
export const STOCK = (OPEN * SHARE) / 100; export const FRESH = (NEW * SHARE) / 100;
export const left = (h, w) => Math.max(0, STOCK + (FRESH - h) * w);
export const catalogue = (h) => { const never = h <= FRESH; const weeks = never ? null : Math.floor(STOCK / (h - FRESH)); return { never, weeks, seen: h * (never ? YEAR : weeks), add: Math.max(0, Math.ceil(((YEAR * h - STOCK) * 100) / (YEAR * SHARE))) }; };
const caSay = (l) => (h) => { const q = catalogue(h);
  if (l === 'fr') return `${h} ${s2(l, h, 'heure regardée', 'heures regardées')} par semaine. À l’ouverture, ${STOCK} heures du catalogue intéressent cette personne. ${q.never ? `Les ajouts suffisent : il lui reste toujours du nouveau, et elle voit ${q.seen} heures en ${YEAR} semaines.` : `Elle a tout vu après ${q.weeks} semaines, soit ${q.seen} heures.`} ${q.add ? `Pour trouver encore du nouveau après ${YEAR} semaines, il faut ajouter ${q.add} heures par semaine ; l’exemple en ajoute ${NEW}.` : `Même sans aucun ajout, elle trouve encore du nouveau après ${YEAR} semaines ; l’exemple ajoute ${NEW} heures par semaine.`} ${EX.fr}`;
  if (l === 'en') return `${h} ${s2(l, h, 'hour', 'hours')} watched per week. At opening, ${STOCK} hours of the catalogue interest this person. ${q.never ? `The additions are enough: something new is always left, and they watch ${q.seen} hours in ${YEAR} weeks.` : `They have seen everything after ${q.weeks} weeks, ${q.seen} hours in all.`} ${q.add ? `To still find something new after ${YEAR} weeks, ${q.add} hours must be added per week; the example adds ${NEW}.` : `Even with no addition, they still find something new after ${YEAR} weeks; the example adds ${NEW} hours per week.`} ${EX.en}`;
  return `المشاهدة في الأسبوع: ${hourAr(h)}. عند الافتتاح، تهمّ هذا المشترك ${STOCK} ساعة من الفهرس. ${q.never ? `الإضافات كافية: يبقى دائماً شيء جديد، ومجموع ما يشاهده خلال ${YEAR} أسبوعاً: ${hourAr(q.seen)}.` : `ينتهي الجديد بعد: ${weekAr(q.weeks)}. ومجموع ما شاهده: ${hourAr(q.seen)}.`} ${q.add ? `وليجد شيئاً جديداً بعد ${YEAR} أسبوعاً، تلزم إضافة أسبوعية قدرها: ${hourAr(q.add)}. والمثال يضيف خمس ساعات.` : `وحتى بلا أي إضافة، يجد شيئاً جديداً بعد ${YEAR} أسبوعاً. والمثال يضيف خمس ساعات في الأسبوع.`} ${EX.ar}`; };

// ── 5. what stands before the first image ─────────────────────────────────
export const ST = ['compte', 'adresse', 'formule', 'profil', 'gouts', 'notif', 'intro']; export const ST_DEF = { compte: true, adresse: true, profil: true, gouts: true, notif: true, intro: true };
export const COST = { compte: [40, 9], adresse: [35, 5], formule: [25, 3], profil: [20, 4], gouts: [45, 8], notif: [5, 1], intro: [30, 1] };
// when the work is paid, the account and the plan come before the film; the other steps can wait
export const PAID = ['compte', 'formule'];
export const etapes = (s) => { const on = ST.filter((k) => !!s[k]); return { on, sec: sum(on.map((k) => COST[k][0])), taps: sum(on.map((k) => COST[k][1])), wait: on.filter((k) => !PAID.includes(k)), stay: on.filter((k) => PAID.includes(k)) }; };
export const STN = {
  fr: { compte: 'Créer un compte', adresse: 'Confirmer une adresse', formule: 'Choisir une formule', profil: 'Créer un profil', gouts: 'Répondre sur ses goûts', notif: 'Autoriser les notifications', intro: 'Regarder une présentation' },
  en: { compte: 'Create an account', adresse: 'Confirm an address', formule: 'Choose a plan', profil: 'Create a profile', gouts: 'Answer questions on taste', notif: 'Allow notifications', intro: 'Watch a presentation film' },
  ar: { compte: 'إنشاء حساب', adresse: 'تأكيد العنوان الإلكتروني', formule: 'اختيار صيغة الاشتراك', profil: 'إنشاء ملف شخصي', gouts: 'أسئلة عن الذوق', notif: 'السماح بالإشعارات', intro: 'مشاهدة فيلم تعريفي' },
};
export const stSay = (l) => (s) => { const q = etapes(s); const k = q.on.length; const J = (L) => list(l, L.map((x) => STN[l][x]));
  if (l === 'fr') return k ? `${k} ${s2(l, k, 'étape', 'étapes')} avant la première image : ${lasts(l, q.sec)} et ${q.taps} ${s2(l, q.taps, 'appui', 'appuis')}. ${k === 1 ? 'Étape gardée' : 'Étapes gardées'} : ${J(q.on)}. ${q.wait.length ? `Peut attendre la fin du premier épisode : ${J(q.wait)}.` : 'Rien d’autre ne peut attendre.'} ${q.stay.length ? `Reste avant le film si l’œuvre est payante : ${J(q.stay)}.` : 'Rien ne concerne le paiement.'} ${EX.fr}` : `Aucune étape : le film commence tout de suite, en 0 s et 0 appui. C’est possible quand l’œuvre est ouverte à tout le monde. ${EX.fr}`;
  if (l === 'en') return k ? `${k} ${s2(l, k, 'step', 'steps')} before the first image: ${lasts(l, q.sec)} and ${q.taps} ${s2(l, q.taps, 'tap', 'taps')}. ${k === 1 ? 'Step kept' : 'Steps kept'}: ${J(q.on)}. ${q.wait.length ? `Can wait until the first episode is over: ${J(q.wait)}.` : 'Nothing else can wait.'} ${q.stay.length ? `Stays before the film if the work is paid for: ${J(q.stay)}.` : 'Nothing here concerns payment.'} ${EX.en}` : `No step: the film starts straight away, in 0 s and 0 taps. That is possible when the work is open to everybody. ${EX.en}`;
  return k ? `قبل الصورة الأولى: ${stepAr(k)}، أي ${lasts(l, q.sec)}، و${tapAr(q.taps)}. الخطوات الباقية: ${J(q.on)}. ${q.wait.length ? `يمكن أن ينتظر نهاية الحلقة الأولى: ${J(q.wait)}.` : 'ولا شيء آخر يمكنه الانتظار.'} ${q.stay.length ? `يبقى قبل الفيلم إذا كان العمل مدفوعاً: ${J(q.stay)}.` : 'ولا شيء هنا يخصّ الدفع.'} ${EX.ar}` : `لا خطوة: يبدأ الفيلم فوراً، بلا ثانية انتظار ولا نقرة. هذا ممكن حين يكون العمل مفتوحاً للجميع. ${EX.ar}`; };

// ── captions: every number comes from the functions above ─────────────────
const one = (...k) => Object.fromEntries(k.map((x) => [x, true]));
export const listVersions = (l) => [one('1080'), one('240', '1080'), one('240', '480', '1080'), one(...VE)].map((s) => { const q = versions(s); return `${q.on.join(' + ')}${l === 'fr' ? ' :' : ':'} ${q.watch} / ${q.stop} / ${q.less} / ${big(l, q.size)}`; }).join(' · ');
export const listPremiere = (l) => [200, 400, 800, 1200, 2000].map((n) => { const q = premiere(n); return `${big(l, n)}${l === 'fr' ? ' :' : ':'} ${big(l, q.all)} / ${big(l, q.near)} / ${big(l, q.wait)}`; }).join(' · ');
export const listDroits = (l) => WO.map((k) => { const q = droits(k); return `${WON[l][k]}${l === 'fr' ? ' :' : ':'} ${q.n}`; }).join(' · ');
export const listCatalogue = (l) => span(3, CA.max).map((h) => { const q = catalogue(h); return `${h}${l === 'fr' ? ' :' : ':'} ${q.weeks} / ${q.add}`; }).join(' · ');
export const listEtapes = (l) => ST.map((k) => `${STN[l][k]}${l === 'fr' ? ' :' : ':'} ${COST[k].join(' / ')}`).join(' · ');

// ── words drawn in the figures ────────────────────────────────────────────
const D = {
  fr: {
    cover: { eyebrow: 'Vidéo · Algérie · 2027', title: ['Créer une plateforme', 'de streaming'], titleSize: 76, subtitle: ['Un film ne s’envoie pas entier :', 'il se découpe, page par page.'] },
    versions: { l: 'fr', title: 'Quelles versions du film préparer ?', header: 'Un épisode de 50 minutes, vingt personnes', alt: 'Cinq versions du même film, de 240 à 1080 lignes, sont des cartes de tailles différentes. On coche celles que l’on prépare : le dessin montre qui regarde, qui attend et la place prise sur le disque.', on: 'prête', off: 'absente', people: 'Connexion en Mbit/s, puis lignes de l’écran', key: ['regarde', 'image moins fine', 'attend'], box: ['Regardent sans arrêt', 'Ne commencent pas', 'Image moins fine que possible', 'Sur le disque'], unit: 'Mo', foot: 'Débits d’exemple, pas un conseil. Exemple construit.' },
    premiere: { l: 'fr', title: 'Le soir de la première', header: 'Une petite carte = 100 Mbit/s demandés', alt: 'Un curseur change le nombre de personnes au même moment. Sans points relais, les cartes débordent de l’origine ; avec eux, une petite partie seulement lui arrive.', unit: ['personnes', 'au même moment'], no: 'Sans points relais, à l’origine', yes: 'Avec points relais, à l’origine', cap: 'Le cadre : 1 000 Mbit/s, ce que l’origine porte', ok: 'il reste de la place', just: 'pleine, au plus juste', full: 'pleine', box: ['Au total', 'Arrive à l’origine avec relais', 'Le cercle tourne sans relais'], foot: 'Une multiplication, pas une prévision. Exemple construit.' },
    droits: { l: 'fr', title: 'Ce que chaque œuvre permet', header: 'Une fiche de huit champs, avant de publier', alt: 'Une fiche de huit champs pour six œuvres. Une carte dessinée est un champ connu, une carte vide est un champ qui manque. On publie quand les huit sont connus.', yes: 'connu', no: 'manque', known: 'Champs connus sur 8', verdict: 'Décision', go: 'On publie', stop: 'On attend', heads: HEADS.fr, foot: 'Aucune règle de droit ici. Exemple construit.' },
    catalogue: { l: 'fr', title: 'Un catalogue s’épuise', header: '60 heures qui plaisent, 2 de plus par semaine', alt: 'Un curseur change les heures regardées par semaine. Une pile de pages par semaine montre ce qui reste à voir, jusqu’à 52 semaines.', unit: (h) => (h < 2 ? ['heure regardée', 'par semaine'] : ['heures regardées', 'par semaine']), chart: 'Heures encore à voir, semaine après semaine', box: ['Semaines avant la fin', 'Heures vues', 'À ajouter par semaine'], never: 'jamais', h: 'h', foot: 'Catalogue, goûts et ajouts fixes. Exemple construit.' },
    etapes: { l: 'fr', title: 'Avant la première image', header: 'Sept pages possibles entre l’ouverture et le film', alt: 'Sept étapes peuvent se placer entre l’ouverture de l’application et la première image. Chacune coûte des secondes et des appuis. On en retire, et le film se rapproche.', open: 'Ouverture', film: 'Film', s: 's', taps: (n) => (n < 2 ? 'appui' : 'appuis'), wait: 'peut attendre', stay: 'si payant', off: 'retirée', box: ['Temps (min:s)', 'Appuis', 'Peuvent attendre'], foot: 'Secondes et appuis d’exemple. Exemple construit.' },
  },
  en: {
    cover: { eyebrow: 'Video · Algeria · 2027', title: ['Create a', 'streaming platform'], titleSize: 78, subtitle: ['A film is not sent whole:', 'it is cut, page by page.'] },
    versions: { l: 'en', title: 'Which versions of the film to prepare?', header: 'A 50-minute episode, twenty people', alt: 'Five versions of the same film, from 240 to 1080 lines, are cards of different sizes. Tick the ones to prepare: the drawing shows who watches, who waits and the space taken on the disk.', on: 'ready', off: 'missing', people: 'Connection in Mbit/s, then lines of the screen', key: ['watches', 'less fine image', 'waits'], box: ['Watch without stopping', 'Do not start', 'Image less fine than possible', 'On the disk'], unit: 'MB', foot: 'Example rates, not a recommendation. Constructed example.' },
    premiere: { l: 'en', title: 'The evening of the premiere', header: 'One small card = 100 Mbit/s requested', alt: 'A slider changes the number of people at the same moment. Without relay points, the cards overflow the origin; with them, only a small part reaches it.', unit: ['people', 'at the same moment'], no: 'Without relay points, at the origin', yes: 'With relay points, at the origin', cap: 'The frame: 1,000 Mbit/s, what the origin carries', ok: 'there is room left', just: 'exactly full', full: 'full', box: ['In all', 'Reaches the origin with relays', 'The circle turns without relays'], foot: 'A multiplication, not a forecast. Constructed example.' },
    droits: { l: 'en', title: 'What each work allows', header: 'A record of eight fields, before publishing', alt: 'A record of eight fields for six works. A drawn card is a known field, an empty card is a missing one. The work is published when all eight are known.', yes: 'known', no: 'missing', known: 'Fields known out of 8', verdict: 'Decision', go: 'Publish', stop: 'Wait', heads: HEADS.en, foot: 'No legal rule here. Constructed example.' },
    catalogue: { l: 'en', title: 'A catalogue runs out', header: '60 hours they like, 2 more every week', alt: 'A slider changes the hours watched per week. One pile of pages per week shows what is left to watch, up to 52 weeks.', unit: (h) => (h === 1 ? ['hour watched', 'per week'] : ['hours watched', 'per week']), chart: 'Hours still to watch, week after week', box: ['Weeks before the end', 'Hours watched', 'To add per week'], never: 'never', h: 'h', foot: 'Catalogue, tastes and additions fixed. Constructed example.' },
    etapes: { l: 'en', title: 'Before the first image', header: 'Seven possible pages between opening and film', alt: 'Seven steps can stand between the opening of the application and the first image. Each costs seconds and taps. Remove some, and the film comes closer.', open: 'Opening', film: 'Film', s: 's', taps: (n) => (n === 1 ? 'tap' : 'taps'), wait: 'can wait', stay: 'if paid', off: 'removed', box: ['Time (min:s)', 'Taps', 'Can wait'], foot: 'Example seconds and taps. Constructed example.' },
  },
  ar: {
    cover: { eyebrow: 'الفيديو · الجزائر · 2027', title: ['إنشاء منصة بث', 'في الجزائر'], titleSize: 92, subtitle: ['الفيلم لا يُرسل كاملاً:', 'بل يُقطَّع، صفحة بعد صفحة.'] },
    versions: { l: 'ar', title: 'أي نسخ من الفيلم نحضّر؟', header: 'حلقة من 50 دقيقة، وعشرون مشاهداً', alt: 'خمس نسخ من الفيلم نفسه، من 240 إلى 1080 سطراً، مرسومة بطاقات مختلفة الحجم. نؤشّر على ما نحضّره منها، فيُظهر الرسم من يشاهد ومن ينتظر والحجم على القرص.', on: 'جاهزة', off: 'غائبة', people: 'الاتصال بالميغابت في الثانية، ثم أسطر الشاشة', key: ['يشاهد', 'صورة أقل دقة', 'ينتظر'], box: ['يشاهدون بلا توقف', 'لا يبدأ الفيلم عندهم', 'صورة أقل دقة من الممكن', 'على القرص بالميغابايت'], unit: '', foot: 'أرقام للمثال وليست نصيحة. مثال مركّب.' },
    premiere: { l: 'ar', title: 'مساء العرض الأول', header: 'كل بطاقة صغيرة = 100 ميغابت في الثانية', alt: 'مؤشر يغيّر عدد المشاهدين في اللحظة نفسها. بلا نقاط توزيع، تفيض البطاقات عن الخادم الأصلي؛ ومعها، لا يصل إليه إلا جزء صغير.', unit: ['مشاهد', 'في اللحظة نفسها'], no: 'بلا نقاط توزيع، عند الخادم الأصلي', yes: 'مع نقاط توزيع، عند الخادم الأصلي', cap: 'الإطار: ما يحمله الخادم الأصلي، 1000 ميغابت في الثانية', ok: 'ما زال فيه متسع', just: 'ممتلئ تماماً', full: 'ممتلئ', box: ['المجموع', 'يصل إلى الأصل مع التوزيع', 'ينتظرون بلا نقاط توزيع'], foot: 'عملية ضرب وليست توقعاً. مثال مركّب.' },
    droits: { l: 'ar', title: 'ما يسمح به كل عمل', header: 'بطاقة من ثمانية حقول قبل النشر', alt: 'بطاقة من ثمانية حقول لستة أعمال. البطاقة المرسومة حقل معروف، والبطاقة الفارغة حقل ناقص. يُنشر العمل حين تُعرف الحقول الثمانية.', yes: 'معروف', no: 'ناقص', known: 'الحقول المعروفة من ثمانية', verdict: 'القرار', go: 'يُنشر', stop: 'ننتظر', heads: HEADS.ar, foot: 'لا قاعدة قانونية هنا. مثال مركّب.' },
    catalogue: { l: 'ar', title: 'الفهرس ينفد', header: '60 ساعة تعجب المشترك، وساعتان جديدتان كل أسبوع', alt: 'مؤشر يغيّر عدد ساعات المشاهدة في الأسبوع. كومة صفحات لكل أسبوع تُظهر ما بقي للمشاهدة، إلى غاية 52 أسبوعاً.', unit: (h) => [h === 1 ? 'ساعة مشاهدة' : h === 2 ? 'ساعتا مشاهدة' : 'ساعات مشاهدة', 'في الأسبوع'], chart: 'الساعات الباقية للمشاهدة، أسبوعاً بعد أسبوع', box: ['الأسابيع قبل النفاد', 'ساعات المشاهدة', 'ساعات تُضاف كل أسبوع'], never: 'لا ينفد', h: '', foot: 'الفهرس والذوق والإضافات ثابتة. مثال مركّب.' },
    etapes: { l: 'ar', title: 'قبل الصورة الأولى', header: 'سبع صفحات ممكنة بين الفتح والفيلم', alt: 'سبع خطوات يمكن أن تقف بين فتح التطبيق والصورة الأولى. لكل منها ثوانٍ ونقرات. كلما حذفنا خطوة، اقترب الفيلم.', open: 'الفتح', film: 'الفيلم', s: 'ث', taps: (n) => (n >= 3 && n <= 10 ? 'نقرات' : 'نقرة'), wait: 'يمكنها الانتظار', stay: 'إذا كان مدفوعاً', off: 'محذوفة', box: ['الوقت (د:ث)', 'النقرات', 'يمكنها الانتظار'], foot: 'ثوانٍ ونقرات للمثال. مثال مركّب.' },
  },
};
export const DRAWN = { ...D, fr: typo(D.fr) };

const C = {
  fr: {
    versions: { label: 'Versions préparées', options: Object.fromEntries(VE.map((v) => [v, `${v} lignes`])), say: veSay('fr') },
    premiere: { label: 'Personnes au même moment', format: (v) => big('fr', v), say: prSay('fr') },
    droits: { label: 'L’œuvre', options: WON.fr, say: woSay('fr') },
    catalogue: { label: 'Heures par semaine', format: (v) => String(v), say: caSay('fr') },
    etapes: { label: 'Avant le film', options: STN.fr, say: stSay('fr') },
  },
  en: {
    versions: { label: 'Versions prepared', options: Object.fromEntries(VE.map((v) => [v, `${v} lines`])), say: veSay('en') },
    premiere: { label: 'People at the same moment', format: (v) => big('en', v), say: prSay('en') },
    droits: { label: 'The work', options: WON.en, say: woSay('en') },
    catalogue: { label: 'Hours per week', format: (v) => String(v), say: caSay('en') },
    etapes: { label: 'Before the film', options: STN.en, say: stSay('en') },
  },
  ar: {
    versions: { label: 'النسخ المحضَّرة', options: Object.fromEntries(VE.map((v) => [v, `${v} سطراً`])), say: veSay('ar') },
    premiere: { label: 'المشاهدون في اللحظة نفسها', format: (v) => String(v), say: prSay('ar') },
    droits: { label: 'العمل', options: WON.ar, say: woSay('ar') },
    catalogue: { label: 'الساعات في الأسبوع', format: (v) => String(v), say: caSay('ar') },
    etapes: { label: 'قبل الفيلم', options: STN.ar, say: stSay('ar') },
  },
};
export const CONTROLS = { ...C, fr: typo(C.fr) };
