// Data, arithmetic and words of the figures of trois-marches.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The shop, its online store, the twenty-four visitors, the product screen, the order screen, the thirty
// obstacles and every count are constructed examples: nothing here is a measure, and no share is the measure of a tool. One exception:
// the contrast ratios are real, calculated with the WCAG formula from the colours that are drawn, and rounded down.
// The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// Arabic: small counts in words, then the right form of the noun
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, sg, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const visAr = (n) => cnt(n, 'لا أحد', 'زائر واحد', 'زائران', 'زوار', 'زائراً', 'زائر', arM);
const visAccAr = (n) => (n === 1 ? 'زائراً واحداً' : n === 2 ? 'زائرين' : visAr(n));
const marAr = (n) => cnt(n, 'لا درجة', 'درجة واحدة', 'درجتان', 'درجات', 'درجة', 'درجة', arF);
export const obsAr = (n) => cnt(n, 'لا عائق', 'عائق واحد', 'عائقان', 'عوائق', 'عائقاً', 'عائق', arM);
const obsAccAr = (n) => (n === 1 ? 'عائقاً واحداً' : n === 2 ? 'عائقين' : obsAr(n));
const essAr = (n) => cnt(n, 'لا اختبار', 'اختبار واحد', 'اختباران', 'اختبارات', 'اختباراً', 'اختبار', arM);
const eleAr = (n) => cnt(n, 'لا شيء', 'عنصر واحد', 'عنصران', 'عناصر', 'عنصراً', 'عنصر', arM);
const gesAr = (n) => cnt(n, 'لا حركة', 'حركة واحدة', 'حركتان', 'حركات', 'حركة', 'حركة', arF);
const ligAr = (n) => cnt(n, 'لا سطر', 'سطر واحد', 'سطران', 'أسطر', 'سطراً', 'سطر', arM);
const motAr = (n) => cnt(n, 'لا كلمة', 'كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة', 'كلمة', arF);
const low = (l, w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1));
const list = (l, L) => L.map((w) => low(l, w)).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
const sum = (L, f) => L.reduce((a, b) => a + f(b), 0);
// the step or the test that would add the most, among those not ticked
const bestOf = (L, s, count) => { const now = count(s); const miss = L.filter((k) => !s[k]).map((k) => ({ k, gain: count({ ...s, [k]: true }) - now })); const top = Math.max(0, ...miss.map((m) => m.gain)); const best = miss.filter((m) => m.gain === top && top > 0); return { best: best.length ? best[0].k : null, tie: best.length > 1, gain: top }; };

