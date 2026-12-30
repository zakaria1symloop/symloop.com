// Data, arithmetic and words of the figures of herbier-botaniste.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. Everything is constructed: the 100 field photos, the 40 plants, the 600 photos, the day of 30 photos, the 24 surprises. The
// tables show a mechanism; they measure no real application, no real farm and no product.
// The figures, the sentences under them, the captions, the page and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const melange = (L, q) => { const A = [...L]; for (let i = A.length - 1; i > 0; i -= 1) { const j = Math.floor(q() * (i + 1)); [A[i], A[j]] = [A[j], A[i]]; } return A; };

// ── 1. from which score does it dare to answer? 100 field photos ──────────
// one line per band of scores: b = right name, f = wrong name, plant of the list, h = photo of something outside the list (always a wrong name)
const TABLE1 = {
  b: [38, 43, 47, 51, 52, 55, 57, 58, 61, 62, 64, 65, 66, 68, 69, 70, 71, 73, 74, 75, 76, 77, 78, 79, 79, 80, 81, 81, 82, 83, 84, 84, 85, 86, 86, 87, 88, 88, 89, 89, 90, 90, 91, 91, 92, 92, 92, 93, 93, 93, 94, 94, 94, 95, 95, 95, 96, 96, 96, 97, 97, 98, 98, 99],
  f: [34, 41, 46, 52, 55, 58, 60, 64, 67, 72, 75, 78, 81, 86, 92, 95],
  h: [29, 37, 45, 50, 54, 59, 61, 63, 66, 69, 71, 74, 77, 80, 82, 85, 88, 91, 93, 96],
};
export const PHOTOS1 = Object.entries(TABLE1).flatMap(([k, L]) => L.map((s) => ({ k, s }))).sort((a, b) => a.s - b.s || a.k.localeCompare(b.k));
export const SEUILS = [0, 50, 60, 70, 80, 90, 95]; export const SE = { min: 1, max: 7, step: 1, def: 5 }; export const SCENE = 91;
export const seuil = (v) => { const s = SEUILS[v - 1]; const L = PHOTOS1.filter((p) => p.s >= s); const bons = L.filter((p) => p.k === 'b').length; return { v, s, bons, faux: L.length - bons, tait: PHOTOS1.length - L.length }; };
// among the answers of one band of scores, how many were right?
export const TRANCHES = [[50, 59], [60, 69], [70, 79], [80, 89], [90, 99]];
export const tranche = ([a, b]) => { const L = PHOTOS1.filter((p) => p.s >= a && p.s <= b); return { a, b, n: L.length, bons: L.filter((p) => p.k === 'b').length }; };

// ── 2. what do we photograph? 40 plants of the list, four habits ──────────
// one letter per plant, always in the same order: b = right name, f = wrong name, r = photo to take again
export const HABITUDES = ['loin', 'ciel', 'plat', 'trois']; export const HAB_DEF = 'plat';
export const TABLE2 = {
  loin: 'bfrffbfrbffbrffbfbrffbrfbffrbfbrffbrfbbf',
  ciel: 'bbrfbbfrbfbbrfbbfbrfbbrfbfbrbbbrfbrrfbbf',
  plat: 'bbbfbbbrbbbbrfbbbbrbbbbfbfbbbbbrfbbrbbbf',
  trois: 'bbbbbbbrbbbbbfbbbbbbbbrfbfbbbbbbbbbrbbbf',
};
const combien = (s, k) => [...s].filter((x) => x === k).length;
export const habitude = (k) => ({ k, bons: combien(TABLE2[k], 'b'), faux: combien(TABLE2[k], 'f'), refaire: combien(TABLE2[k], 'r') });

// ── 3. how was it tested? 6 farms, 20 plants per farm, 5 photos per plant ─
export const FERMES = 6; export const PAR_FERME = 20; export const PAR_PLANTE = 5; export const NTEST = 100;
// one constructed rule: each photo has a difficulty from 0 to 99; the photo gets its right name when the difficulty is under the bar that matches
// what the model has already seen: the plant itself, else the farm, else only the month, else nothing of the three
export const BARRE = { plante: 97, ferme: 86, mois: 71, rien: 63 };
const DIFF = (() => { const q = rnd(1871); return span(0, 7).flatMap((f) => { const D = f < FERMES ? melange(span(0, 99), q) : span(0, 99).map(() => Math.floor(q() * 100)); return D.map((d, i) => ({ f, p: f * PAR_FERME + Math.floor(i / PAR_PLANTE), d })); }); })();
export const COLLECTION = DIFF.filter((x) => x.f < FERMES);
export const DECOUPES = ['hasard', 'plantes', 'fermes', 'nouvelle']; export const DEC_DEF = 'hasard';
const TESTS = (() => { const q = rnd(461); const tout = melange(COLLECTION, q).slice(0, NTEST); const pl = new Set(melange(span(0, FERMES * PAR_FERME - 1), q).slice(0, NTEST / PAR_PLANTE)); return { hasard: tout, plantes: COLLECTION.filter((x) => pl.has(x.p)), fermes: COLLECTION.filter((x) => x.f === FERMES - 1), nouvelle: DIFF.filter((x) => x.f === FERMES) }; })();
const juste = (T, A, mois) => { const P = new Set(A.map((x) => x.p)); const F = new Set(A.map((x) => x.f)); return T.filter((x) => x.d < (P.has(x.p) ? BARRE.plante : F.has(x.f) ? BARRE.ferme : mois ? BARRE.mois : BARRE.rien)).length; };
export const RENCONTRE = juste(DIFF.filter((x) => x.f === FERMES + 1), COLLECTION, false);
export const decoupe = (k) => { const T = TESTS[k]; const S = new Set(T); const A = COLLECTION.filter((x) => !S.has(x)); const a = new Set(A.map((x) => x.p)); const t = new Set(T.map((x) => x.p)); const annonce = juste(T, A, k !== 'nouvelle'); return { k, apprises: a, testees: t, photosA: A.length, photosT: T.length, communes: [...t].filter((p) => a.has(p)).length, connues: T.filter((x) => a.has(x.p)).length, annonce, rencontre: RENCONTRE, ecart: annonce - RENCONTRE }; };

