// Data, arithmetic and words of the figures of chambre-noire.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French, English
// and Arabic. Constructed: the 40 pages, the file of 12 pages and its 9 marks, the 600 scans and 12 questions, the 24 defective files. Real
// arithmetic: the dots per inch of an A4 page in a 12-megapixel photo and the weight of a page without compression.
// The figures, the sentences under them, the captions, the page and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));

// ── 1. how much of the frame does the page fill? real arithmetic ──────────
export const PHOTO = { l: 3024, h: 4032 }; export const A4 = { l: 210, h: 297 }; export const REPERE = 300; export const CORPS = 8;
export const CA = { min: 40, max: 100, step: 10, def: 70 };
export const PLEIN = PHOTO.h / (A4.h / 25.4); export const PLEIN_L = PHOTO.l / (A4.l / 25.4); export const PART300 = Math.round((REPERE / PLEIN) * 100);
export const cadre = (p) => { const e = (PLEIN * p) / 100; return { p, ppp: Math.round(e), px: Math.round((e * CORPS) / 72), assez: e >= REPERE }; };
export const PAGE300 = { l: Math.round((A4.l / 25.4) * REPERE), h: Math.round((A4.h / 25.4) * REPERE) };
const mo1 = (o) => Math.round(o / 1e5) / 10;
export const BRUT = { couleur: mo1(PAGE300.l * PAGE300.h * 3), gris: mo1(PAGE300.l * PAGE300.h), noir: mo1(Math.ceil(PAGE300.l / 8) * PAGE300.h) };

// ── 2. what does the application do before it accepts a page? 40 pages ────
// one letter per page, what is wrong with its first photo: b = nothing, t = askew, o = shadow, f = blurred, r = reflection, x = a folded corner that no check of the example sees
export const PAGES2 = 'btbofbrtbbotxbfrbtobfbtrbofbtorbfotxbrfb';
export const DESSEINS = ['brute', 'droite', 'ombre', 'refus']; export const DES_DEF = 'ombre';
const REGLE2 = { brute: 'b', droite: 'bt', ombre: 'bto', refus: 'bto' };
export const dessein = (k) => { const L = [...PAGES2]; const sort = L.map((x) => (REGLE2[k].includes(x) ? 'b' : k === 'refus' && 'fr'.includes(x) ? 'r' : 'x')); const n = (z) => sort.filter((x) => x === z).length; return { k, bonnes: n('b'), reprises: n('r'), refusees: n('x'), bureau: n('b') + n('r') }; };
export const DEFAUTS2 = Object.fromEntries([...'btofrx'].map((z) => [z, [...PAGES2].filter((x) => x === z).length]));

// ── 3. colour, grey, black and white: 12 pages, 9 marks ───────────────────
// weights in thousands of bytes: colour, grey, black and white; the mark of the page, its colour, and the modes in which it can still be read
export const PAGES3 = [
  { m: 'tampon', c: '#6F8CC4', vu: 'cg', o: [1100, 400, 70], auto: 1 }, { m: 'paraphe', c: '#1F3A8A', vu: 'cgn', o: [900, 400, 60], auto: 1 },
  { m: 'jaune', c: '#F5E15C', vu: 'c', o: [1000, 400, 60], auto: 1 }, { m: '', o: [700, 300, 50] },
  { m: 'crayon', c: '#8F8F8F', vu: 'cg', o: [800, 400, 60] }, { m: 'numero', c: '#A8281E', vu: 'cgn', o: [1000, 400, 70], auto: 1 },
  { m: '', o: [700, 300, 50] }, { m: 'pale', c: '#D3EBC4', vu: 'c', o: [900, 400, 60] },
  { m: 'vert', c: '#1E6B3C', vu: 'cgn', o: [1000, 400, 60], auto: 1 }, { m: 'date', c: '#A583C4', vu: 'cg', o: [1200, 500, 80], auto: 1 },
  { m: '', o: [700, 300, 50] }, { m: 'signature', c: '#9A9FA8', vu: 'cg', o: [800, 400, 50] },
].map((p, i) => ({ ...p, i }));
export const MODES = ['couleur', 'gris', 'noir', 'page']; export const MOD_DEF = 'page'; export const NM = PAGES3.filter((p) => p.m).length;
// by page: colour when the application sees a stamp or coloured ink, grey for all the others
export const teinte = (k, p) => (k === 'couleur' ? 'c' : k === 'gris' ? 'g' : k === 'noir' ? 'n' : p.auto ? 'c' : 'g');
export const mode = (k) => { const T = PAGES3.map((p) => teinte(k, p)); return { k, mo: Math.round(PAGES3.reduce((a, p, i) => a + p.o['cgn'.indexOf(T[i])], 0) / 100) / 10, vues: PAGES3.filter((p, i) => p.m && p.vu.includes(T[i])).length, enCouleur: T.filter((t) => t === 'c').length }; };