// ── 1. six steps, twenty-four visitors ────────────────────────────────────
// a visitor finishes the order when every step that stops them has been removed; "X" is stopped by something that is not a step
export const MA = ['pale', 'grand', 'noms', 'souris', 'couleur', 'erreurs']; export const MA_DEF = { pale: true };
const MK = { P: 'pale', G: 'grand', N: 'noms', S: 'souris', C: 'couleur', E: 'erreurs' };
export const GROUPES = [['lecteur', 'NS NSE N'], ['malvu', 'G G PG PG'], ['soleil', 'P P PC'], ['main', 'S SE'], ['clavier', 'S S'], ['rouge', 'C CE'], ['lent', 'E PE'], ['rien', '- - - -'], ['autre', 'X X']].map(([k, L]) => ({ k, V: L.split(' ').map((w) => ({ autre: w === 'X', need: w === '-' || w === 'X' ? [] : w.split('').map((c) => MK[c]) })) }));
export const VISITEURS = GROUPES.flatMap((g) => g.V); export const AUTRES = VISITEURS.filter((v) => v.autre).length;
const passe = (v, z) => !v.autre && v.need.every((k) => z[k]);
export const marches = (s) => { const n = (z) => VISITEURS.filter((v) => passe(v, z)).length; const ok = n(s); return { on: MA.filter((k) => !!s[k]), ok, stop: VISITEURS.length - ok, groupes: GROUPES.map((g) => ({ k: g.k, n: g.V.length, ok: g.V.filter((v) => passe(v, s)).length })), ...bestOf(MA, s, n) }; };
export const MN = {
  fr: { pale: 'Le texte pâle', grand: 'Le texte qui ne s’agrandit pas', noms: 'Les boutons sans nom', souris: 'La souris obligatoire', couleur: 'L’information donnée par la couleur seule', erreurs: 'Les erreurs qui n’expliquent rien' },
  en: { pale: 'Pale text', grand: 'Text that does not enlarge', noms: 'Buttons without a name', souris: 'Actions that need a mouse', couleur: 'Meaning given by colour alone', erreurs: 'Errors that explain nothing' },
  ar: { pale: 'النص الباهت', grand: 'النص الذي لا يكبر', noms: 'الأزرار بلا اسم', souris: 'ما لا يعمل إلا بالفأرة', couleur: 'المعلومة باللون وحده', erreurs: 'الأخطاء بلا شرح' },
};
// the same steps, short enough for a printed card
export const MS = {
  fr: { pale: 'Texte pâle', grand: 'Texte qui reste petit', noms: 'Boutons sans nom', souris: 'Souris obligatoire', couleur: 'Couleur seule', erreurs: 'Erreurs sans mots' },
  en: { pale: 'Pale text', grand: 'Text that stays small', noms: 'Buttons with no name', souris: 'Mouse required', couleur: 'Colour alone', erreurs: 'Errors with no words' },
  ar: { pale: 'النص الباهت', grand: 'نص لا يكبر', noms: 'أزرار بلا اسم', souris: 'الفأرة إلزامية', couleur: 'اللون وحده', erreurs: 'أخطاء بلا شرح' },
};
const maSay = (l) => (s) => { const q = marches(s); const k = q.on.length; const T = MA.length; const J = list(l, q.on.map((x) => MN[l][x])); const M = q.best && low(l, MN[l][q.best]); const V = VISITEURS.length;
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'marche enlevée', 'marches enlevées')} sur ${T} : ${J}.` : 'Aucune marche enlevée.'} Sur ${V} visiteurs, finissent la commande sans aide : ${q.ok} ; s’arrêtent : ${q.stop}, ${q.stop === AUTRES ? 'pour une raison qui n’est pas une marche' : `dont ${AUTRES} pour une raison qui n’est pas une marche`} (plus de crédit, produit manquant). ${M ? `${q.tie ? 'Parmi les marches qui, enlevées seules maintenant, en laisseraient passer le plus' : 'La marche qui, enlevée seule maintenant, en laisserait passer le plus'} : ${M} (${q.gain} de plus).` : 'L’accessibilité ne résout pas tout.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'step', 'steps')} removed out of ${T}: ${J}.` : 'No step removed.'} Out of ${V} visitors, finish the order without help: ${q.ok}; stop: ${q.stop}, ${q.stop === AUTRES ? 'for a reason that is not a step' : `including ${AUTRES} for a reason that is not a step`} (no phone credit left, product missing). ${M ? `${q.tie ? 'Among the steps that, removed on their own now, would let the most people through' : 'The step that, removed on its own now, would let the most people through'}: ${M} (${q.gain} more).` : 'Accessibility does not solve everything.'} ${EX.en}`;
  return `${k ? `${k === T ? 'أُزيلت الدرجات الست كلها' : k === 2 ? 'أُزيلت درجتان من أصل ست' : `أُزيلت ${marAr(k)} من أصل ست`}: ${J}.` : 'لم تُزَل أي درجة.'} من بين ${V} زائراً، من يُتمّون الطلب دون مساعدة: ${visAr(q.ok)}؛ ومن يتوقفون: ${visAr(q.stop)}، ${q.stop === AUTRES ? 'لسبب ليس درجة' : 'منهم اثنان لسبب ليس درجة'} (نفاد الرصيد، منتج غير متوفر). ${M ? `${q.tie ? 'من الدرجات التي لو أُزيلت وحدها الآن لمرّ أكبر عدد من الزوار' : 'الدرجة التي لو أُزيلت وحدها الآن لمرّ أكبر عدد من الزوار'}: ${M} (تضيف ${visAccAr(q.gain)}).` : 'سهولة الوصول لا تحل كل شيء.'} ${EX.ar}`; };

// ── 2. five signs, real contrast ratios ───────────────────────────────────
// relative luminance and contrast ratio, as defined in WCAG 2.2; the result is cut to one decimal, never rounded up
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const luminance = (h) => { const [r, g, b] = rgb(h).map((v) => lin(v / 255)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const rapport = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
export const bas1 = (n) => Math.floor(n * 10 + 1e-9) / 10;
export const CO = ['pale', 'orange', 'moyen', 'vert', 'bleu']; export const CO_DEF = 'moyen';
export const PAIRE = { pale: ['#B4B4B4', '#FFFFFF'], orange: ['#D9661F', '#FFFFFF'], moyen: ['#777777', '#FFFFFF'], vert: ['#FFFFFF', '#1F6B45'], bleu: ['#1D3F8F', '#FFFFFF'] };
export const MARQUE = { avant: ['#D9661F', '#FFFFFF'], apres: ['#A84A10', '#FFFFFF'] };
export const contraste = (k) => { const v = rapport(...PAIRE[k]); return { k, exact: v, ratio: bas1(v), courant: v >= 4.5, grand: v >= 3 }; };
export const dec = (l, n) => (l === 'fr' ? n.toFixed(1).replace('.', ',') : n.toFixed(1));
export const CN = {
  fr: { pale: 'Gris pâle sur blanc', orange: 'Orange sur blanc', moyen: 'Gris moyen sur blanc', vert: 'Blanc sur vert foncé', bleu: 'Bleu foncé sur blanc' },
  en: { pale: 'Pale grey on white', orange: 'Orange on white', moyen: 'Mid grey on white', vert: 'White on dark green', bleu: 'Dark blue on white' },
  ar: { pale: 'رمادي باهت على أبيض', orange: 'برتقالي على أبيض', moyen: 'رمادي متوسط على أبيض', vert: 'أبيض على أخضر داكن', bleu: 'أزرق داكن على أبيض' },
};
const CX = {
  fr: { pale: 'Même un grand titre reste sous le seuil.', orange: 'La couleur est vive, et elle ne suffit que pour un grand titre.', moyen: 'Un œil reposé le lit sans y penser, et il passe juste sous le seuil.', vert: 'Le texte clair sur fond foncé convient aussi.', bleu: 'La marge est large : elle aide quand l’écran est au soleil.' },
  en: { pale: 'Even a large heading stays below the threshold.', orange: 'The colour is bright, and it is enough only for a large heading.', moyen: 'A rested eye reads it without a thought, and it falls just below the threshold.', vert: 'Light text on a dark background works too.', bleu: 'The margin is wide: it helps when the screen is in the sun.' },
  ar: { pale: 'حتى العنوان الكبير يبقى تحت الحد.', orange: 'اللون زاهٍ، ولا يكفي إلا للعنوان الكبير.', moyen: 'تقرؤه العين المرتاحة بلا تفكير، ومع ذلك يبقى تحت الحد بقليل.', vert: 'النص الفاتح على خلفية داكنة مناسب أيضاً.', bleu: 'الهامش واسع، وهذا يساعد حين تكون الشاشة تحت الشمس.' },
};
const coSay = (l) => (k) => { const q = contraste(k); const r = `${dec(l, q.ratio)}:1`; const a = dec(l, 4.5);
  if (l === 'fr') return `${CN.fr[k]}. Rapport de contraste : ${r}. Texte courant, seuil ${a}:1 : ${q.courant ? 'atteint' : 'pas atteint'}. Grand texte, seuil 3:1 : ${q.grand ? 'atteint' : 'pas atteint'}. ${CX.fr[k]} Valeur réelle, calculée avec la formule des WCAG et coupée à une décimale.`;
  if (l === 'en') return `${CN.en[k]}. Contrast ratio: ${r}. Normal text, threshold ${a}:1: ${q.courant ? 'reached' : 'not reached'}. Large text, threshold 3:1: ${q.grand ? 'reached' : 'not reached'}. ${CX.en[k]} A real value, calculated with the WCAG formula and cut to one decimal.`;
  return `${CN.ar[k]}. نسبة التباين: ${r}. النص العادي، والحد ${a}:1: ${q.courant ? 'بلغه' : 'لم يبلغه'}. النص الكبير، والحد 3:1: ${q.grand ? 'بلغه' : 'لم يبلغه'}. ${CX.ar[k]} قيمة حقيقية محسوبة بمعادلة WCAG ومقطوعة عند رقم عشري واحد.`; };

// ── 3. one product screen, four ways to name what is on it ────────────────
// ten things on the screen, always the same ones, in the same order; b a button, i an image, t a text
export const EC = ['b', 'i', 't', 'i', 'b', 't', 'b', 'i', 'b', 'b']; export const NO = ['sans', 'machine', 'memes', 'propres']; export const NO_DEF = 'sans';
// + says something useful · - says nothing useful · . is skipped, because it is only a decoration
const UT = { sans: '--+--+----', machine: '--+--+----', memes: '-+++-+----', propres: '+++++++.++' };
export const voix = (k) => { const rows = UT[k].split(''); const lus = rows.filter((r) => r !== '.').length; const vides = rows.filter((r) => r === '-').length; const last = EC.length - 1;
  // one swipe to go from one item to the next, and two more gestures to open then close each button that does not say what it does
  const flou = rows.filter((r, i) => i < last && EC[i] === 'b' && r === '-').length; const gestes = rows.slice(1).filter((r) => r !== '.').length + 2 * flou;
  return { k, rows, lus, vides, prix: rows[3] === '+', seul: rows[last] === '+' && rows[3] === '+', gestes }; };
export const VN = {
  fr: { sans: 'Sans nom', machine: 'Noms laissés par la machine', memes: 'Le même nom partout', propres: 'Des noms choisis' },
  en: { sans: 'No names', machine: 'Names left by the machine', memes: 'The same name everywhere', propres: 'Chosen names' },
  ar: { sans: 'بلا أسماء', machine: 'أسماء تركتها الآلة', memes: 'الاسم نفسه في كل مكان', propres: 'أسماء مختارة' },
};
export const DIT = {
  fr: { sans: ['bouton', 'image', 'Théière bleue', 'image', 'bouton', 'Quantité : 1', 'bouton', 'image', 'bouton', 'bouton'], machine: ['btn_back, bouton', 'IMG_2041, image', 'Théière bleue', 'promo_v3, image', 'button4, bouton', 'Quantité : 1', 'button5, bouton', 'ligne_07, image', 'ic_fav, bouton', 'button9, bouton'], memes: ['En savoir plus, bouton', 'Théière bleue, image', 'Théière bleue', 'Prix : 300, image', 'En savoir plus, bouton', 'Quantité : 1', 'En savoir plus, bouton', 'Décoration, image', 'En savoir plus, bouton', 'En savoir plus, bouton'], propres: ['Retour, bouton', 'Théière à anse de bois, image', 'Théière bleue', 'Prix : 300', 'Enlever une théière, bouton', 'Quantité : 1', 'Ajouter une théière, bouton', '(silence : décoration)', 'Garder pour plus tard, bouton', 'Commander, bouton'] },
  en: { sans: ['button', 'image', 'Blue teapot', 'image', 'button', 'Quantity: 1', 'button', 'image', 'button', 'button'], machine: ['btn_back, button', 'IMG_2041, image', 'Blue teapot', 'promo_v3, image', 'button4, button', 'Quantity: 1', 'button5, button', 'line_07, image', 'ic_fav, button', 'button9, button'], memes: ['Learn more, button', 'Blue teapot, image', 'Blue teapot', 'Price: 300, image', 'Learn more, button', 'Quantity: 1', 'Learn more, button', 'Decoration, image', 'Learn more, button', 'Learn more, button'], propres: ['Back, button', 'Teapot, wooden handle, image', 'Blue teapot', 'Price: 300', 'Remove one teapot, button', 'Quantity: 1', 'Add one teapot, button', '(silence: decoration)', 'Save for later, button', 'Place order, button'] },
  ar: { sans: ['زر', 'صورة', 'إبريق شاي أزرق', 'صورة', 'زر', 'الكمية: 1', 'زر', 'صورة', 'زر', 'زر'], machine: ['زر btn_back', 'صورة IMG_2041', 'إبريق شاي أزرق', 'صورة promo_v3', 'زر button4', 'الكمية: 1', 'زر button5', 'صورة line_07', 'زر ic_fav', 'زر button9'], memes: ['معرفة المزيد، زر', 'إبريق شاي أزرق، صورة', 'إبريق شاي أزرق', 'السعر: 300، صورة', 'معرفة المزيد، زر', 'الكمية: 1', 'معرفة المزيد، زر', 'زخرفة، صورة', 'معرفة المزيد، زر', 'معرفة المزيد، زر'], propres: ['رجوع، زر', 'إبريق بمقبض خشبي، صورة', 'إبريق شاي أزرق', 'السعر: 300', 'إنقاص إبريق، زر', 'الكمية: 1', 'إضافة إبريق، زر', '(صمت: زخرفة)', 'الحفظ لوقت لاحق، زر', 'تأكيد الطلب، زر'] },
};
const VX = {
  fr: { sans: 'La voix dit « bouton » cinq fois, et rien d’autre à leur sujet.', machine: 'Un nom existe, mais il n’a de sens que pour la machine.', memes: 'Le prix est enfin dit, et les cinq boutons sont impossibles à distinguer.', propres: 'Chaque bouton dit ce qu’il fait, et la décoration se tait.' },
  en: { sans: 'The voice says “button” five times, and nothing else about them.', machine: 'A name exists, but it makes sense only to the machine.', memes: 'The price is spoken at last, and the five buttons cannot be told apart.', propres: 'Each button says what it does, and the decoration stays silent.' },
  ar: { sans: 'يقول الصوت «زر» خمس مرات، ولا شيء غير ذلك عن الأزرار.', machine: 'يوجد اسم، لكن لا معنى له إلا عند الآلة.', memes: 'صار السعر مسموعاً، ولا يمكن التمييز بين الأزرار الخمسة.', propres: 'كل زر يقول ما يفعله، والزخرفة تبقى صامتة.' },
};
const voSay = (l) => (k) => { const q = voix(k); const Y = { fr: ['oui', 'non'], en: ['yes', 'no'], ar: ['نعم', 'لا'] }[l]; const y = (b) => (b ? Y[0] : Y[1]);
  if (l === 'fr') return `${VN.fr[k]}. Éléments entendus : ${q.lus} ; ne disent rien d’utile : ${q.vides}. Prix entendu : ${y(q.prix)}. Commande possible sans aide : ${y(q.seul)}. Gestes pour atteindre « Commander » : ${q.gestes}. ${VX.fr[k]} Exemple construit et simplifié : les mots exacts dépendent du lecteur d’écran et de la langue.`;
  if (l === 'en') return `${VN.en[k]}. Items heard: ${q.lus}; say nothing useful: ${q.vides}. Price heard: ${y(q.prix)}. Order possible without help: ${y(q.seul)}. Gestures to reach “Place order”: ${q.gestes}. ${VX.en[k]} Constructed and simplified example: the exact words depend on the screen reader and the language.`;
  return `${VN.ar[k]}. ما يُسمَع: ${eleAr(q.lus)}؛ وما لا يقول شيئاً مفيداً: ${eleAr(q.vides)}. هل يُسمَع السعر: ${y(q.prix)}. هل يمكن الطلب دون مساعدة: ${y(q.seul)}. للوصول إلى «تأكيد الطلب»: ${gesAr(q.gestes)}. ${VX.ar[k]} مثال مركّب ومبسّط: الكلمات الدقيقة تتغيّر بحسب قارئ الشاشة واللغة.`; };

// ── 4. one order screen, from 100 % to 200 % ──────────────────────────────
// one layout for the three languages: each word has a slot, counted in characters, wide enough for the longest of the three words
export const TX = { min: 100, max: 200, step: 10, def: 130 };
export const PAGE = { base: 33, larg: 468, char: 0.53, haut: 44, marge: 34, entre: 22, bouton: 26, ecran: 540 };
export const BLOCS = [[6, 9], [7, 7, 4, 5], [3, 4, 7, 6], [8, 9, 7, 6, 8], [8, 3]];
export const MOTS = {
  fr: ['Votre commande', 'Théière bleue, une pièce', '12, rue du Port', 'Vérifiez l’adresse avant de valider.', 'Total : 300'],
  en: ['Your selection', 'Blue teapot, one piece', '12 Old Port Street', 'Check this address before paying.', 'Total: 300'],
  ar: ['تفاصيل طلبك', 'إبريق أزرق، قطعة واحدة', '12 شارع الميناء القديم', 'راجع هذا العنوان قبل التأكيد.', 'المجموع: 300'],
};
export const wordsOf = (l, i) => { const w = MOTS[l][i].split(' '); return w.length > BLOCS[i].length ? [`${w[0]} ${w[1]}`, ...w.slice(2)] : w; };
// words wrapped in a line of "cap" characters: lists of word numbers
const wrap = (slots, cap) => { const L = [[]]; let x = 0; slots.forEach((w, i) => { const cur = L[L.length - 1]; const n = cur.length ? x + 1 + w : w; if (cur.length && n > cap) { L.push([i]); x = w; } else { cur.push(i); x = n; } }); return L; };
export const texte = (p) => { const z = p / 100; const cap = (pc) => PAGE.larg / (PAGE.base * PAGE.char * (pc / 100)); const lh = PAGE.haut * z; const fixe = BLOCS.map((b) => wrap(b, cap(100))); const souple = BLOCS.map((b) => wrap(b, cap(p)));
  // the fixed version keeps the lines it had at 100 %: a word that passes the edge is cut
  const garde = fixe.map((L, i) => L.map((row) => { let x = 0; return row.filter((w, j) => { x += BLOCS[i][w] + (j ? 1 : 0); return x <= cap(p); }); }));
  const all = sum(BLOCS, (b) => b.length); const coupes = all - sum(garde, (L) => sum(L, (r) => r.length)); const lignes = sum(souple, (L) => L.length); const n0 = sum(fixe, (L) => L.length);
  const pile = (n) => PAGE.marge + n * lh + BLOCS.length * PAGE.entre; const top = pile(n0); const hb = lh + PAGE.bouton;
  const etat = top + hb <= PAGE.ecran ? 'entier' : top < PAGE.ecran ? 'partie' : 'cache'; const page = pile(lignes) + hb + PAGE.marge;
  return { p, z, lh, fixe, souple, garde, coupes, lignes, top, hb, etat, page, ecrans: Math.round((page / PAGE.ecran) * 10) / 10 }; };
export const EN4 = { fr: { entier: 'visible en entier', partie: 'visible en partie', cache: 'sous le bord de l’écran' }, en: { entier: 'fully visible', partie: 'partly visible', cache: 'below the edge of the screen' }, ar: { entier: 'ظاهر كاملاً', partie: 'ظاهر جزئياً', cache: 'تحت حافة الشاشة' } };
const txSay = (l) => (p) => { const q = texte(p); const h = dec(l, q.ecrans);
  if (l === 'fr') return `Texte à ${p} %. Écran figé : mots coupés, ${q.coupes} ; bouton « Commander » ${EN4.fr[q.etat]}. Écran souple : ${q.lignes} lignes, aucun mot coupé, bouton toujours atteignable, une page haute de ${h} ${s2(l, q.ecrans, 'écran', 'écrans')}. ${EX.fr}`;
  if (l === 'en') return `Text at ${p}%. Fixed screen: words cut, ${q.coupes}; “Place order” button ${EN4.en[q.etat]}. Flexible screen: ${q.lignes} lines, no word cut, button always within reach, a page ${h} ${s2(l, q.ecrans, 'screen', 'screens')} high. ${EX.en}`;
  return `النص بحجم ${p}%. الشاشة الجامدة: الكلمات المقطوعة، ${motAr(q.coupes)}؛ وزر «تأكيد الطلب» ${EN4.ar[q.etat]}. الشاشة المرنة: ${ligAr(q.lignes)}، ولا كلمة مقطوعة، والزر في المتناول دائماً، وارتفاع الصفحة ${h} من ارتفاع الشاشة. ${EX.ar}`; };

// ── 5. six tests, thirty obstacles ────────────────────────────────────────
// each obstacle is found by one to three tests; "-" is found by none of them
export const ES = ['outil', 'clavier', 'lecteur', 'grand', 'soleil', 'personne']; export const ES_DEF = { outil: true };
const EK = { A: 'outil', K: 'clavier', L: 'lecteur', T: 'grand', S: 'soleil', P: 'personne' };
export const OBST = 'AS AL ALP AL A L L L K K KL KL K T T T T AS S S LP LP P P P LP LP P - -'.split(' ').map((w, i) => ({ id: i + 1, by: w === '-' ? [] : w.split('').map((c) => EK[c]) }));
export const JAMAIS = OBST.filter((o) => !o.by.length).length;
export const essais = (s) => { const vu = (z) => OBST.map((o) => o.by.some((k) => z[k])); const n = (z) => vu(z).filter(Boolean).length; const ok = n(s); return { on: ES.filter((k) => !!s[k]), rows: vu(s), ok, reste: OBST.length - ok, ...bestOf(ES, s, n) }; };
export const EN = {
  fr: { outil: 'L’outil automatique', clavier: 'Le clavier seul', lecteur: 'Le lecteur d’écran', grand: 'Le texte à 200 %', soleil: 'Le soleil et une seule main', personne: 'Une personne concernée, avec vous' },
  en: { outil: 'The automatic tool', clavier: 'The keyboard only', lecteur: 'The screen reader', grand: 'Text at 200%', soleil: 'Bright sun and one hand', personne: 'Someone who lives with it, with you' },
  ar: { outil: 'الأداة الآلية', clavier: 'لوحة المفاتيح وحدها', lecteur: 'قارئ الشاشة', grand: 'النص بحجم 200%', soleil: 'الشمس ويد واحدة', personne: 'شخص معنيّ بالأمر معك' },
};
export const EI = {
  fr: { outil: 'Outil automatique', clavier: 'Clavier seul', lecteur: 'Lecteur d’écran', grand: 'Texte à 200 %', soleil: 'Soleil, une main', personne: 'Personne concernée' },
  en: { outil: 'Automatic tool', clavier: 'Keyboard only', lecteur: 'Screen reader', grand: 'Text at 200%', soleil: 'Sun, one hand', personne: 'Real user' },
  ar: { outil: 'الأداة الآلية', clavier: 'لوحة المفاتيح', lecteur: 'قارئ الشاشة', grand: 'النص بحجم 200%', soleil: 'شمس ويد واحدة', personne: 'شخص معنيّ' },
};
const esSay = (l) => (s) => { const q = essais(s); const k = q.on.length; const T = ES.length; const J = list(l, q.on.map((x) => EN[l][x])); const M = q.best && low(l, EN[l][q.best]); const O = OBST.length;
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'essai fait', 'essais faits')} sur ${T} : ${J}.` : 'Aucun essai fait.'} Sur ${O} obstacles, trouvés : ${q.ok} ; pas trouvés : ${q.reste}, ${q.reste === JAMAIS ? 'ceux' : `dont ${JAMAIS}`} qu’aucun de ces essais ne montre. ${M ? `${q.tie ? 'Parmi les essais qui en montreraient le plus maintenant' : 'L’essai qui en montrerait le plus maintenant'} : ${M} (${q.gain} de plus).` : 'Il reste toujours une place pour le message d’un client.'} Répartition inventée, qui ne mesure aucun outil. ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'test', 'tests')} done out of ${T}: ${J}.` : 'No test done.'} Out of ${O} obstacles, found: ${q.ok}; not found: ${q.reste}, ${q.reste === JAMAIS ? 'the ones' : `including ${JAMAIS}`} that none of these tests shows. ${M ? `${q.tie ? 'Among the tests that would show the most now' : 'The test that would show the most now'}: ${M} (${q.gain} more).` : 'There is always room for a message from a customer.'} The shares are invented and measure no tool. ${EX.en}`;
  return `${k ? `${k === T ? 'أُجريت الاختبارات الستة كلها' : `${k < 3 ? 'أُجري' : 'أُجريت'} ${essAr(k)} من أصل ستة`}: ${J}.` : 'لم يُجرَ أي اختبار.'} من بين ${O} عائقاً، ما وُجد: ${obsAr(q.ok)}؛ وما لم يوجد: ${obsAr(q.reste)}، ${q.reste === JAMAIS ? 'ولا يُظهرهما أي من هذه الاختبارات' : 'منها عائقان لا يُظهرهما أي من هذه الاختبارات'}. ${M ? `${q.tie ? 'من الاختبارات التي تُظهر أكثر الآن' : 'الاختبار الذي يُظهر أكثر الآن'}: ${M} (يضيف ${obsAccAr(q.gain)}).` : 'يبقى دائماً مكان لرسالة من زبون.'} التوزيع مُختلَق ولا يقيس أي أداة. ${EX.ar}`; };