// ── 4. where is the photo analysed? a day of 30 photos ────────────────────
// r = network at that moment, - = no network; d = the model of the phone is not sure of its answer
export const JOUR = 'r r r rd r - - -d - r r rd r r - - -d - - r rd r r rd r rd r -d -d r'.split(' ').map((x, i) => ({ i, reseau: x[0] === 'r', doute: x.endsWith('d') }));
export const MO = 0.4; export const LIEUX = ['serveur', 'telephone', 'deux', 'doute']; export const LIEU_DEF = 'doute';
const PART = { serveur: () => true, telephone: () => false, deux: (p) => p.reseau, doute: (p) => p.doute };
export const lieu = (k) => { const E = JOUR.filter(PART[k]); const attend = k === 'serveur' || k === 'doute' ? E.filter((p) => !p.reseau) : []; return { k, place: JOUR.length - attend.length, attente: attend.length, mo: Math.round(E.length * MO * 10) / 10, sorties: E.length, tel: k === 'serveur' ? [] : JOUR.filter((p) => k !== 'doute' || !p.doute).map((p) => p.i), route: attend.map((p) => p.i), serv: E.filter((p) => p.reseau).map((p) => p.i) }; };
export const SANS = JOUR.filter((p) => !p.reseau).length; export const DOUTES = JOUR.filter((p) => p.doute).length;

// ── 5. the answers that are not a plant name: 24 surprising photos ────────
export const REPONSES = ['saine', 'autre', 'objet', 'refaire', 'technicien']; export const REP_DEF = { saine: true };
export const SURPRISES = { saine: 6, autre: 7, objet: 4, refaire: 5, technicien: 2 }; export const NS = Object.values(SURPRISES).reduce((a, b) => a + b, 0);
export const reponses = (st) => { const L = REPONSES.filter((k) => st[k]); const ok = L.reduce((a, k) => a + SURPRISES[k], 0); return { n: L.length, L, ok, faux: NS - ok }; };
export const ETATS5 = span(0, 31).map((b) => Object.fromEntries(REPONSES.map((k, i) => [k, !!((b >> i) & 1)])));

// ── text only ─────────────────────────────────────────────────────────────
export const DOUBLE = { photos: 60, desaccords: 9 };