// ── 4. how is a file found again? 600 scans, 12 questions ─────────────────
// 100 customers, 6 scans each; 30 working days, 20 scans a day. What the office knows when it asks:
// C = the customer's name, V = that name was typed with another spelling, N = the case number, J = the day, T = the type of document or the page, X = something written on the page, M = what is missing
export const CLIENTS = 100; export const PAR_CLIENT = 6; export const JOURS = 30; export const PAR_JOUR = 20; export const NSC = CLIENTS * PAR_CLIENT; export const TROP = 30;
export const QUESTIONS = ['CT', 'C', 'J', 'NT', 'JT', 'CV', 'M', 'CT', 'C', 'JT', 'CX', 'J'];
export const NOMS = ['scan', 'date', 'nom', 'dossier']; export const NOM_DEF = 'nom';
// d = the file name is enough; p = 30 files or fewer must be opened; n = more than that, or nothing to go by
export const reponse = (k, q) => { const a = (z) => q.includes(z);
  if (k === 'dossier') return a('X') ? 'p' : 'd';
  if (k === 'nom' && a('C') && !a('V')) return a('T') || a('X') ? 'p' : 'd';
  if (k === 'date' && q === 'J') return 'd';
  return a('J') && PAR_JOUR <= TROP ? 'p' : 'n'; };
export const nommer = (k) => { const R = QUESTIONS.map((q) => reponse(k, q)); const n = (z) => R.filter((x) => x === z).length; return { k, R, vite: n('d'), plusieurs: n('p'), rien: n('n') }; };

// ── 5. which checks before "Send"? 24 defective files ─────────────────────
export const VERIFS = ['pages', 'verso', 'net', 'bord', 'dossier']; export const VER_DEF = { pages: true };
export const DEFAUTS = { pages: 5, verso: 6, net: 4, bord: 3, dossier: 3, aucun: 3 }; export const ND = Object.values(DEFAUTS).reduce((a, b) => a + b, 0);
export const verifs = (st) => { const L = VERIFS.filter((k) => st[k]); const ici = L.reduce((a, k) => a + DEFAUTS[k], 0); return { n: L.length, L, ici, bureau: ND - ici }; };
export const ETATS5 = span(0, 31).map((b) => Object.fromEntries(VERIFS.map((k, i) => [k, !!((b >> i) & 1)])));