// ── lists for the captions ────────────────────────────────────────────────
const set = (L) => Object.fromEntries(L.map((k) => [k, true]));
const co = (l) => (l === 'fr' ? ' : ' : ': ');
export const listMarches = (l) => span(0, MA.length).map((n) => { const q = marches(set(MA.slice(0, n))); return `${n}${co(l)}${q.ok}/${q.stop}`; }).join(' · ');
export const listContraste = (l) => CO.map((k) => `${CN[l][k]}${co(l)}${dec(l, contraste(k).ratio)}:1`).join(' · ');
export const listVoix = (l) => NO.map((k) => { const q = voix(k); return `${VN[l][k]}${co(l)}${q.lus}/${q.vides}/${q.gestes}`; }).join(' · ');
export const listTexte = (l) => [100, 130, 150, 200].map((p) => { const q = texte(p); return `${p}${l === 'fr' ? ' ' : ''}%${co(l)}${q.coupes}/${q.lignes}/${dec(l, q.ecrans)}`; }).join(' · ');
export const listEssais = (l) => [[], ['outil'], ['outil', 'lecteur'], ['outil', 'clavier', 'lecteur', 'grand', 'soleil'], ES].map((L) => { const q = essais(set(L)); return `${L.length}${co(l)}${q.ok}/${q.reste}`; }).join(' · ');