// ── words: shared tools ───────────────────────────────────────────────────
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the form of the noun that follows the last two digits
const cnt = (n, none, one, two, few, many, hund, w) => { const r = n % 100; return n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${r >= 3 && r <= 10 ? few : r >= 11 ? many : hund}`; };
export const suraAr = (n) => cnt(n, 'لا شيء', 'صورة واحدة', 'صورتان', 'صور', 'صورة', 'صورة', arF);
export const nabtaAr = (n) => cnt(n, 'لا شيء', 'نبتة واحدة', 'نبتتان', 'نباتات', 'نبتة', 'نبتة', arF);
export const ismAr = (n) => cnt(n, 'لا شيء', 'اسم واحد', 'اسمان', 'أسماء', 'اسماً', 'اسم', arM);
export const jawabAr = (n) => cnt(n, 'لا شيء', 'جواب واحد', 'جوابان', 'أجوبة', 'جواباً', 'جواب', arM);
export const nuqtaAr = (n) => cnt(n, 'لا شيء', 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة', 'نقطة', arF);
export const marraAr = (n) => cnt(n, 'ولا مرة', 'مرة واحدة', 'مرتان', 'مرات', 'مرة', 'مرة', arF);
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
export const dec = (l, n) => { const t = n.toFixed(1); return l === 'fr' ? t.replace('.', ',') : t; };
const mega = (l, n) => (n ? dec(l, n) : '0');

// ── words: reader controls ────────────────────────────────────────────────
export const seuilNom = (l, v) => { const s = SEUILS[v - 1]; return l === 'fr' ? (s ? `Seuil ${s} %` : 'Sans seuil') : l === 'en' ? (s ? `Threshold ${s}%` : 'No threshold') : s ? `العتبة ${s} في المئة` : 'بدون عتبة'; };
const seSay = (l) => (v) => { const q = seuil(v);
  if (l === 'fr') return `${seuilNom(l, v)} : ${q.bons} bons noms affichés, ${q.faux} noms faux affichés, ${q.tait || 'aucun'} « je ne sais pas ». Total : ${PHOTOS1.length} photos. ${EX.fr}`;
  if (l === 'en') return `${seuilNom(l, v)}: ${q.bons} right names shown, ${q.faux} wrong names shown, ${q.tait || 'no'} “I do not know”. Total: ${PHOTOS1.length} photos. ${EX.en}`;
  return `${seuilNom(l, v)}. الأسماء الصحيحة المعروضة: ${ismAr(q.bons)}. الأسماء الخاطئة المعروضة: ${ismAr(q.faux)}. الجواب «لا أعرف»: ${marraAr(q.tait)}. المجموع: 100 صورة. ${EX.ar}`; };
export const HN = {
  fr: { loin: 'La plante entière, à deux mètres', ciel: 'Une feuille en main, face au ciel', plat: 'Une feuille à plat, de près, à l’ombre', trois: 'Trois photos : feuille, dessous, plante' },
  en: { loin: 'The whole plant, from two metres', ciel: 'One leaf in the hand, against the sky', plat: 'One leaf laid flat, close, in the shade', trois: 'Three photos: leaf, underside, plant' },
  ar: { loin: 'النبتة كاملة من بعد مترين', ciel: 'ورقة في اليد أمام السماء', plat: 'ورقة مبسوطة عن قرب في الظل', trois: 'ثلاث صور: الورقة وظهرها والنبتة' },
};
const haSay = (l) => (k) => { const q = habitude(k);
  if (l === 'fr') return `${HN.fr[k]}. Bons noms : ${q.bons} sur 40 plantes ; noms faux : ${q.faux} ; photos à refaire : ${q.refaire}. ${EX.fr}`;
  if (l === 'en') return `${HN.en[k]}. Right names: ${q.bons} out of 40 plants; wrong names: ${q.faux}; photos to retake: ${q.refaire}. ${EX.en}`;
  return `${HN.ar[k]}. من أصل 40 نبتة، الأسماء الصحيحة: ${ismAr(q.bons)}. الأسماء الخاطئة: ${ismAr(q.faux)}. صور يجب إعادتها: ${suraAr(q.refaire)}. ${EX.ar}`; };
export const TN = {
  fr: { hasard: 'Photos tirées au hasard', plantes: 'Plantes gardées entières', fermes: 'Une ferme mise à part', nouvelle: 'Nouvelle ferme, autre mois' },
  en: { hasard: 'Photos drawn at random', plantes: 'Whole plants kept together', fermes: 'One farm kept apart', nouvelle: 'New farm, another month' },
  ar: { hasard: 'صور مسحوبة عشوائياً', plantes: 'كل نبتة في جهة واحدة', fermes: 'مزرعة معزولة كاملة', nouvelle: 'مزرعة جديدة في شهر آخر' },
};
const teSay = (l) => (k) => { const q = decoupe(k);
  if (l === 'fr') return `${TN.fr[k]} : le test annonce ${q.annonce} bonnes réponses sur 100. Sur une ferme jamais vue, ensuite : ${q.rencontre} sur 100. Écart : ${q.ecart} ${s2(l, q.ecart, 'point', 'points')}. Plantes présentes des deux côtés : ${q.communes} sur 120. ${EX.fr}`;
  if (l === 'en') return `${TN.en[k]}: the test shows ${q.annonce} right answers out of 100. Later, on a farm never seen before: ${q.rencontre} out of 100. Gap: ${q.ecart} ${s2(l, q.ecart, 'point', 'points')}. Plants present on both sides: ${q.communes} out of 120. ${EX.en}`;
  return `${TN.ar[k]}. نتيجة الاختبار: ${q.annonce} جواباً صحيحاً من 100. النتيجة بعد ذلك في مزرعة لم يرها التطبيق: ${q.rencontre} من 100. الفارق: ${nuqtaAr(q.ecart)}. نباتات موجودة في الجهتين من أصل 120: ${nabtaAr(q.communes)}. ${EX.ar}`; };
export const LN = {
  fr: { serveur: 'Sur un serveur seulement', telephone: 'Sur le téléphone seulement', deux: 'Téléphone, puis serveur si réseau', doute: 'Téléphone, et les doutes au serveur' },
  en: { serveur: 'On a server only', telephone: 'On the phone only', deux: 'Phone, then server if online', doute: 'Phone, and doubts to the server' },
  ar: { serveur: 'على خادم فقط', telephone: 'على الهاتف فقط', deux: 'الهاتف ثم الخادم إن وُجدت الشبكة', doute: 'الهاتف، والصور المشكوك فيها إلى الخادم' },
};
const liSay = (l) => (k) => { const q = lieu(k); const m = mega(l, q.mo);
  if (l === 'fr') return `${LN.fr[k]}. Sur 30 photos : ${q.place} réponses sur place, ${q.attente || 'aucune'} en attente du réseau, ${m} Mo envoyés, ${q.sorties || 'aucune'} ${s2(l, q.sorties, 'photo sortie', 'photos sorties')} du téléphone. ${EX.fr}`;
  if (l === 'en') return `${LN.en[k]}. Out of 30 photos: ${q.place} answers given in the field, ${q.attente || 'none'} waiting for the network, ${m} MB sent, ${q.sorties || 'no'} ${q.sorties === 1 ? 'photo leaves' : q.sorties ? 'photos leave' : 'photo leaves'} the phone. ${EX.en}`;
  return `${LN.ar[k]}. من أصل 30 صورة، أجوبة فورية في الحقل: ${jawabAr(q.place)}. أجوبة تنتظر الشبكة: ${jawabAr(q.attente)}. الحجم المرسل: ${q.mo ? `${m} ميغابايت` : 'لا شيء'}. صور تغادر الهاتف: ${suraAr(q.sorties)}. ${EX.ar}`; };
export const RN = {
  fr: { saine: 'Feuille saine', autre: 'Autre plante', objet: 'Pas une plante', refaire: 'Photo à refaire', technicien: 'À montrer au technicien' },
  en: { saine: 'Healthy leaf', autre: 'Another plant', objet: 'Not a plant', refaire: 'Photo to retake', technicien: 'Show to the technician' },
  ar: { saine: 'ورقة سليمة', autre: 'نبتة أخرى', objet: 'ليست نبتة', refaire: 'صورة يجب إعادتها', technicien: 'تُعرض على التقني' },
};
const bas = (s) => s[0].toLowerCase() + s.slice(1);
const reSay = (l) => (st) => { const q = reponses(st); const L = q.L.map((k) => (l === 'ar' ? RN.ar[k] : bas(RN[l][k])));
  if (l === 'fr') return `${q.n ? `Réponses ajoutées (${q.n} sur 5) : ${L.join(', ')}.` : 'Aucune réponse ajoutée (0 sur 5).'} Sur ${NS} photos surprenantes, noms faux : ${q.faux} ; photos bien classées : ${q.ok}. ${EX.fr}`;
  if (l === 'en') return `${q.n ? `Answers added (${q.n} of 5): ${L.join(', ')}.` : 'No answer added (0 of 5).'} Out of ${NS} surprising photos, wrong names: ${q.faux}; photos rightly sorted: ${q.ok}. ${EX.en}`;
  return `${q.n ? `الأجوبة المضافة: ${L.join('، ')}. عددها من أصل خمسة: ${jawabAr(q.n)}.` : 'لم يُضف أي جواب من الخمسة.'} من أصل ${NS} صورة مفاجئة، الأسماء الخاطئة: ${ismAr(q.faux)}. الصور المصنّفة تصنيفاً صحيحاً: ${suraAr(q.ok)}. ${EX.ar}`; };
const C = {
  fr: { seuil: { label: 'Répondre à partir de', format: (v) => `${SEUILS[v - 1]} %`, say: seSay('fr') }, photo: { label: 'On photographie', options: HN.fr, say: haSay('fr') }, test: { label: 'On met à part', options: TN.fr, say: teSay('fr') }, lieu: { label: 'La photo est analysée', options: LN.fr, say: liSay('fr') }, liste: { label: 'Réponses ajoutées', options: RN.fr, say: reSay('fr') } },
  en: { seuil: { label: 'Answer from', format: (v) => `${SEUILS[v - 1]}%`, say: seSay('en') }, photo: { label: 'We photograph', options: HN.en, say: haSay('en') }, test: { label: 'We set aside', options: TN.en, say: teSay('en') }, lieu: { label: 'The photo is analysed', options: LN.en, say: liSay('en') }, liste: { label: 'Answers added', options: RN.en, say: reSay('en') } },
  ar: { seuil: { label: 'نجيب ابتداءً من', format: (v) => `${SEUILS[v - 1]}%`, say: seSay('ar') }, photo: { label: 'نصوّر', options: HN.ar, say: haSay('ar') }, test: { label: 'نعزل للاختبار', options: TN.ar, say: teSay('ar') }, lieu: { label: 'تُحلَّل الصورة', options: LN.ar, say: liSay('ar') }, liste: { label: 'الأجوبة المضافة', options: RN.ar, say: reSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const S = seuil; const H = habitude; const T = decoupe; const U = lieu; const VU = REPONSES.map((k) => SURPRISES[k]);
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'reconnaissance', 'plante'], titleSize: 72, subtitle: ['Elle donne un nom,', 'même sans savoir.'], nom: 'Vigne', score: '91 %' },
    seuil: { l: 'fr', title: 'À partir de quel score répondre ?', header: 'Cent photos prises aux champs, dont 20 hors de la liste · exemple construit',
      alt: `Exemple construit, dessiné comme un tiroir d’herbier où cent petites planches sont rangées du score le plus faible au plus élevé. Un bon nom est une étiquette remplie avec sa feuille collée par une bande ; un nom faux est une étiquette de travers, marquée d’une croix ; « je ne sais pas » est une étiquette vide. Sans seuil : ${S(1).bons} bons noms et ${S(1).faux} noms faux. Seuil 80 % : ${S(5).bons} bons noms, ${S(5).faux} noms faux, ${S(5).tait} « je ne sais pas ». Seuil 95 % : ${S(7).bons} bons noms, ${S(7).faux} noms faux, ${S(7).tait} « je ne sais pas ». La photo de la scène, notée 91 %, est entourée d’un tampon : elle reste affichée jusqu’au seuil 90 %.`,
      bas: 'score faible', haut: 'score élevé', box: [['Bons noms', 'affichés'], ['Noms faux', 'affichés'], ['Je ne', 'sais pas']], key: ['bon nom', 'nom faux', 'je ne sais pas', 'photo de la scène'], foot: 'Le seuil ne change pas le modèle : il change qui travaille.' },
    photo: { l: 'fr', title: 'Que photographie-t-on ?', header: 'Quarante plantes de la liste, quatre habitudes · exemple construit',
      alt: `Exemple construit. À gauche, un tirage photo montre le même plant de tomate comme chaque habitude le voit. À droite, quarante petites planches donnent le résultat : étiquette remplie pour un bon nom, étiquette de travers avec une croix pour un nom faux, planche retournée pour une photo à refaire. La plante entière à deux mètres : ${H('loin').bons} bons noms, ${H('loin').faux} noms faux, ${H('loin').refaire} photos à refaire. Une feuille en main face au ciel : ${H('ciel').bons}, ${H('ciel').faux} et ${H('ciel').refaire}. Une feuille à plat, de près, à l’ombre : ${H('plat').bons}, ${H('plat').faux} et ${H('plat').refaire}. Trois photos : ${H('trois').bons}, ${H('trois').faux} et ${H('trois').refaire}.`,
      nom: HN.fr, vu: 'Ce que la photo voit', les: 'Les 40 plantes', box: [['Bons', 'noms'], ['Noms', 'faux'], ['Photos', 'à refaire']], key: ['bon nom', 'nom faux', 'photo à refaire'], foot: 'À mesurer avec vos propres plantes.' },
    test: { l: 'fr', title: 'Comment l’a-t-on testée ?', header: 'Six fermes, 120 plantes, 600 photos, quatre tests · exemple construit',
      alt: `Exemple construit. Deux chemises d’herbier en toile, l’une pour l’apprentissage, l’autre pour le test. Chaque lettre est une ferme de vingt plantes. Une plante présente dans les deux chemises est entourée d’un tampon. Photos tirées au hasard : le test annonce ${T('hasard').annonce} sur 100, avec ${T('hasard').communes} plantes des deux côtés. Plantes gardées entières : ${T('plantes').annonce} sur 100. Une ferme mise à part : ${T('fermes').annonce} sur 100. Une nouvelle ferme, un autre mois : ${T('nouvelle').annonce} sur 100. Ensuite, sur une ferme jamais vue, le résultat est toujours de ${RENCONTRE} sur 100 : l’application livrée est la même.`,
      nom: TN.fr, dossiers: ['Apprentissage', 'Test'], neuve: ['nouvelle', 'ferme'], photos: 'photos', box: [['Annoncé', 'par le test'], ['Rencontré', 'ensuite'], ['Écart,', 'en points'], ['Plantes des', 'deux côtés']], key: ['plante d’un seul côté', 'des deux côtés', 'absente'], foot: 'Une lettre : une ferme de 20 plantes, 5 photos chacune.' },
    lieu: { l: 'fr', title: 'Où la photo est-elle analysée ?', header: 'Une journée de 30 photos, 11 prises sans réseau · exemple construit',
      alt: `Exemple construit. En haut, les trente photos de la journée ; ${SANS} ont été prises sans réseau et ${DOUTES} donnent une réponse pas sûre. En bas, trois rangements d’herbier : la réponse du téléphone, les photos en attente du réseau, le serveur. Sur un serveur seulement : ${U('serveur').place} réponses sur place, ${U('serveur').attente} en attente, ${dec('fr', U('serveur').mo)} Mo envoyés. Sur le téléphone seulement : ${U('telephone').place} réponses, rien d’envoyé. Téléphone, puis serveur si le réseau est là : ${U('deux').place} réponses, ${dec('fr', U('deux').mo)} Mo. Téléphone, et seulement les doutes au serveur : ${U('doute').place} réponses, ${U('doute').attente} en attente, ${dec('fr', U('doute').mo)} Mo et ${U('doute').sorties} photos sorties.`,
      nom: LN.fr, jour: 'Les 30 photos, dans l’ordre de la journée', zones: ['Téléphone', 'En attente', 'Serveur'], box: [['Réponses', 'sur place'], ['En attente', 'du réseau'], ['Mo', 'envoyés'], ['Photos', 'sorties']], key: ['avec réseau', 'sans réseau', 'réponse pas sûre'], foot: '0,4 Mo par photo : une hypothèse, à mesurer.' },
    liste: { l: 'fr', title: 'Les réponses qui ne sont pas un nom', header: 'Vingt-quatre photos surprenantes, cinq réponses · exemple construit',
      alt: `Exemple construit. Un plateau de ${NS} planches d’herbier surprenantes, rangées en cinq groupes : ${VU[0]} feuilles saines, par exemple poussiéreuses, mouillées ou déchirées ; ${VU[1]} feuilles d’autres plantes, dont celle de la scène ; ${VU[2]} photos où il n’y a pas de plante ; ${VU[3]} photos à refaire ; ${VU[4]} feuilles à montrer au technicien. Sans ces réponses dans la liste, chaque planche porte une étiquette de travers avec une croix. Une réponse ajoutée remplit les étiquettes de son groupe et colle les bandes. Avec « feuille saine » seule : ${reponses(REP_DEF).ok} photos bien classées et ${reponses(REP_DEF).faux} noms faux. Avec les cinq : ${NS} bien classées.`,
      nom: RN.fr, box: [['Réponses', 'ajoutées'], ['Noms', 'faux'], ['Photos', 'bien classées']], sur: ' / ', key: ['bien classée', 'nom faux'], foot: 'Chaque réponse a besoin de ses propres photos.' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Plant', 'identifier', 'app'], titleSize: 88, subtitle: ['It gives a name,', 'even without knowing.'], nom: 'Vine', score: '91%' },
    seuil: { l: 'en', title: 'From which score should it answer?', header: 'A hundred photos from the field, 20 outside the list · constructed example',
      alt: `Constructed example, drawn as a herbarium drawer where a hundred small sheets are arranged from the lowest score to the highest. A right name is a label filled in, with its leaf held by a strip; a wrong name is a label pinned askew and marked with a cross; “I do not know” is an empty label. No threshold: ${S(1).bons} right names and ${S(1).faux} wrong names. Threshold 80%: ${S(5).bons} right names, ${S(5).faux} wrong names, ${S(5).tait} “I do not know”. Threshold 95%: ${S(7).bons} right names, ${S(7).faux} wrong names, ${S(7).tait} “I do not know”. The photo of the scene, with a score of 91%, is circled by a stamp: it stays on show up to the 90% threshold.`,
      bas: 'low score', haut: 'high score', box: [['Right names', 'shown'], ['Wrong names', 'shown'], ['I do not', 'know']], key: ['right name', 'wrong name', 'I do not know', 'photo of the scene'], foot: 'The threshold changes who does the work, not the model.' },
    photo: { l: 'en', title: 'What do we photograph?', header: 'Forty plants from the list, four habits · constructed example',
      alt: `Constructed example. On the left, a photo print shows the same tomato plant as each habit sees it. On the right, forty small sheets give the result: a label filled in for a right name, a label askew with a cross for a wrong name, a sheet turned over for a photo to retake. The whole plant from two metres: ${H('loin').bons} right names, ${H('loin').faux} wrong names, ${H('loin').refaire} photos to retake. One leaf in the hand against the sky: ${H('ciel').bons}, ${H('ciel').faux} and ${H('ciel').refaire}. One leaf laid flat, close, in the shade: ${H('plat').bons}, ${H('plat').faux} and ${H('plat').refaire}. Three photos: ${H('trois').bons}, ${H('trois').faux} and ${H('trois').refaire}.`,
      nom: HN.en, vu: 'What the photo sees', les: 'The 40 plants', box: [['Right', 'names'], ['Wrong', 'names'], ['Photos', 'to retake']], key: ['right name', 'wrong name', 'photo to retake'], foot: 'To be measured with your own plants.' },
    test: { l: 'en', title: 'How was it tested?', header: 'Six farms, 120 plants, 600 photos, four tests · constructed example',
      alt: `Constructed example. Two cloth herbarium folders, one for training, the other for the test. Each letter is a farm with twenty plants. A plant present in both folders is circled by a stamp. Photos drawn at random: the test shows ${T('hasard').annonce} out of 100, with ${T('hasard').communes} plants on both sides. Whole plants kept together: ${T('plantes').annonce} out of 100. One farm kept apart: ${T('fermes').annonce} out of 100. A new farm in another month: ${T('nouvelle').annonce} out of 100. Later, on a farm never seen before, the result is always ${RENCONTRE} out of 100: the delivered app is the same.`,
      nom: TN.en, dossiers: ['Training', 'Test'], neuve: ['new', 'farm'], photos: 'photos', box: [['Shown by', 'the test'], ['Found', 'later'], ['Gap,', 'in points'], ['Plants on', 'both sides']], key: ['plant on one side only', 'on both sides', 'absent'], foot: 'One letter: one farm of 20 plants, 5 photos each.' },
    lieu: { l: 'en', title: 'Where is the photo analysed?', header: 'A day of 30 photos, 11 taken offline · constructed example',
      alt: `Constructed example. At the top, the thirty photos of the day; ${SANS} were taken offline and ${DOUTES} give an answer that is not certain. Below, three pieces of herbarium furniture: the answer from the phone, the photos waiting for the network, the server. On a server only: ${U('serveur').place} answers in the field, ${U('serveur').attente} waiting, ${dec('en', U('serveur').mo)} MB sent. On the phone only: ${U('telephone').place} answers, nothing sent. Phone, then server if online: ${U('deux').place} answers, ${dec('en', U('deux').mo)} MB. Phone, and only the doubts to the server: ${U('doute').place} answers, ${U('doute').attente} waiting, ${dec('en', U('doute').mo)} MB and ${U('doute').sorties} photos leaving the phone.`,
      nom: LN.en, jour: 'The 30 photos, in the order of the day', zones: ['Phone', 'Waiting', 'Server'], box: [['Answers', 'in the field'], ['Waiting for', 'the network'], ['MB', 'sent'], ['Photos', 'leaving']], key: ['online', 'offline', 'answer not certain'], foot: '0.4 MB per photo: an assumption, to be measured.' },
    liste: { l: 'en', title: 'The answers that are not a name', header: 'Twenty-four surprising photos, five answers · constructed example',
      alt: `Constructed example. A tray of ${NS} surprising herbarium sheets, arranged in five groups: ${VU[0]} healthy leaves, for example dusty, wet or torn; ${VU[1]} leaves of other plants, including the one from the scene; ${VU[2]} photos with no plant in them; ${VU[3]} photos to retake; ${VU[4]} leaves to show to the technician. Without these answers in the list, every sheet carries a label askew with a cross. Adding an answer fills in the labels of its group and glues the strips. With “healthy leaf” alone: ${reponses(REP_DEF).ok} photos rightly sorted and ${reponses(REP_DEF).faux} wrong names. With all five: ${NS} rightly sorted.`,
      nom: RN.en, box: [['Answers', 'added'], ['Wrong', 'names'], ['Photos', 'rightly sorted']], sur: ' / ', key: ['rightly sorted', 'wrong name'], foot: 'Each answer needs photos of its own.' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق التعرف', 'على النباتات'], titleSize: 80, subtitle: ['يعطي اسماً دائماً،', 'حتى حين لا يعرف.'], nom: 'كرمة', score: '91%' },
    seuil: { l: 'ar', title: 'ابتداءً من أي درجة ثقة نجيب؟', header: 'مئة صورة من الحقول، منها 20 خارج القائمة · مثال مركّب',
      alt: `مثال مركّب، مرسوم كدُرج معشبة رُتّبت فيه مئة لوحة صغيرة من أدنى درجة ثقة إلى أعلاها. الاسم الصحيح بطاقة مملوءة وورقة نبات مثبّتة بشريط، والاسم الخاطئ بطاقة مائلة عليها علامة خطأ، و«لا أعرف» بطاقة فارغة. بدون عتبة: ${S(1).bons} اسماً صحيحاً و${S(1).faux} اسماً خاطئاً. العتبة 80 في المئة: ${S(5).bons} اسماً صحيحاً و${S(5).faux} اسماً خاطئاً، والجواب «لا أعرف» ${S(5).tait} مرة. العتبة 95 في المئة: ${S(7).bons} اسماً صحيحاً واسمان خاطئان، والجواب «لا أعرف» ${S(7).tait} مرة. صورة المشهد التي نالت 91 في المئة محاطة بختم، وتبقى معروضة حتى العتبة 90 في المئة.`,
      bas: 'درجة ثقة منخفضة', haut: 'درجة ثقة عالية', box: [['أسماء صحيحة', 'معروضة'], ['أسماء خاطئة', 'معروضة'], ['الجواب:', 'لا أعرف']], key: ['اسم صحيح', 'اسم خاطئ', 'لا أعرف', 'صورة المشهد'], foot: 'العتبة لا تغيّر النموذج، بل تغيّر من يقوم بالعمل.' },
    photo: { l: 'ar', title: 'ماذا نصوّر؟', header: 'أربعون نبتة من القائمة وأربع عادات · مثال مركّب',
      alt: `مثال مركّب. صورة مطبوعة تُظهر نبتة الطماطم نفسها كما تراها كل عادة، وبجانبها أربعون لوحة صغيرة تعطي النتيجة: بطاقة مملوءة للاسم الصحيح، وبطاقة مائلة عليها علامة خطأ للاسم الخاطئ، ولوحة مقلوبة لصورة يجب إعادتها. النبتة كاملة من بعد مترين: ${H('loin').bons} اسماً صحيحاً و${H('loin').faux} اسماً خاطئاً و${suraAr(H('loin').refaire)} للإعادة. ورقة في اليد أمام السماء: ${H('ciel').bons} اسماً صحيحاً و${H('ciel').faux} اسماً خاطئاً و${suraAr(H('ciel').refaire)} للإعادة. ورقة مبسوطة عن قرب في الظل: ${H('plat').bons} اسماً صحيحاً و${ismAr(H('plat').faux)} خاطئة و${suraAr(H('plat').refaire)} للإعادة. ثلاث صور: ${H('trois').bons} اسماً صحيحاً و${ismAr(H('trois').faux)} خاطئة و${suraAr(H('trois').refaire)} للإعادة.`,
      nom: HN.ar, vu: 'ما تراه الصورة', les: 'النباتات الأربعون', box: [['الأسماء', 'الصحيحة'], ['الأسماء', 'الخاطئة'], ['صور يجب', 'إعادتها']], key: ['اسم صحيح', 'اسم خاطئ', 'صورة يجب إعادتها'], foot: 'يجب قياسها بنباتاتك أنت.' },
    test: { l: 'ar', title: 'كيف جرى الاختبار؟', header: 'ست مزارع و120 نبتة و600 صورة وأربعة اختبارات · مثال مركّب',
      alt: `مثال مركّب. ملفّان من القماش لمعشبة، الأول للتعلّم والثاني للاختبار. كل حرف مزرعة فيها عشرون نبتة. النبتة الموجودة في الملفّين محاطة بختم. صور مسحوبة عشوائياً: نتيجة الاختبار ${T('hasard').annonce} من 100، و${nabtaAr(T('hasard').communes)} في الجهتين. كل نبتة في جهة واحدة: ${T('plantes').annonce} من 100. مزرعة معزولة كاملة: ${T('fermes').annonce} من 100. مزرعة جديدة في شهر آخر: ${T('nouvelle').annonce} من 100. بعد ذلك، في مزرعة لم يرها التطبيق، تكون النتيجة دائماً ${RENCONTRE} من 100، لأن التطبيق المسلَّم هو نفسه.`,
      nom: TN.ar, dossiers: ['التعلّم', 'الاختبار'], neuve: ['مزرعة', 'جديدة'], photos: 'صورة', box: [['نتيجة', 'الاختبار'], ['النتيجة', 'بعد ذلك'], ['الفارق', 'بالنقاط'], ['نباتات في', 'الجهتين']], key: ['نبتة في جهة واحدة', 'في الجهتين', 'غائبة'], foot: 'كل حرف مزرعة: 20 نبتة، وخمس صور لكل نبتة.' },
    lieu: { l: 'ar', title: 'أين تُحلَّل الصورة؟', header: 'يوم من 30 صورة، منها 11 بدون شبكة · مثال مركّب',
      alt: `مثال مركّب. في الأعلى صور اليوم الثلاثون، منها ${SANS} التُقطت بدون شبكة، و${suraAr(DOUTES)} جوابها غير مؤكد. وفي الأسفل ثلاث قطع من أثاث المعشبة: جواب الهاتف، والصور التي تنتظر الشبكة، والخادم. على خادم فقط: ${U('serveur').place} جواباً فورياً في الحقل، و${U('serveur').attente} جواباً في الانتظار، و${dec('ar', U('serveur').mo)} ميغابايت مرسلة. على الهاتف فقط: ${U('telephone').place} جواباً ولا شيء يُرسل. الهاتف ثم الخادم إن وُجدت الشبكة: ${U('deux').place} جواباً و${dec('ar', U('deux').mo)} ميغابايت. الهاتف، والصور المشكوك فيها وحدها إلى الخادم: ${U('doute').place} جواباً فورياً، و${jawabAr(U('doute').attente)} في الانتظار، و${dec('ar', U('doute').mo)} ميغابايت، و${suraAr(U('doute').sorties)} تغادر الهاتف.`,
      nom: LN.ar, jour: 'صور اليوم الثلاثون بالترتيب', zones: ['الهاتف', 'في الانتظار', 'الخادم'], box: [['أجوبة فورية', 'في الحقل'], ['في انتظار', 'الشبكة'], ['ميغابايت', 'مرسلة'], ['صور تغادر', 'الهاتف']], key: ['مع شبكة', 'بدون شبكة', 'جواب غير مؤكد'], foot: 'وزن الصورة 0.4 ميغابايت: فرضية يجب قياسها.' },
    liste: { l: 'ar', title: 'الأجوبة التي ليست اسماً', header: 'أربع وعشرون صورة مفاجئة وخمسة أجوبة · مثال مركّب',
      alt: `مثال مركّب. صينية فيها ${NS} لوحة معشبة مفاجئة مرتّبة في خمس مجموعات: ${VU[0] === 6 ? 'ست' : VU[0]} أوراق سليمة، منها المغبرّة والمبلّلة والممزقة، وسبع أوراق من نباتات أخرى منها ورقة المشهد، وأربع صور لا نبتة فيها، وخمس صور يجب إعادتها، وورقتان تُعرضان على التقني. بدون هذه الأجوبة في القائمة، تحمل كل لوحة بطاقة مائلة عليها علامة خطأ. وإضافة جواب تملأ بطاقات مجموعته وتلصق الأشرطة. مع «ورقة سليمة» وحدها: ${suraAr(reponses(REP_DEF).ok)} مصنّفة تصنيفاً صحيحاً و${reponses(REP_DEF).faux} اسماً خاطئاً. ومع الأجوبة الخمسة: ${NS} صورة مصنّفة تصنيفاً صحيحاً.`,
      nom: RN.ar, box: [['الأجوبة', 'المضافة'], ['الأسماء', 'الخاطئة'], ['صور مصنّفة', 'بشكل صحيح']], sur: ' / ', key: ['تصنيف صحيح', 'اسم خاطئ'], foot: 'كل جواب يحتاج إلى صوره الخاصة.' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };

// ── lists for the captions ────────────────────────────────────────────────
const co = (l) => (l === 'fr' ? ' :' : ':'); const pv = (l) => (l === 'ar' ? '؛ ' : '; ');
export const listSeuil = (l) => span(SE.min, SE.max).map((v) => { const q = seuil(v); return `${q.s}${co(l)} ${q.bons}/${q.faux}/${q.tait}`; }).join(pv(l));
export const listPhoto = (l) => HABITUDES.map((k) => { const q = habitude(k); return `${HN[l][k].replace(' : ', ', ').replace(': ', l === 'ar' ? '، ' : ', ')}${co(l)} ${q.bons}/${q.faux}/${q.refaire}`; }).join(pv(l));
export const listTest = (l) => DECOUPES.map((k) => { const q = decoupe(k); return `${TN[l][k]}${co(l)} ${q.annonce}/${q.rencontre}/${q.ecart}/${q.communes}`; }).join(pv(l));
export const listLieu = (l) => LIEUX.map((k) => { const q = lieu(k); return `${LN[l][k]}${co(l)} ${q.place}/${q.attente}/${mega(l, q.mo)}/${q.sorties}`; }).join(pv(l));
export const listListe = (l) => REPONSES.map((k) => `${RN[l][k]}${co(l)} ${SURPRISES[k]}`).join(l === 'ar' ? '، ' : ', ');