// ── words: shared tools ───────────────────────────────────────────────────
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the form of the noun that follows the last two digits
const cnt = (n, none, one, two, few, many, hund, w) => { const r = n % 100; return n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${r >= 3 && r <= 10 ? few : r >= 11 ? many : hund}`; };
export const safhaAr = (n) => cnt(n, 'لا شيء', 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة', 'صفحة', arF);
export const nuqtaAr = (n) => cnt(n, 'لا شيء', 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة', 'نقطة', arF);
export const alamaAr = (n) => cnt(n, 'لا شيء', 'علامة واحدة', 'علامتان', 'علامات', 'علامة', 'علامة', arF);
export const sualAr = (n) => cnt(n, 'لا شيء', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', 'سؤال', arM);
export const fahsAr = (n) => cnt(n, 'لا شيء', 'فحص واحد', 'فحصان', 'فحوص', 'فحصاً', 'فحص', arM);
export const aybAr = (n) => cnt(n, 'لا شيء', 'عيب واحد', 'عيبان', 'عيوب', 'عيباً', 'عيب', arM);
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
export const dec = (l, n) => { const t = n.toFixed(1); return l === 'fr' ? t.replace('.', ',') : t; };

// ── words: reader controls ────────────────────────────────────────────────
const caSay = (l) => (p) => { const q = cadre(p);
  if (l === 'fr') return `La page remplit ${p} % de la hauteur de la photo : ${q.ppp} points par pouce, et ${q.px} pixels de haut pour une lettre en corps 8. ${q.assez ? 'Au-dessus' : 'En dessous'} du repère de 300. Calcul réel, pour une photo de 3024 sur 4032 pixels.`;
  if (l === 'en') return `The page fills ${p}% of the height of the photo: ${q.ppp} dots per inch, and ${q.px} pixels of height for an 8-point letter. ${q.assez ? 'Above' : 'Below'} the mark of 300. Real arithmetic, for a photo of 3024 by 4032 pixels.`;
  return `تملأ الصفحة ${p} في المئة من ارتفاع الصورة. الدقة: ${nuqtaAr(q.ppp)} في البوصة. ارتفاع حرف بحجم ثماني نقاط: ${q.px} بكسل. النتيجة ${q.assez ? 'فوق' : 'تحت'} علامة 300. حساب حقيقي لصورة عرضها 3024 بكسل وارتفاعها 4032 بكسل.`; };
export const DN = {
  fr: { brute: 'La photo gardée telle quelle', droite: 'La page trouvée et redressée', ombre: 'Redressée, ombres retirées', refus: 'De même, et la page ratée est refusée' },
  en: { brute: 'The photo kept as it is', droite: 'The page found and straightened', ombre: 'Straightened, shadows removed', refus: 'The same, and a bad page is refused' },
  ar: { brute: 'الصورة كما هي', droite: 'تحديد الصفحة وتقويمها', ombre: 'تقويم الصفحة وإزالة الظلال', refus: 'المعالجة نفسها مع رفض الصفحة الرديئة' },
};
const deSay = (l) => (k) => { const q = dessein(k);
  if (l === 'fr') return `${DN.fr[k]}. Sur 40 pages : ${q.bonnes} bonnes dès la première photo, ${q.reprises || 'aucune'} ${q.reprises > 1 ? 'reprises' : 'reprise'} sur place, ${q.refusees} refusées au bureau deux jours plus tard. ${EX.fr}`;
  if (l === 'en') return `${DN.en[k]}. Out of 40 pages: ${q.bonnes} good from the first photo, ${q.reprises || 'none'} retaken at the table, ${q.refusees} refused at the office two days later. ${EX.en}`;
  return `${DN.ar[k]}. من أصل 40 صفحة، الصفحات الجيدة من الصورة الأولى: ${safhaAr(q.bonnes)}. الصفحات التي أُعيد تصويرها عند الزبون: ${safhaAr(q.reprises)}. الصفحات المرفوضة في المكتب بعد يومين: ${safhaAr(q.refusees)}. ${EX.ar}`; };
export const MN = {
  fr: { couleur: 'Tout en couleur', gris: 'Tout en gris', noir: 'Tout en noir et blanc', page: 'Au choix, page par page' },
  en: { couleur: 'All in colour', gris: 'All in grey', noir: 'All in black and white', page: 'Chosen page by page' },
  ar: { couleur: 'كل الصفحات بالألوان', gris: 'كل الصفحات بالرمادي', noir: 'كل الصفحات بالأبيض والأسود', page: 'الاختيار صفحة بصفحة' },
};
const moSay = (l) => (k) => { const q = mode(k); const m = dec(l, q.mo);
  if (l === 'fr') return `${MN.fr[k]} : ${m} Mo pour les 12 pages, ${q.vues} marques encore visibles sur ${NM}, ${q.enCouleur || 'aucune'} ${q.enCouleur > 1 ? 'pages' : 'page'} en couleur. ${EX.fr}`;
  if (l === 'en') return `${MN.en[k]}: ${m} MB for the 12 pages, ${q.vues} marks still visible out of ${NM}, ${q.enCouleur || 'no'} ${q.enCouleur === 1 ? 'page' : 'pages'} in colour. ${EX.en}`;
  return `${MN.ar[k]}. حجم الصفحات الاثنتي عشرة: ${m} ميغابايت. العلامات التي ما زالت ظاهرة من أصل تسع: ${alamaAr(q.vues)}. الصفحات بالألوان: ${safhaAr(q.enCouleur)}. ${EX.ar}`; };
export const NN = {
  fr: { scan: '« Scan 14 »', date: 'La date seule', nom: 'Un nom tapé à la main', dossier: 'Le dossier, ajouté par l’application' },
  en: { scan: '“Scan 14”', date: 'The date only', nom: 'A name typed by hand', dossier: 'The case, added by the app' },
  ar: { scan: 'الاسم «Scan 14»', date: 'التاريخ وحده', nom: 'اسم مكتوب باليد', dossier: 'ملف الزبون يضيفه التطبيق' },
};
const noSay = (l) => (k) => { const q = nommer(k);
  if (l === 'fr') return `${NN.fr[k]}. Sur 12 questions du bureau : ${q.vite || 'aucune'} ${q.vite > 1 ? 'résolues' : 'résolue'} tout de suite, ${q.plusieurs} après avoir ouvert plusieurs fichiers, ${q.rien || 'aucune'} sans réponse. ${EX.fr}`;
  if (l === 'en') return `${NN.en[k]}. Out of 12 questions from the office: ${q.vite || 'none'} answered at once, ${q.plusieurs} after opening several files, ${q.rien || 'none'} not answered. ${EX.en}`;
  return `${NN.ar[k]}. من أصل 12 سؤالاً من المكتب، أسئلة أُجيب عنها فوراً: ${sualAr(q.vite)}. بعد فتح عدة ملفات PDF: ${sualAr(q.plusieurs)}. بلا جواب: ${sualAr(q.rien)}. ${EX.ar}`; };
export const VN = {
  fr: { pages: 'Nombre de pages', verso: 'Verso demandé', net: 'Netteté', bord: 'Bord coupé ou doigt', dossier: 'Bon dossier confirmé', aucun: 'Ce qu’aucun ne voit' },
  en: { pages: 'Number of pages', verso: 'Back asked for', net: 'Sharpness', bord: 'Cut edge or finger', dossier: 'Right case confirmed', aucun: 'What none of them sees' },
  ar: { pages: 'عدد الصفحات', verso: 'السؤال عن الظهر', net: 'وضوح الصورة', bord: 'حافة مقطوعة أو إصبع', dossier: 'تأكيد ملف الزبون', aucun: 'ما لا يراه أي فحص' },
};
const bas = (s) => s[0].toLowerCase() + s.slice(1);
const veSay = (l) => (st) => { const q = verifs(st); const L = q.L.map((k) => (l === 'ar' ? VN.ar[k] : bas(VN[l][k])));
  if (l === 'fr') return `${q.n ? `Contrôles cochés (${q.n} sur 5) : ${L.join(', ')}.` : 'Aucun contrôle coché (0 sur 5).'} Sur ${ND} envois avec un défaut : ${q.ici || 'aucun'} ${q.ici > 1 ? 'arrêtés' : 'arrêté'} à la table, ${q.bureau} ${q.bureau > 1 ? 'découverts' : 'découvert'} au bureau. ${EX.fr}`;
  if (l === 'en') return `${q.n ? `Checks ticked (${q.n} of 5): ${L.join(', ')}.` : 'No check ticked (0 of 5).'} Out of ${ND} files with a defect: ${q.ici || 'none'} stopped at the table, ${q.bureau} discovered at the office. ${EX.en}`;
  return `${q.n ? `الفحوص المختارة: ${L.join('، ')}. عددها من أصل خمسة: ${fahsAr(q.n)}.` : 'لم يُختر أي فحص من الخمسة.'} من أصل ${ND} عيباً، ما أُوقف عند الزبون: ${aybAr(q.ici)}. ما اكتُشف في المكتب: ${aybAr(q.bureau)}. ${EX.ar}`; };
const C = {
  fr: { cadre: { label: 'La page remplit', format: (v) => `${v} %`, say: caSay('fr') }, controle: { label: 'Avant d’accepter', options: DN.fr, say: deSay('fr') }, couleurs: { label: 'On garde', options: MN.fr, say: moSay('fr') }, classement: { label: 'Le fichier porte', options: NN.fr, say: noSay('fr') }, envoi: { label: 'Avant d’envoyer', options: VN.fr, say: veSay('fr') } },
  en: { cadre: { label: 'The page fills', format: (v) => `${v}%`, say: caSay('en') }, controle: { label: 'Before accepting', options: DN.en, say: deSay('en') }, couleurs: { label: 'We keep', options: MN.en, say: moSay('en') }, classement: { label: 'The file carries', options: NN.en, say: noSay('en') }, envoi: { label: 'Before sending', options: VN.en, say: veSay('en') } },
  ar: { cadre: { label: 'تملأ الصفحة', format: (v) => `${v}%`, say: caSay('ar') }, controle: { label: 'قبل قبول الصفحة', options: DN.ar, say: deSay('ar') }, couleurs: { label: 'نحتفظ بـ', options: MN.ar, say: moSay('ar') }, classement: { label: 'يحمل ملف PDF', options: NN.ar, say: noSay('ar') }, envoi: { label: 'قبل الإرسال', options: VN.ar, say: veSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const K = cadre; const D2 = dessein; const M3 = mode; const Q = nommer; const TOUS = verifs(ETATS5[31]); const UN = verifs(VER_DEF);
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'scanner', 'document'], titleSize: 84, subtitle: ['Le PDF est parti,', 'il manque le verso.'], boite: 'Scan 14' },
    cadre: { l: 'fr', title: 'À quelle distance photographier ?', header: 'Une page A4 dans une photo de 3024 sur 4032 pixels · calcul réel',
      alt: `Calcul réel, dessiné dans une chambre noire. Un agrandisseur monte le long de sa colonne et projette une page A4 dans le cadre de la photo. Plus la page remplit la hauteur, plus il y a de points par pouce. À 40 % : ${K(40).ppp} points par pouce et ${K(40).px} pixels pour une lettre en corps 8. À 70 % : ${K(70).ppp} et ${K(70).px}. À 90 % : ${K(90).ppp} et ${K(90).px}. À 100 % : ${K(100).ppp} et ${K(100).px}. Un trait vert marque ${PART300} %, la part à partir de laquelle on atteint 300 points par pouce. Une loupe montre la même lettre dessinée avec ce nombre de pixels.`,
      vue: 'La photo', loupe: 'Une lettre', part: 'page', box: [['Points', 'par pouce'], ['Pixels pour', 'une lettre'], ['Repère', 'de 300']], oui: 'atteint', non: 'manqué', key: ['repère de 300 points par pouce', 'bord de la photo'], foot: 'Une photo floue a le même nombre de pixels.' },
    controle: { l: 'fr', title: 'Que fait-elle avant d’accepter ?', header: 'Les 40 mêmes pages, quatre applications · exemple construit',
      alt: `Exemple construit. En haut, trois tirages montrent ce que devient une page de travers, une page avec une ombre et une page avec un reflet. En bas, trois cuvettes de laboratoire reçoivent les 40 pages : bonnes dès la première photo, reprises sur place, refusées au bureau. Photo gardée telle quelle : ${D2('brute').bonnes} bonnes et ${D2('brute').refusees} refusées. Page trouvée et redressée : ${D2('droite').bonnes} et ${D2('droite').refusees}. Ombres retirées en plus : ${D2('ombre').bonnes} et ${D2('ombre').refusees}. Page floue ou avec un reflet refusée sur place : toujours ${D2('refus').bonnes} bonnes dès la première photo, ${D2('refus').reprises} reprises et ${D2('refus').refusees} refusées au bureau.`,
      nom: DN.fr, cas: ['De travers', 'Une ombre', 'Un reflet'], bacs: ['Bonnes', 'Reprises', 'Refusées'], box: [['Bonnes dès la', 'première photo'], ['Reprises', 'sur place'], ['Refusées', 'au bureau']], key: ['bonne', 'reprise', 'refusée'], foot: 'Le dernier choix déplace la découverte vers la table.' },
    couleurs: { l: 'fr', title: 'Que perd-on en allégeant ?', header: 'Un envoi de 12 pages et ses 9 marques · exemple construit',
      alt: `Exemple construit. Douze tirages, dont neuf portent une marque : tampon bleu, paraphe au stylo, surligneur jaune, note au crayon, numéro rouge, surligneur pâle, encre verte, tampon dateur, signature pâle. Une loupe entoure la marque encore visible, un cercle en pointillés avec une croix remplace la marque perdue. Une mesure graduée donne le poids. Tout en couleur : ${dec('fr', M3('couleur').mo)} Mo et ${M3('couleur').vues} marques. Tout en gris : ${dec('fr', M3('gris').mo)} Mo et ${M3('gris').vues} marques. Tout en noir et blanc : ${dec('fr', M3('noir').mo)} Mo et ${M3('noir').vues} marques. Page par page : ${dec('fr', M3('page').mo)} Mo et ${M3('page').vues} marques ; le surligneur pâle a été pris pour une page sans couleur.`,
      nom: MN.fr, marques: { tampon: ['Tampon', 'bleu'], paraphe: ['Paraphe', 'au stylo'], jaune: ['Surligneur', 'jaune'], crayon: ['Note', 'au crayon'], numero: ['Numéro', 'rouge'], pale: ['Surligneur', 'pâle'], vert: ['Encre', 'verte'], date: ['Tampon', 'dateur'], signature: ['Signature', 'pâle'], '': ['Texte', 'seul'] }, mo: 'Mo', box: [['Mo pour', '12 pages'], ['Marques', 'visibles'], ['Pages', 'en couleur']], sur: ' / ', key: ['marque visible', 'marque perdue'], foot: 'Des poids construits : pesez vos propres papiers.' },
    classement: { l: 'fr', title: 'Comment retrouver un scan ?', header: '600 scans, 12 questions du bureau · exemple construit',
      alt: `Exemple construit. Une étagère de boîtes de papier photo change d’étiquettes selon la façon de nommer les fichiers. Dessous, douze fiches portent les questions du bureau, avec à côté un tirage net quand la réponse est immédiate, une loupe sur une pile quand il faut ouvrir plusieurs fichiers, une cuvette vide quand rien n’est trouvé. « Scan 14 » : ${Q('scan').vite}, ${Q('scan').plusieurs} et ${Q('scan').rien}. La date seule : ${Q('date').vite}, ${Q('date').plusieurs} et ${Q('date').rien}. Un nom tapé à la main : ${Q('nom').vite}, ${Q('nom').plusieurs} et ${Q('nom').rien}. Le dossier ajouté par l’application : ${Q('dossier').vite}, ${Q('dossier').plusieurs} et ${Q('dossier').rien}.`,
      nom: NN.fr, piece: ['Contrat p. 1', 'Contrat p. 2', 'Contrat p. 3', 'Livraison'], q: [['Le verso du contrat,', 'client Haddad'], ['Tous les papiers', 'du client Meziane'], ['Tous les scans', 'du 3 décembre'], ['Le contrat', 'du dossier 0187'], ['Le bon de livraison', 'du 3 décembre'], ['Client Belkacem,', 'tapé « Belkacim »'], ['Les dossiers où', 'le contrat manque'], ['La fin du contrat,', 'client Ziani'], ['Tous les papiers', 'du client Ziani'], ['L’attestation', 'du 8 décembre'], ['La note au crayon,', 'client Haddad'], ['Tous les scans', 'du 8 décembre']], box: [['Trouvées', 'tout de suite'], ['Plusieurs', 'fichiers ouverts'], ['Sans', 'réponse']], key: ['tout de suite', 'plusieurs', 'sans réponse'], foot: 'Au-delà de 30 fichiers à ouvrir : sans réponse.' },
    envoi: { l: 'fr', title: 'Que vérifier avant « Envoyer » ?', header: '24 envois avec un défaut, cinq contrôles · exemple construit',
      alt: `Exemple construit. Vingt-quatre tirages défectueux, rangés par défaut : ${DEFAUTS.pages} envois où une feuille manque, ${DEFAUTS.verso} où un verso imprimé n’a pas été scanné, ${DEFAUTS.net} avec une page floue, ${DEFAUTS.bord} avec un bord coupé ou un doigt, ${DEFAUTS.dossier} rattachés au mauvais dossier et ${DEFAUTS.aucun} qu’aucun contrôle ne voit. Un contrôle coché fait passer ses tirages dans la cuvette de la table ; sinon ils arrivent dans celle du bureau. Avec le nombre de pages seul : ${UN.ici} arrêtés à la table et ${UN.bureau} découverts au bureau. Avec les cinq contrôles : ${TOUS.ici} et ${TOUS.bureau}.`,
      nom: VN.fr, lieux: ['À la table', 'Au bureau'], box: [['Contrôles', 'cochés'], ['Arrêtés', 'à la table'], ['Découverts', 'au bureau']], sur: ' / ', key: ['contrôle coché', 'non coché'], foot: 'Aucun contrôle ne voit une mauvaise version du contrat.' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Document', 'scanner', 'app'], titleSize: 92, subtitle: ['The PDF has gone,', 'the back is missing.'], boite: 'Scan 14' },
    cadre: { l: 'en', title: 'How close should the photo be?', header: 'An A4 page in a photo of 3024 by 4032 pixels · real arithmetic',
      alt: `Real arithmetic, drawn in a darkroom. An enlarger climbs its column and projects an A4 page into the frame of the photo. The more of the height the page fills, the more dots per inch there are. At 40%: ${K(40).ppp} dots per inch and ${K(40).px} pixels for an 8-point letter. At 70%: ${K(70).ppp} and ${K(70).px}. At 90%: ${K(90).ppp} and ${K(90).px}. At 100%: ${K(100).ppp} and ${K(100).px}. A green line marks ${PART300}%, the share from which 300 dots per inch are reached. A loupe shows the same letter drawn with that number of pixels.`,
      vue: 'The photo', loupe: 'One letter', part: 'page', box: [['Dots', 'per inch'], ['Pixels for', 'one letter'], ['The mark', 'of 300']], oui: 'reached', non: 'missed', key: ['mark of 300 dots per inch', 'edge of the photo'], foot: 'A blurred photo has the same number of pixels.' },
    controle: { l: 'en', title: 'What does it do before accepting?', header: 'The same 40 pages, four apps · constructed example',
      alt: `Constructed example. At the top, three prints show what becomes of a page taken askew, a page with a shadow and a page with a reflection. Below, three darkroom trays receive the 40 pages: good from the first photo, retaken at the table, refused at the office. Photo kept as it is: ${D2('brute').bonnes} good and ${D2('brute').refusees} refused. Page found and straightened: ${D2('droite').bonnes} and ${D2('droite').refusees}. Shadows removed as well: ${D2('ombre').bonnes} and ${D2('ombre').refusees}. Blurred page or reflection refused at the table: still ${D2('refus').bonnes} good from the first photo, ${D2('refus').reprises} retaken and ${D2('refus').refusees} refused at the office.`,
      nom: DN.en, cas: ['Askew', 'A shadow', 'A reflection'], bacs: ['Good', 'Retaken', 'Refused'], box: [['Good from the', 'first photo'], ['Retaken', 'at the table'], ['Refused at', 'the office']], key: ['good', 'retaken', 'refused'], foot: 'The last choice moves the discovery to the table.' },
    couleurs: { l: 'en', title: 'What is lost with a lighter file?', header: 'A file of 12 pages and its 9 marks · constructed example',
      alt: `Constructed example. Twelve prints, nine of which carry a mark: blue stamp, pen initials, yellow highlighter, pencil note, red number, pale highlighter, green ink, date stamp, pale signature. A loupe circles a mark that is still visible; a dotted circle with a cross replaces a lost one. A measuring jug gives the weight. All in colour: ${dec('en', M3('couleur').mo)} MB and ${M3('couleur').vues} marks. All in grey: ${dec('en', M3('gris').mo)} MB and ${M3('gris').vues} marks. All in black and white: ${dec('en', M3('noir').mo)} MB and ${M3('noir').vues} marks. Page by page: ${dec('en', M3('page').mo)} MB and ${M3('page').vues} marks; the pale highlighter was taken for a page without colour.`,
      nom: MN.en, marques: { tampon: ['Blue', 'stamp'], paraphe: ['Initials', 'in pen'], jaune: ['Yellow', 'highlight'], crayon: ['Pencil', 'note'], numero: ['Red', 'number'], pale: ['Pale', 'highlight'], vert: ['Green', 'ink'], date: ['Date', 'stamp'], signature: ['Pale', 'signature'], '': ['Text', 'only'] }, mo: 'MB', box: [['MB for', '12 pages'], ['Marks', 'visible'], ['Pages', 'in colour']], sur: ' / ', key: ['mark visible', 'mark lost'], foot: 'Constructed weights: weigh your own papers.' },
    classement: { l: 'en', title: 'How is a scan found again?', header: '600 scans, 12 questions from the office · constructed example',
      alt: `Constructed example. A shelf of photographic paper boxes changes its labels with the way the files are named. Below, twelve slips carry the questions from the office, each beside a crisp print when the answer comes at once, a loupe on a pile when several files must be opened, an empty tray when nothing is found. “Scan 14”: ${Q('scan').vite}, ${Q('scan').plusieurs} and ${Q('scan').rien}. The date only: ${Q('date').vite}, ${Q('date').plusieurs} and ${Q('date').rien}. A name typed by hand: ${Q('nom').vite}, ${Q('nom').plusieurs} and ${Q('nom').rien}. The case added by the app: ${Q('dossier').vite}, ${Q('dossier').plusieurs} and ${Q('dossier').rien}.`,
      nom: NN.en, piece: ['Contract p. 1', 'Contract p. 2', 'Contract p. 3', 'Delivery'], q: [['Back of the contract,', 'customer Haddad'], ['All the papers of', 'customer Meziane'], ['All the scans', 'of 3 December'], ['The contract', 'of case 0187'], ['The delivery slip', 'of 3 December'], ['Customer Belkacem,', 'typed “Belkacim”'], ['The cases where', 'the contract is missing'], ['End of the contract,', 'customer Ziani'], ['All the papers of', 'customer Ziani'], ['The certificate', 'of 8 December'], ['The pencil note,', 'customer Haddad'], ['All the scans', 'of 8 December']], box: [['Found', 'at once'], ['Several', 'files opened'], ['Not', 'answered']], key: ['at once', 'several files', 'not answered'], foot: 'More than 30 files to open: not answered.' },
    envoi: { l: 'en', title: 'What to check before “Send”?', header: '24 files with a defect, five checks · constructed example',
      alt: `Constructed example. Twenty-four defective prints, arranged by defect: ${DEFAUTS.pages} files with a sheet missing, ${DEFAUTS.verso} where a printed back was not scanned, ${DEFAUTS.net} with a blurred page, ${DEFAUTS.bord} with a cut edge or a finger, ${DEFAUTS.dossier} attached to the wrong case and ${DEFAUTS.aucun} that no check sees. A check that is ticked moves its prints into the tray of the table; otherwise they reach the tray of the office. With the number of pages alone: ${UN.ici} stopped at the table and ${UN.bureau} discovered at the office. With all five checks: ${TOUS.ici} and ${TOUS.bureau}.`,
      nom: VN.en, lieux: ['At the table', 'At the office'], box: [['Checks', 'ticked'], ['Stopped', 'at the table'], ['Discovered', 'at the office']], sur: ' / ', key: ['check ticked', 'not ticked'], foot: 'No check sees the wrong version of the contract.' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق سكانير', 'الوثائق'], titleSize: 86, subtitle: ['وصل ملف PDF إلى المكتب،', 'وظهر الورقة ناقص.'], boite: 'Scan 14' },
    cadre: { l: 'ar', title: 'من أي مسافة نصوّر الصفحة؟', header: 'صفحة A4 داخل صورة 3024 في 4032 بكسل · حساب حقيقي',
      alt: `حساب حقيقي مرسوم داخل غرفة مظلمة لمصوّر. يصعد جهاز التكبير على عموده ويُسقط صفحة A4 داخل إطار الصورة. كلما ملأت الصفحة جزءاً أكبر من الارتفاع زادت الدقة. عند 40 في المئة: ${nuqtaAr(K(40).ppp)} في البوصة و${K(40).px} بكسل لحرف بحجم ثماني نقاط. عند 70 في المئة: ${nuqtaAr(K(70).ppp)} و${K(70).px} بكسل. عند 90 في المئة: ${nuqtaAr(K(90).ppp)} و${K(90).px} بكسل. عند 100 في المئة: ${nuqtaAr(K(100).ppp)} و${K(100).px} بكسل. خط أخضر يبيّن ${PART300} في المئة، وهي النسبة التي نبلغ عندها 300 نقطة في البوصة. وتُظهر العدسة الحرف نفسه مرسوماً بهذا العدد من البكسلات.`,
      vue: 'الصورة', loupe: 'حرف واحد', part: 'الصفحة', box: [['نقطة', 'في البوصة'], ['بكسل', 'لكل حرف'], ['علامة', '300']], oui: 'تحققت', non: 'لم تتحقق', key: ['علامة 300 نقطة في البوصة', 'حافة الصورة'], foot: 'الصورة المهزوزة لها عدد البكسلات نفسه.' },
    controle: { l: 'ar', title: 'ماذا يفعل قبل قبول الصفحة؟', header: 'الصفحات الأربعون نفسها وأربعة تطبيقات · مثال مركّب',
      alt: `مثال مركّب. في الأعلى ثلاث صفحات مطبوعة تبيّن ما يحدث لصفحة مائلة، وصفحة عليها ظل، وصفحة عليها انعكاس. وفي الأسفل ثلاثة أحواض تستقبل الصفحات الأربعين: جيدة من الصورة الأولى، أُعيد تصويرها عند الزبون، مرفوضة في المكتب. الصورة كما هي: ${D2('brute').bonnes} صفحة جيدة و${D2('brute').refusees} صفحة مرفوضة. تحديد الصفحة وتقويمها: ${D2('droite').bonnes} و${D2('droite').refusees}. مع إزالة الظلال: ${D2('ombre').bonnes} و${D2('ombre').refusees}. مع رفض الصفحة المهزوزة أو التي عليها انعكاس: تبقى ${D2('refus').bonnes} صفحة جيدة من الصورة الأولى، ويُعاد تصوير ${D2('refus').reprises} صفحة، وتُرفض صفحتان في المكتب.`,
      nom: DN.ar, cas: ['مائلة', 'ظل', 'انعكاس'], bacs: ['جيدة', 'أُعيد تصويرها', 'مرفوضة'], box: [['جيدة من', 'الصورة الأولى'], ['أُعيد تصويرها', 'عند الزبون'], ['مرفوضة', 'في المكتب']], key: ['جيدة', 'أُعيد تصويرها', 'مرفوضة'], foot: 'الاختيار الأخير ينقل اكتشاف العيب إلى طاولة الزبون.' },
    couleurs: { l: 'ar', title: 'ماذا نفقد حين نخفّف الحجم؟', header: 'ملف PDF من 12 صفحة وتسع علامات · مثال مركّب',
      alt: `مثال مركّب. اثنتا عشرة صفحة مطبوعة، تسع منها تحمل علامة: ختم أزرق، وتأشيرة بالقلم، وتظليل أصفر، وملاحظة بقلم الرصاص، ورقم أحمر، وتظليل باهت، وحبر أخضر، وختم التاريخ، وتوقيع باهت. عدسة تحيط بالعلامة التي ما زالت ظاهرة، ودائرة منقّطة فيها علامة خطأ تحل محل العلامة المفقودة. وإناء مدرّج يعطي الحجم. كل الصفحات بالألوان: ${dec('ar', M3('couleur').mo)} ميغابايت و${alamaAr(M3('couleur').vues)}. بالرمادي: ${dec('ar', M3('gris').mo)} ميغابايت و${alamaAr(M3('gris').vues)}. بالأبيض والأسود: ${dec('ar', M3('noir').mo)} ميغابايت و${alamaAr(M3('noir').vues)}. صفحة بصفحة: ${dec('ar', M3('page').mo)} ميغابايت و${alamaAr(M3('page').vues)}، لأن التطبيق عدّ صفحة التظليل الباهت صفحة بلا ألوان.`,
      nom: MN.ar, marques: { tampon: ['ختم', 'أزرق'], paraphe: ['تأشيرة', 'بالقلم'], jaune: ['تظليل', 'أصفر'], crayon: ['ملاحظة', 'بالرصاص'], numero: ['رقم', 'أحمر'], pale: ['تظليل', 'باهت'], vert: ['حبر', 'أخضر'], date: ['ختم', 'التاريخ'], signature: ['توقيع', 'باهت'], '': ['نص', 'فقط'] }, mo: 'ميغابايت', box: [['ميغابايت', 'لكل الصفحات'], ['علامات', 'ظاهرة'], ['صفحات', 'بالألوان']], sur: ' / ', key: ['علامة ظاهرة', 'علامة مفقودة'], foot: 'أحجام مركّبة: قِس أوراقك أنت.' },
    classement: { l: 'ar', title: 'كيف نجد الوثيقة من جديد؟', header: '600 وثيقة مصوّرة و12 سؤالاً من المكتب · مثال مركّب',
      alt: `مثال مركّب. رفّ من علب ورق التصوير تتغيّر بطاقاتها حسب طريقة تسمية ملفات PDF. وتحته اثنتا عشرة بطاقة عليها أسئلة المكتب، وبجانب كل سؤال صفحة واضحة حين يأتي الجواب فوراً، أو عدسة فوق كومة حين يجب فتح عدة ملفات PDF، أو حوض فارغ حين لا نجد شيئاً. الاسم «Scan 14»: فوراً ${sualAr(Q('scan').vite)}، وبعد فتح عدة ملفات PDF ${sualAr(Q('scan').plusieurs)}، وبلا جواب ${sualAr(Q('scan').rien)}. التاريخ وحده: ${sualAr(Q('date').vite)}، ثم ${sualAr(Q('date').plusieurs)}، ثم ${sualAr(Q('date').rien)}. اسم مكتوب باليد: ${sualAr(Q('nom').vite)}، ثم ${sualAr(Q('nom').plusieurs)}، ثم ${sualAr(Q('nom').rien)}. ملف الزبون يضيفه التطبيق: ${sualAr(Q('dossier').vite)}، ثم ${sualAr(Q('dossier').plusieurs)}، ثم ${sualAr(Q('dossier').rien)}.`,
      nom: NN.ar, piece: ['العقد، ص 1', 'العقد، ص 2', 'العقد، ص 3', 'وصل التسليم'], q: [['ظهر ورقة العقد،', 'الزبون حداد'], ['كل أوراق', 'الزبون مزيان'], ['كل ما صُوّر يوم', '3 ديسمبر'], ['العقد في ملف', 'الزبون 0187'], ['وصل التسليم ليوم', '3 ديسمبر'], ['الزبون بلقاسم،', 'كُتب «بلقاسيم»'], ['ملفات الزبائن', 'التي ينقصها العقد'], ['آخر صفحة من العقد،', 'الزبون زياني'], ['كل أوراق', 'الزبون زياني'], ['الشهادة المصوّرة يوم', '8 ديسمبر'], ['الملاحظة بالرصاص،', 'الزبون حداد'], ['كل ما صُوّر يوم', '8 ديسمبر']], box: [['وُجد الجواب', 'فوراً'], ['بعد فتح', 'عدة ملفات PDF'], ['بلا', 'جواب']], key: ['فوراً', 'عدة ملفات PDF', 'بلا جواب'], foot: 'أكثر من 30 ملف PDF يجب فتحها: نعدّه بلا جواب.' },
    envoi: { l: 'ar', title: 'ماذا نفحص قبل «إرسال»؟', header: '24 عيباً وخمسة فحوص · مثال مركّب',
      alt: `مثال مركّب. أربع وعشرون صفحة مطبوعة فيها عيب، مرتّبة حسب نوع العيب: خمس مرات تنقص ورقة، وست مرات لم يُصوَّر ظهر مطبوع، وأربع مرات صفحة مهزوزة، وثلاث مرات حافة مقطوعة أو إصبع على الصفحة، وثلاث مرات ملف زبون خاطئ، وثلاث مرات عيب لا يراه أي فحص. الفحص المختار ينقل صفحاته إلى حوض طاولة الزبون، وإلا وصلت إلى حوض المكتب. مع عدد الصفحات وحده: ${aybAr(UN.ici)} أُوقفت عند الزبون و${aybAr(UN.bureau)} اكتُشفت في المكتب. ومع الفحوص الخمسة: ${aybAr(TOUS.ici)} ثم ${aybAr(TOUS.bureau)}.`,
      nom: VN.ar, lieux: ['عند الزبون', 'في المكتب'], box: [['الفحوص', 'المختارة'], ['أُوقفت', 'عند الزبون'], ['اكتُشفت', 'في المكتب']], sur: ' / ', key: ['فحص مختار', 'غير مختار'], foot: 'لا يرى أي فحص نسخة خاطئة من العقد.' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };

// ── lists for the captions ────────────────────────────────────────────────
const co = (l) => (l === 'fr' ? ' :' : ':'); const pv = (l) => (l === 'ar' ? '؛ ' : '; ');
export const listCadre = (l) => span(CA.min, CA.max, CA.step).map((p) => `${p}${co(l)} ${cadre(p).ppp}/${cadre(p).px}`).join(pv(l));
export const listControle = (l) => DESSEINS.map((k) => { const q = dessein(k); return `${DN[l][k]}${co(l)} ${q.bonnes}/${q.reprises}/${q.refusees}`; }).join(pv(l));
export const listCouleurs = (l) => MODES.map((k) => { const q = mode(k); return `${MN[l][k]}${co(l)} ${dec(l, q.mo)}/${q.vues}`; }).join(pv(l));
export const listClassement = (l) => NOMS.map((k) => { const q = nommer(k); return `${NN[l][k]}${co(l)} ${q.vite}/${q.plusieurs}/${q.rien}`; }).join(pv(l));
export const listEnvoi = (l) => [...VERIFS, 'aucun'].map((k) => `${VN[l][k]}${co(l)} ${DEFAUTS[k]}`).join(l === 'ar' ? '، ' : ', ');