const D = {
  fr: {
    cover: { eyebrow: 'Site et application · Algérie · 2027', title: ['Accessibilité', 'd’un site web'], titleSize: 90, subtitle: ['La porte est ouverte.', 'Restent les trois marches.'] },
    marches: { l: 'fr', title: 'Quelles marches enlevez-vous ?', header: 'Six marches, vingt-quatre visiteurs venus commander', alt: 'Une rue commerçante imprimée en trois encres. La porte d’une boutique est ouverte, en haut de six marches numérotées. Chaque marche enlevée devient un morceau de rampe, et une poussette monte jusqu’à la première marche qui reste. Dessous, les six marches avec leur nom et leur état, puis les vingt-quatre visiteurs, rangés par situation : une silhouette pleine avec une coche finit sa commande, une silhouette en contour au-dessus d’un trait s’arrête.', on: 'devenue rampe', off: 'marche', who: 'Les vingt-quatre visiteurs', groupes: { lecteur: 'Écoute l’écran', malvu: 'Lit en très grand', soleil: 'Lit en plein soleil', main: 'Main qui tremble', clavier: 'Utilise le clavier', rouge: 'Confond rouge et vert', lent: 'Lit lentement', rien: 'Rien ne les arrête', autre: 'Autre raison' }, key: ['finit la commande', 's’arrête'], box: ['Finissent sans aide', 'S’arrêtent'], best: 'La marche à enlever maintenant', tie: 'Parmi les plus utiles à enlever', none: 'Il n’y a plus de marche', foot: 'Exemple construit, pas une mesure.' },
    contraste: { l: 'fr', title: 'La même enseigne, cinq peintures', header: 'À l’ombre, en plein soleil, vue floue', alt: 'Trois boutiques côte à côte portent la même enseigne, avec un grand mot et une adresse plus petite. La première est à l’ombre, la deuxième est lavée par le soleil, la troisième est vue floue. Le contraste réel des deux couleurs est écrit dessous, sur une échelle avec deux repères : 3 pour un grand texte, 4,5 pour un texte courant. Certaines enseignes sont volontairement difficiles à lire : c’est le sujet de la figure.', sign: ['Commander', '12, rue du Port'], vue: ['à l’ombre', 'au soleil', 'vue floue'], ratio: 'Rapport de contraste calculé', repere: ['grand texte', 'texte courant'], box: ['Texte courant', 'Grand texte'], seuil: ['seuil 4,5:1', 'seuil 3:1'], yes: 'atteint', no: 'pas atteint', foot: ['Soleil et flou : des effets de dessin.', 'Rapport réel, formule des WCAG.'] },
    voix: { l: 'fr', title: 'Le même écran, écouté', header: 'À gauche ce que l’on voit, à droite ce que l’on entend', alt: 'À gauche, une vitrine montre l’écran d’un produit : une flèche, la photo d’une théière bleue, son nom, son prix, les boutons moins et plus, un ornement, un cœur et le bouton Commander, numérotés de 1 à 10. L’écran est identique dans les quatre cas. À droite, dix lignes disent ce qu’un lecteur d’écran prononcerait. Une coche marque une ligne utile, une croix marque une ligne qui ne dit rien d’utile.', voit: 'Ce que l’on voit', entend: 'Ce que l’on entend', nom: 'Théière bleue', prix: 'Prix : 300', qte: 'Quantité : 1', go: 'Commander', key: ['dit quelque chose', 'ne dit rien d’utile'], box: ['Entendus', 'Sans utilité', 'Gestes', 'Prix entendu', 'Commande sans aide'], yes: 'oui', no: 'non', foot: 'Exemple construit et simplifié.' },
    texte: { l: 'fr', title: 'Le texte grandit, l’écran suit ou non', header: 'Le même écran de commande, deux constructions', alt: 'Deux versions du même écran de commande, côte à côte, avec un texte de plus en plus grand. À gauche, l’écran est figé : les mots qui dépassent sont coupés, marqués par une ligne brisée, et le bouton Commander glisse sous le bord. À droite, l’écran est souple : les mots passent à la ligne, la page s’allonge comme un ruban de papier et le bouton reste au bout. Sous l’écran figé, une porte avec des marches quand le bouton n’est plus entier, et une rampe quand il l’est.', fixe: 'Figé', souple: 'Souple', go: 'Commander', taille: 'taille du texte', box: ['Mots coupés', 'Lignes', 'Écrans de haut', 'Le bouton'], etat: { entier: 'entier', partie: 'en partie', cache: 'sous le bord' }, ecran: '2 écrans', bord: 'bord de l’écran', foot: 'Exemple construit.' },
    essais: { l: 'fr', title: 'Qui trouve quoi ?', header: 'Six essais, trente obstacles', alt: 'Six petites boutiques dans une rue, une par essai, avec chacune son enseigne : un engrenage, une touche de clavier, des ondes sonores, une grande lettre, un soleil, deux personnes. La porte est ouverte quand l’essai est fait, le rideau est baissé quand il ne l’est pas. Dessous, trente pavés numérotés : une rampe avec une coche pour un obstacle trouvé, une marche pour un obstacle pas trouvé, un point d’interrogation pour les deux qu’aucun essai ne montre.', on: 'fait', off: 'pas fait', asks: 'Les trente obstacles', key: ['trouvé', 'pas trouvé', 'aucun essai'], box: ['Trouvés', 'Pas trouvés'], best: 'L’essai à faire maintenant', tie: 'Parmi les plus utiles à faire', none: 'Tout est essayé, et il en reste deux', foot: 'Répartition inventée : aucun outil n’est mesuré.' },
  },
  en: {
    cover: { eyebrow: 'Website and app · Algeria · 2027', title: ['Web', 'accessibility'], titleSize: 92, subtitle: ['The door is open.', 'The three steps remain.'] },
    marches: { l: 'en', title: 'Which steps do you remove?', header: 'Six steps, twenty-four visitors who came to order', alt: 'A shopping street printed in three inks. The door of a shop is open, at the top of six numbered steps. Each step that is removed becomes a piece of ramp, and a pushchair rolls up to the first step that remains. Below, the six steps with their name and state, then the twenty-four visitors, sorted by situation: a solid figure with a tick finishes the order, an outlined figure above a bar stops.', on: 'now a ramp', off: 'step', who: 'The twenty-four visitors', groupes: { lecteur: 'Listens to the screen', malvu: 'Reads in large text', soleil: 'Reads in bright sun', main: 'Hand that trembles', clavier: 'Uses the keyboard', rouge: 'Confuses red and green', lent: 'Reads slowly', rien: 'Nothing stops them', autre: 'Another reason' }, key: ['finishes the order', 'stops'], box: ['Finish without help', 'Stop'], best: 'The step to remove now', tie: 'Among the most useful to remove', none: 'There is no step left', foot: 'Constructed example, not a measurement.' },
    contraste: { l: 'en', title: 'The same sign, painted five ways', header: 'In the shade, in full sun, seen blurred', alt: 'Three shops side by side carry the same sign, with one large word and a smaller address. The first is in the shade, the second is washed out by the sun, the third is seen blurred. The real contrast of the two colours is written below, on a scale with two marks: 3 for large text, 4.5 for normal text. Some signs are hard to read on purpose: that is the subject of the figure.', sign: ['Place order', '12 Port Street'], vue: ['in the shade', 'in the sun', 'seen blurred'], ratio: 'Contrast ratio, calculated', repere: ['large text', 'normal text'], box: ['Normal text', 'Large text'], seuil: ['threshold 4.5:1', 'threshold 3:1'], yes: 'reached', no: 'not reached', foot: ['Sun and blur are drawing effects.', 'The ratio is real, from the WCAG formula.'] },
    voix: { l: 'en', title: 'The same screen, listened to', header: 'On the left what you see, on the right what you hear', alt: 'On the left, a shop window shows a product screen: an arrow, the photo of a blue teapot, its name, its price, the minus and plus buttons, an ornament, a heart and the Place order button, numbered from 1 to 10. The screen is identical in the four cases. On the right, ten lines give what a screen reader would say. A tick marks a useful line, a cross marks a line that says nothing useful.', voit: 'What you see', entend: 'What you hear', nom: 'Blue teapot', prix: 'Price: 300', qte: 'Quantity: 1', go: 'Place order', key: ['says something', 'says nothing useful'], box: ['Heard', 'Not useful', 'Gestures', 'Price heard', 'Order without help'], yes: 'yes', no: 'no', foot: 'Constructed and simplified example.' },
    texte: { l: 'en', title: 'The text grows. Does the screen follow?', header: 'The same order screen, built in two ways', alt: 'Two versions of the same order screen, side by side, with larger and larger text. On the left, the screen is fixed: the words that go past the edge are cut, marked by a zigzag line, and the Place order button slides below the edge. On the right, the screen is flexible: words move to the next line, the page gets longer like a strip of paper and the button stays at the end. Under the fixed screen, a door with steps when the button is no longer whole, and a ramp when it is.', fixe: 'Fixed', souple: 'Flexible', go: 'Place order', taille: 'text size', box: ['Words cut', 'Lines', 'Screens high', 'The button'], etat: { entier: 'whole', partie: 'in part', cache: 'out of sight' }, ecran: '2 screens', bord: 'edge of the screen', foot: 'Constructed example.' },
    essais: { l: 'en', title: 'Who finds what?', header: 'Six tests, thirty obstacles', alt: 'Six small shops in a street, one for each test, each with its own sign: a gear, a keyboard key, sound waves, a large letter, a sun, two people. The door is open when the test is done, the shutter is down when it is not. Below, thirty numbered paving stones: a ramp with a tick for an obstacle found, a step for an obstacle not found, a question mark for the two that no test shows.', on: 'done', off: 'not done', asks: 'The thirty obstacles', key: ['found', 'not found', 'no test'], box: ['Found', 'Not found'], best: 'The test to do now', tie: 'Among the most useful to do', none: 'Everything is tested, and two remain', foot: 'Invented shares: no tool is measured.' },
  },
  ar: {
    cover: { eyebrow: 'موقع وتطبيق · الجزائر · 2027', title: ['سهولة الوصول', 'إلى المواقع', 'والتطبيقات'], titleSize: 92, subtitle: ['الباب مفتوح،', 'وبقيت الدرجات الثلاث.'] },
    marches: { l: 'ar', title: 'أي الدرجات تزيل؟', header: 'ست درجات، وأربعة وعشرون زائراً جاؤوا للطلب', alt: 'شارع تجاري مطبوع بثلاثة أحبار. باب المتجر مفتوح في أعلى ست درجات مرقّمة. كل درجة تُزال تصبح جزءاً من منحدر، وتصعد عربة أطفال حتى أول درجة باقية. وتحته الدرجات الست باسمها وحالتها، ثم الزوار الأربعة والعشرون مرتّبين بحسب الموقف: الشكل الممتلئ مع علامة صح يُتمّ طلبه، والشكل المفرغ فوق خط يتوقف.', on: 'صارت منحدراً', off: 'درجة', who: 'الزوار الأربعة والعشرون', groupes: { lecteur: 'يستمع إلى الشاشة', malvu: 'يقرأ بخط كبير جداً', soleil: 'يقرأ تحت الشمس', main: 'يده ترتجف', clavier: 'يستعمل لوحة المفاتيح', rouge: 'يخلط الأحمر بالأخضر', lent: 'يقرأ ببطء', rien: 'لا شيء يوقفه', autre: 'سبب آخر' }, key: ['يُتمّ الطلب', 'يتوقف'], box: ['يُتمّون دون مساعدة', 'يتوقفون'], best: 'الدرجة التي تُزال الآن', tie: 'من أنفع الدرجات الآن', none: 'لم تبقَ أي درجة', foot: 'مثال مركّب، لا قياس.' },
    contraste: { l: 'ar', title: 'اللافتة نفسها بخمسة ألوان', header: 'في الظل، وتحت الشمس، وبنظر ضبابي', alt: 'ثلاثة متاجر متجاورة تحمل اللافتة نفسها، وفيها كلمة كبيرة وعنوان أصغر. الأول في الظل، والثاني تغسله الشمس، والثالث يُرى ضبابياً. وتحتها التباين الحقيقي للونين على مقياس فيه علامتان: 3 للنص الكبير، و4.5 للنص العادي. بعض اللافتات صعبة القراءة عمداً، فهذا هو موضوع الشكل.', sign: ['تأكيد الطلب', 'شارع الميناء 12'], vue: ['في الظل', 'تحت الشمس', 'بنظر ضبابي'], ratio: 'نسبة التباين المحسوبة', repere: ['نص كبير', 'نص عادي'], box: ['النص العادي', 'النص الكبير'], seuil: ['الحد 4.5:1', 'الحد 3:1'], yes: 'بلغه', no: 'لم يبلغه', foot: ['الشمس والضباب من تأثيرات الرسم.', 'النسبة حقيقية، بمعادلة WCAG.'] },
    voix: { l: 'ar', title: 'الشاشة نفسها، بالأذن', header: 'من جهة ما نراه، ومن الجهة الأخرى ما نسمعه', alt: 'في جهة، واجهة متجر تعرض شاشة منتج: سهم، وصورة إبريق شاي أزرق، واسمه، وسعره، وزرّا ناقص وزائد، وزخرفة، وقلب، وزر تأكيد الطلب، مرقّمة من 1 إلى 10. الشاشة هي نفسها في الحالات الأربع. وفي الجهة الأخرى عشرة أسطر لما ينطق به قارئ الشاشة. علامة صح للسطر المفيد، وعلامة × للسطر الذي لا يقول شيئاً مفيداً.', voit: 'ما نراه', entend: 'ما نسمعه', nom: 'إبريق شاي أزرق', prix: 'السعر: 300', qte: 'الكمية: 1', go: 'تأكيد الطلب', key: ['يقول شيئاً', 'لا يقول شيئاً مفيداً'], box: ['مسموع', 'بلا فائدة', 'حركات', 'السعر مسموع', 'الطلب دون مساعدة'], yes: 'نعم', no: 'لا', foot: 'مثال مركّب ومبسّط.' },
    texte: { l: 'ar', title: 'النص يكبر، فهل تتبعه الشاشة؟', header: 'شاشة الطلب نفسها، مبنية بطريقتين', alt: 'نسختان من شاشة الطلب نفسها جنباً إلى جنب، والنص يكبر شيئاً فشيئاً. في الأولى الشاشة جامدة: تُقطع الكلمات التي تتجاوز الحافة، ويدل عليها خط متعرّج، وينزلق زر تأكيد الطلب تحت الحافة. وفي الثانية الشاشة مرنة: تنتقل الكلمات إلى السطر التالي، وتطول الصفحة كشريط من الورق، ويبقى الزر في آخرها. وتحت الشاشة الجامدة باب أمامه درجات حين لا يظهر الزر كاملاً، ومنحدر حين يظهر كاملاً.', fixe: 'جامدة', souple: 'مرنة', go: 'تأكيد الطلب', taille: 'حجم النص', box: ['كلمات مقطوعة', 'الأسطر', 'عدد الشاشات', 'الزر'], etat: { entier: 'كامل', partie: 'جزء منه', cache: 'تحت الحافة' }, ecran: 'شاشتان', bord: 'حافة الشاشة', foot: 'مثال مركّب.' },
    essais: { l: 'ar', title: 'من يجد ماذا؟', header: 'ستة اختبارات، وثلاثون عائقاً', alt: 'ستة متاجر صغيرة في شارع، متجر لكل اختبار، ولكل واحد لافتته: ترس، ومفتاح من لوحة المفاتيح، وموجات صوتية، وحرف كبير، وشمس، وشخصان. الباب مفتوح حين يُجرى الاختبار، والستار منزل حين لا يُجرى. وتحتها ثلاثون بلاطة مرقّمة: منحدر مع علامة صح لعائق وُجد، ودرجة لعائق لم يوجد، وعلامة استفهام للعائقين اللذين لا يُظهرهما أي اختبار.', on: 'أُجري', off: 'لم يُجرَ', asks: 'العوائق الثلاثون', key: ['وُجد', 'لم يوجد', 'لا اختبار يُظهره'], box: ['ما وُجد', 'ما لم يوجد'], best: 'الاختبار الذي يُجرى الآن', tie: 'من أنفع الاختبارات الآن', none: 'أُجري كل شيء، وبقي عائقان', foot: 'التوزيع مُختلَق، ولا يقيس أي أداة.' },
  },
};
export const DRAWN = { ...D, fr: typo(D.fr) };

const C = {
  fr: {
    marches: { label: 'Marches enlevées', options: MN.fr, say: maSay('fr') },
    contraste: { label: 'Couleurs de l’enseigne', options: CN.fr, say: coSay('fr') },
    voix: { label: 'Les noms donnés à l’écran', options: VN.fr, say: voSay('fr') },
    texte: { label: 'Taille du texte', format: (v) => `${v} %`, say: txSay('fr') },
    essais: { label: 'Essais faits', options: EN.fr, say: esSay('fr') },
  },
  en: {
    marches: { label: 'Steps removed', options: MN.en, say: maSay('en') },
    contraste: { label: 'Colours of the sign', options: CN.en, say: coSay('en') },
    voix: { label: 'The names given to the screen', options: VN.en, say: voSay('en') },
    texte: { label: 'Text size', format: (v) => `${v}%`, say: txSay('en') },
    essais: { label: 'Tests done', options: EN.en, say: esSay('en') },
  },
  ar: {
    marches: { label: 'الدرجات المزالة', options: MN.ar, say: maSay('ar') },
    contraste: { label: 'ألوان اللافتة', options: CN.ar, say: coSay('ar') },
    voix: { label: 'الأسماء المعطاة لعناصر الشاشة', options: VN.ar, say: voSay('ar') },
    texte: { label: 'حجم النص', format: (v) => `${v}%`, say: txSay('ar') },
    essais: { label: 'الاختبارات المجراة', options: EN.ar, say: esSay('ar') },
  },
};
export const CONTROLS = { ...C, fr: typo(C.fr) };
