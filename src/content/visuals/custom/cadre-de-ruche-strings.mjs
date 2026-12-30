// Data, arithmetic and words of the figures of cadre-de-ruche.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The household, its balance, what is already promised, the ten thousand dinars withdrawn, the seven cash
// purchases, the twenty expenses written on two phones, the five yearly expenses, the five friends and their seven bills are constructed
// examples: round units chosen so that they can be counted (one cell = 1 000 DA), not market prices and not advice.
// The figures, the sentences under them, the captions and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const sum = (L) => L.reduce((a, b) => a + b, 0);
// amounts: dinars, whole numbers; thousands held together by a non-breaking space (fr, ar) or a comma (en)
export const nbr = (l, n) => String(n).replace(/\B(?=(\d{3})+$)/g, l === 'en' ? ',' : N);
export const da = (l, n) => `${nbr(l, n)}${N}${l === 'ar' ? 'دج' : 'DA'}`;
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the right form of the noun
const cnt = (n, none, one, two, few, many, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${many}`);
export const chahrAr = (n) => cnt(n, 'لا شهر', 'شهر واحد', 'شهران', 'أشهر', 'شهراً', arM);
export const maaAr = (n) => cnt(n, 'لا معلومة', 'معلومة واحدة', 'معلومتان', 'معلومات', 'معلومة', arF);
export const soualAr = (n) => cnt(n, 'لا سؤال', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', arM);
export const tasdidAr = (n) => cnt(n, 'لا تسديد', 'تسديد واحد', 'تسديدان', 'تسديدات', 'تسديداً', arM);
const list = (l, L) => L.join(l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. what is really free? ───────────────────────────────────────────────
export const U = 1000; // one cell
export const SOLDE = 34; export const JOUR = 12; export const REVENU = 30; export const JOURS = REVENU - JOUR; // from the 12th to the 29th, both included
export const INFO = ['loyer', 'ecole', 'telecom', 'autre', 'annuel', 'remb']; export const INFO_DEF = { loyer: true };
export const VAL = { loyer: 16, ecole: 5, telecom: 2, autre: 2, annuel: 3, remb: 4 };
export const libre = (s) => { const on = INFO.filter((k) => s[k]); const cells = SOLDE - sum(on.filter((k) => k !== 'remb').map((k) => VAL[k])) + (s.remb ? VAL.remb : 0); return { on, cells, promis: sum(on.filter((k) => k !== 'remb' && k !== 'autre').map((k) => VAL[k])), libre: cells * U, jour: Math.floor((cells * U) / JOURS) }; };
export const VRAI = libre(Object.fromEntries(INFO.map((k) => [k, k !== 'remb']))); // everything known, and nothing that has not arrived
export const IN = {
  fr: { loyer: 'le loyer', ecole: 'le trimestre d’école', telecom: 'le téléphone et internet', autre: 'l’achat de l’autre personne', annuel: 'la part des dépenses de l’année', remb: 'le remboursement promis' },
  en: { loyer: 'the rent', ecole: 'the school term', telecom: 'phone and internet', autre: 'the other person’s purchase', annuel: 'the share of the yearly expenses', remb: 'the promised refund' },
  ar: { loyer: 'الكراء', ecole: 'الفصل الدراسي', telecom: 'الهاتف والإنترنت', autre: 'شراء الشخص الآخر', annuel: 'حصة المصاريف السنوية', remb: 'المبلغ الموعود' },
};
const liSay = (l) => (s) => { const q = libre(s); const n = q.on.length; const W = list(l, q.on.map((k) => IN[l][k]));
  if (l === 'fr') return `${n ? `L’application tient compte de ${n} ${s2(l, n, 'information', 'informations')} sur 6 : ${W}` : 'L’application ne tient compte d’aucune des 6 informations'}. Libre jusqu’au ${REVENU} : ${da(l, q.libre)}, soit ${da(l, q.jour)} par jour pendant ${JOURS} jours, arrondi vers le bas.${s.remb ? ` Dont ${da(l, VAL.remb * U)} qui ne sont pas arrivés.` : ''} ${EX.fr}`;
  if (l === 'en') return `${n ? `The app takes ${n} ${s2(l, n, 'piece', 'pieces')} of information out of 6 into account: ${W}` : 'The app takes none of the 6 pieces of information into account'}. Free until the ${REVENU}th: ${da(l, q.libre)}, or ${da(l, q.jour)} a day for ${JOURS} days, rounded down.${s.remb ? ` Of this, ${da(l, VAL.remb * U)} has not arrived.` : ''} ${EX.en}`;
  return `ما يأخذه التطبيق في الحسبان من أصل ست معلومات: ${maaAr(n)}${n ? ` (${W})` : ''}. المبلغ المتبقي حتى يوم ${REVENU}: ${da(l, q.libre)}، أي ${da(l, q.jour)} في اليوم خلال ${JOURS} يوماً، بالتقريب إلى الأسفل.${s.remb ? ` منها ${da(l, VAL.remb * U)} لم تصل بعد.` : ''} ${EX.ar}`; };

// ── 2. cash is not an expense ─────────────────────────────────────────────
export const RETRAIT = 10;
export const ACHATS = [['legumes', 2, 1], ['pharmacie', 2, 1], ['taxi', 1, 1], ['pain', 1, 1], ['outils', 1, 1], ['marche', 2, 0], ['cafe', 1, 0]]; // [name, cells, written?]
export const ECRIT = sum(ACHATS.filter((a) => a[2]).map((a) => a[1])); export const OUBLI = sum(ACHATS.filter((a) => !a[2]).map((a) => a[1])); export const REEL = ECRIT + OUBLI;
export const CA = ['double', 'retrait', 'deplacer']; export const CA_DEF = 'deplacer';
export const cash = (k) => ({ k, app: k === 'double' ? RETRAIT + ECRIT : k === 'retrait' ? RETRAIT : ECRIT + OUBLI, reel: REEL, explique: k === 'retrait' ? 0 : ECRIT, inconnu: k === 'deplacer' ? OUBLI : 0 });
export const CN = { fr: { double: 'Le retrait et les achats comptent', retrait: 'Seul le retrait compte', deplacer: 'Le retrait déplace l’argent' }, en: { double: 'Withdrawal and purchases both count', retrait: 'Only the withdrawal counts', deplacer: 'The withdrawal moves the money' }, ar: { double: 'السحب والمشتريات محسوبان معاً', retrait: 'السحب وحده محسوب', deplacer: 'السحب ينقل المال' } };
const caSay = (l) => (k) => { const q = cash(k); const d = (n) => da(l, n * U);
  if (l === 'fr') return `${CN.fr[k]} : ${d(q.app)} dépensés selon l’application, ${d(q.reel)} en réalité, ${q.explique ? `${d(q.explique)} expliqués` : 'rien n’est expliqué'}${q.inconnu ? `, ${d(q.inconnu)} sur une ligne « non noté »` : ''}. ${EX.fr}`;
  if (l === 'en') return `${CN.en[k]}: ${d(q.app)} of expenses according to the app, ${d(q.reel)} in reality, ${q.explique ? `${d(q.explique)} explained` : 'nothing explained'}${q.inconnu ? `, ${d(q.inconnu)} on one line “not written down”` : ''}. ${EX.en}`;
  return `${CN.ar[k]}: مجموع المصاريف حسب التطبيق ${d(q.app)}، وفي الواقع ${d(q.reel)}، و${q.explique ? `المفسَّر منها ${d(q.explique)}` : 'لا شيء منها مفسَّر'}${q.inconnu ? `، و${d(q.inconnu)} في سطر «غير مدوَّن»` : ''}. ${EX.ar}`; };

// ── 3. two phones, twenty expenses ────────────────────────────────────────
// pairs: the same day and the same amount on the two phones; real = one purchase written twice
export const PAIRES = [['courses', 3, 4, 1], ['taxi', 4, 1, 0], ['remede', 5, 2, 1], ['chaussures', 6, 3, 1], ['pain', 6, 1, 0]]; // [name, day, cells, same purchase?]
export const SEULS = [['legumes', 1, 3, 'A'], ['pain', 1, 1, 'B'], ['cafe', 2, 1, 'A'], ['bus', 2, 2, 'B'], ['livre', 3, 2, 'B'], ['outils', 4, 2, 'A'], ['coiffeur', 5, 1, 'A'], ['cadeau', 7, 2, 'A'], ['jus', 7, 1, 'B'], ['essence', 7, 3, 'A']];
export const LIGNES = [...PAIRES.flatMap(([k, j, a, r]) => ['A', 'B'].map((p) => ({ k, j, a, p, r }))), ...SEULS.map(([k, j, a, p]) => ({ k, j, a, p }))];
export const VRAIS = PAIRES.filter((p) => p[3]).length; export const JUMEAUX = PAIRES.length - VRAIS;
export const TOTAL = sum(SEULS.map((x) => x[2])) + sum(PAIRES.map((p) => (p[3] ? 1 : 2) * p[2]));
export const RG = ['garder', 'fusion', 'demander']; export const RG_DEF = 'demander';
// how many cells of each pair stay in the total
export const reste = (k, p) => (k === 'garder' ? 2 : k === 'fusion' ? 1 : p[3] ? 1 : 2);
export const deux = (k) => { const total = sum(SEULS.map((x) => x[2])) + sum(PAIRES.map((p) => reste(k, p) * p[2])); return { k, total, vrai: TOTAL, ecart: total - TOTAL, questions: k === 'demander' ? PAIRES.length : 0 }; };
export const RN = { fr: { garder: 'Tout garder', fusion: 'Fusionner sans demander', demander: 'Proposer, et demander' }, en: { garder: 'Keep everything', fusion: 'Merge without asking', demander: 'Suggest, and ask' }, ar: { garder: 'الاحتفاظ بكل شيء', fusion: 'الدمج دون سؤال', demander: 'الاقتراح ثم السؤال' } };
const deSay = (l) => (k) => { const q = deux(k); const e = Math.abs(q.ecart) * U;
  if (l === 'fr') return `${RN.fr[k]} : ${LIGNES.length} dépenses écrites, total ${da(l, q.total * U)} pour ${da(l, q.vrai * U)} réellement dépensés, ${e ? `${da(l, e)} de ${q.ecart > 0 ? 'trop' : 'moins'}` : 'aucun écart'}. ${q.questions || 'Aucune'} ${s2(l, q.questions, 'question posée', 'questions posées')}. ${EX.fr}`;
  if (l === 'en') return `${RN.en[k]}: ${LIGNES.length} expenses written, a total of ${da(l, q.total * U)} against a true total of ${da(l, q.vrai * U)}, ${e ? `${da(l, e)} too ${q.ecart > 0 ? 'high' : 'low'}` : 'no gap'}. ${q.questions || 'No'} ${s2(l, q.questions, 'question', 'questions')} asked. ${EX.en}`;
  return `${RN.ar[k]}: ${LIGNES.length} مصروفاً مدوَّناً، والمجموع ${da(l, q.total * U)} مقابل ${da(l, q.vrai * U)} في الواقع، ${e ? `أي ${q.ecart > 0 ? 'بزيادة' : 'بنقص'} ${da(l, e)}` : 'دون أي فارق'}. الأسئلة المطروحة: ${soualAr(q.questions)}. ${EX.ar}`; };

// ── 4. the expense that comes once a year ─────────────────────────────────
export const MARGE = 4; // cells free each month for the yearly expenses
export const AN = [['assurance', 2, 9], ['fete', 5, 7], ['voyage', 8, 6], ['rentree', 9, 8], ['hiver', 10, 6]]; // [name, month 1-12, cells]
export const PREP = { min: 0, max: 12, step: 1, def: 4 };
// for each expense, the same share during the k months before it; the year repeats; each month is rounded up to a whole cell
export const annee = (k) => { const L = Array(12).fill(0); AN.forEach(([, m, a]) => { if (!k) L[m - 1] += a; else for (let j = 1; j <= k; j += 1) L[(m - 1 - j + 24) % 12] += a / k; }); const charge = L.map((x) => Math.max(0, Math.ceil(x - 1e-9))); const trou = charge.map((x) => Math.max(0, x - MARGE)); return { k, charge, trou, manque: trou.filter(Boolean).length, fond: Math.max(...trou), haut: Math.max(...charge), bas: Math.min(...charge) }; };
export const PALIER = span(PREP.min, PREP.max).find((k) => !annee(k).manque); // the first length without a short month
export const ANTOTAL = sum(AN.map((x) => x[2]));
const anSay = (l) => (k) => { const q = annee(k); const d = (n) => da(l, n * U);
  if (l === 'fr') return `Préparation : ${k ? `${k} mois avant chaque dépense` : 'aucune, chaque dépense se paie le mois où elle arrive'}. ${q.manque ? `L’argent manque pendant ${q.manque} mois sur 12, de ${d(q.fond)} au plus` : 'L’argent ne manque aucun mois'}. À prévoir chaque mois : de ${d(q.bas)} à ${d(q.haut)}, sur ${d(MARGE)} disponibles. ${EX.fr}`;
  if (l === 'en') return `Preparation: ${k ? `${k} ${s2(l, k, 'month', 'months')} before each expense` : 'none, each expense is paid in the month when it comes'}. ${q.manque ? `Money falls short in ${q.manque} ${s2(l, q.manque, 'month', 'months')} out of 12, by ${d(q.fond)} at most` : 'Money falls short in no month'}. To plan each month: from ${d(q.bas)} to ${d(q.haut)}, out of ${d(MARGE)} available. ${EX.en}`;
  return `مدة التحضير قبل كل مصروف: ${k ? chahrAr(k) : 'لا تحضير، ويُدفع كل مصروف في شهره'}. ${q.manque ? `عدد الأشهر التي ينقص فيها المال: ${chahrAr(q.manque)} من أصل 12، وأكبر نقص ${d(q.fond)}` : 'لا ينقص المال في أي شهر'}. المبلغ المطلوب كل شهر: من ${d(q.bas)} إلى ${d(q.haut)}، والمتاح ${d(MARGE)}. ${EX.ar}`; };

// ── 5. a weekend for five ─────────────────────────────────────────────────
export const AMIS = ['D', 'K', 'M', 'R', 'S'];
export const NOTES = [['maison', 10000, 'D', AMIS], ['courses', 5000, 'M', AMIS], ['bateau', 10000, 'S', AMIS], ['repas', 8000, 'M', ['D', 'K', 'M', 'S']], ['panier', 3000, 'D', ['D', 'K', 'R']], ['cafe', 2000, 'S', ['D', 'S']], ['parking', 100, 'S', ['D', 'K', 'S']]]; // [name, dinars, who paid, for whom]
// whole dinars; what cannot be divided is the share of the person who paid: the shares always add up to the bill
export const parts = ([, a, p, W]) => { const b = Math.floor(a / W.length); return Object.fromEntries(W.map((w) => [w, w === p ? a - b * (W.length - 1) : b])); };
export const chacun = () => NOTES.flatMap((n) => { const s = parts(n); return n[3].filter((w) => w !== n[2]).map((w) => [w, n[2], s[w]]); });
export const parPaire = () => AMIS.flatMap((a, i) => AMIS.slice(i + 1).flatMap((b) => { const x = sum(chacun().map(([f, t, v]) => (f === a && t === b ? v : f === b && t === a ? -v : 0))); return x > 0 ? [[a, b, x]] : x < 0 ? [[b, a, -x]] : []; }));
export const soldes = (T) => Object.fromEntries(AMIS.map((p) => [p, sum(T.map(([f, t, v]) => (f === p ? -v : t === p ? v : 0)))]));
// exhaustive: the first person who is not even settles entirely with each possible counterpart; the shortest list wins, then the smallest amount
export const minimum = () => { let best = null; const go = (v, T) => { if (best && T.length > best.length) return; const i = v.findIndex((x) => x !== 0); if (i < 0) { const m = (L) => sum(L.map((x) => x[2])); if (!best || T.length < best.length || m(T) < m(best)) best = T; return; } v.forEach((y, j) => { if (j <= i || y * v[i] >= 0) return; const w = [...v]; w[j] += v[i]; w[i] = 0; go(w, [...T, v[i] < 0 ? [AMIS[i], AMIS[j], -v[i]] : [AMIS[j], AMIS[i], v[i]]]); }); }; go(AMIS.map((p) => soldes(chacun())[p]), []); return best; };
export const PG = ['achat', 'paire', 'groupe']; export const PG_DEF = 'groupe';
const LISTE = { achat: chacun(), paire: parPaire(), groupe: minimum() };
export const partage = (k) => ({ k, T: LISTE[k], n: LISTE[k].length, total: sum(LISTE[k].map((x) => x[2])) });
export const FACTURES = sum(NOTES.map((n) => n[1]));
export const PN = { fr: { achat: 'Achat par achat', paire: 'Deux par deux', groupe: 'Tout le groupe ensemble' }, en: { achat: 'Purchase by purchase', paire: 'Two by two', groupe: 'The whole group together' }, ar: { achat: 'شراء بعد شراء', paire: 'كل شخصين معاً', groupe: 'المجموعة كلها معاً' } };
const paSay = (l) => (k) => { const q = partage(k);
  if (l === 'fr') return `${PN.fr[k]} : ${q.n} remboursements, ${da(l, q.total)} déplacés, et les cinq personnes sont quittes. ${EX.fr}`;
  if (l === 'en') return `${PN.en[k]}: ${q.n} repayments, ${da(l, q.total)} moved, and all five people are even. ${EX.en}`;
  return `${PN.ar[k]}: ${tasdidAr(q.n)}، والمبلغ المنقول ${da(l, q.total)}، ويصبح الأشخاص الخمسة متعادلين. ${EX.ar}`; };

// short lists for the captions
const co = (l) => (l === 'fr' ? ' :' : ':');
export const listLibre = (l) => { const all = libre(Object.fromEntries(INFO.map((k) => [k, true]))); const W = { fr: ['rien de connu', 'le loyer seul', 'les cinq informations sûres', 'les six, remboursement non reçu compris'], en: ['nothing known', 'the rent alone', 'the five certain pieces of information', 'all six, including the refund not received'], ar: ['دون أي معلومة', 'الكراء وحده', 'المعلومات الخمس المؤكدة', 'الست كلها، ومنها المبلغ الذي لم يصل'] }[l]; return [libre({}), libre(INFO_DEF), VRAI, all].map((q, i) => `${W[i]}${co(l)} ${da(l, q.libre)}`).join(' · '); };
export const listCash = (l) => CA.map((k) => { const q = cash(k); return `${CN[l][k]}${co(l)} ${q.app}/${q.reel}/${q.explique}`; }).join(' · ');
export const listDeux = (l) => RG.map((k) => { const q = deux(k); return `${RN[l][k]}${co(l)} ${q.total}/${q.vrai}/${q.questions}`; }).join(' · ');
export const listAn = (l) => span(PREP.min, PREP.max).map((k) => { const q = annee(k); return `${k}${co(l)} ${q.manque}/${q.fond}`; }).join(' · ');
export const listPartage = (l) => PG.map((k) => { const q = partage(k); return `${PN[l][k]}${co(l)} ${l === 'ar' ? tasdidAr(q.n) : `${q.n} ${l === 'fr' ? 'remboursements' : 'repayments'}`}${l === 'ar' ? '،' : ','} ${da(l, q.total)}`; }).join(' · ');

// ── words above the figures ───────────────────────────────────────────────
const C = {
  fr: {
    libre: { label: 'L’application sait', options: { loyer: 'loyer', ecole: 'école', telecom: 'téléphone, internet', autre: 'achat de l’autre', annuel: 'part de l’année', remb: 'remboursement promis' }, say: liSay('fr') },
    cash: { label: 'Dix cellules retirées', options: CN.fr, say: caSay('fr') },
    deux: { label: 'Quand les téléphones se retrouvent', options: RN.fr, say: deSay('fr') },
    annee: { label: 'Mois de préparation', format: (v) => `${v} / 12`, say: anSay('fr') },
    partage: { label: 'Se rembourser', options: PN.fr, say: paSay('fr') },
  },
  en: {
    libre: { label: 'The app knows', options: { loyer: 'rent', ecole: 'school', telecom: 'phone, internet', autre: 'the other person’s purchase', annuel: 'yearly share', remb: 'promised refund' }, say: liSay('en') },
    cash: { label: 'Ten cells withdrawn', options: CN.en, say: caSay('en') },
    deux: { label: 'When the two phones meet', options: RN.en, say: deSay('en') },
    annee: { label: 'Months of preparation', format: (v) => `${v} / 12`, say: anSay('en') },
    partage: { label: 'Settling up', options: PN.en, say: paSay('en') },
  },
  ar: {
    libre: { label: 'ما يعرفه التطبيق', options: { loyer: 'الكراء', ecole: 'المدرسة', telecom: 'الهاتف والإنترنت', autre: 'ما اشتراه الشخص الآخر', annuel: 'الحصة السنوية', remb: 'المبلغ الموعود' }, say: liSay('ar') },
    cash: { label: 'سحب عشر خلايا', options: CN.ar, say: caSay('ar') },
    deux: { label: 'حين يلتقي الهاتفان', options: RN.ar, say: deSay('ar') },
    annee: { label: 'أشهر التحضير', format: (v) => `${v} / 12`, say: anSay('ar') },
    partage: { label: 'طريقة التسديد', options: PN.ar, say: paSay('ar') },
  },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'de gestion', 'de budget'], titleSize: 104, subtitle: ['34 000 DA sur l’écran,', '6 000 vraiment libres'] },
    libre: { l: 'fr', title: 'Combien est vraiment libre ?', header: 'Le 12, un solde de 34 cellules, prochain revenu le 30 · exemple construit',
      alt: `Exemple construit, une cellule vaut 1 000 DA. Un cadre de ruche porte 34 cellules, le solde d’un ménage le 12 du mois. Cellule ouverte pleine de miel : argent libre. Cellule fermée par un couvercle de cire rayé : argent déjà promis. Cellule vide : achat déjà fait par l’autre personne. Le loyer prend 16 cellules, le trimestre d’école 5, le téléphone et internet 2, l’achat de ce matin 2, la part des dépenses de l’année 3. Il reste 6 cellules libres, soit 6 000 DA et 333 DA par jour pendant 18 jours. Quatre cellules en pointillé, à part, sont un remboursement promis et pas encore reçu : les compter ferait croire à 10 cellules libres.`,
      rows: { loyer: ['Loyer, le 15', 16], ecole: ['École, le 18', 5], telecom: ['Téléphone, internet', 2], autre: ['Achat de l’autre', 2], annuel: ['Part de l’année', 3], remb: ['Remboursement', 4] }, box: ['Libre', 'Par jour (18 j)'], cadre: 'Le solde du 12 : 34 cellules', attente: 'Promis, pas reçu', key: ['libre', 'promis', 'dépensé', 'pas reçu'], foot: 'Une cellule = 1 000 DA, unité ronde et non prix réel' },
    cash: { l: 'fr', title: 'Retirer n’est pas dépenser', header: 'Dix cellules retirées, sept achats en espèces · exemple construit',
      alt: `Exemple construit, une cellule vaut 1 000 DA. À la banque, dix cellules retirées au distributeur ; dans le portefeuille, les sept achats payés avec cet argent, dont deux que personne n’a notés. Si le retrait et les achats comptent tous les deux, les cellules ont un double contour relié par un pont de cire : l’application annonce 17 000 DA dépensés pour 10 000 en réalité. Si seul le retrait compte, le total est juste et le portefeuille n’est que des pointillés : rien n’est expliqué. Si le retrait déplace l’argent, une abeille porte les cellules de la banque au portefeuille : 7 000 DA expliqués et une seule ligne non notée de 3 000 DA.`,
      lieu: ['Banque', 'Portefeuille'], liste: ['Notés : légumes 2, pharmacie 2, taxi 1, pain 1, outils 1', 'Non notés : marché 2, café 1'], note: { double: 'Le même argent est compté deux fois', retrait: 'Total juste, et personne ne sait pour quoi', deplacer: 'Le portefeuille compté montre ce qui manque' }, box: ['Selon l’appli', 'En réalité', 'Expliqué'], key: ['dépensé', 'compté 2 fois', 'non noté', 'déplacé'], foot: 'Une cellule = 1 000 DA, unité ronde et non prix réel' },
    deux: { l: 'fr', title: 'Un achat, ou deux ?', header: 'Vingt dépenses écrites sur deux téléphones · exemple construit',
      alt: `Exemple construit. Vingt cellules, une par dépense écrite : onze portent le point bleu du téléphone A, neuf le carré vert du téléphone B. En haut, cinq paires ont le même jour et le même montant. Trois sont un seul achat écrit deux fois, les courses, le remède et les chaussures. Deux sont bien deux achats, un taxi chacun et du pain chacun. Tout garder donne 40 000 DA pour 31 000 en réalité. Fusionner sans demander donne 29 000, parce que deux vrais achats disparaissent. Proposer la paire à une personne donne 31 000, au prix de cinq questions.`,
      noms: { courses: 'courses', taxi: 'taxi', remede: 'remède', chaussures: 'chaussures', pain: 'pain', legumes: 'légumes', cafe: 'café', bus: 'bus', livre: 'livre', outils: 'outils', coiffeur: 'coiffeur', cadeau: 'cadeau', jus: 'jus', essence: 'essence' }, jour: (j) => `j${j}`, paires: 'Même jour, même montant', seuls: 'Les dix autres dépenses', etat: { trop: 'en double', perdu: 'un perdu', bon: 'un seul', deux: 'deux achats' }, box: ['Total compté', 'Vrai total', 'Questions'], key: ['téléphone A', 'téléphone B', 'fusionnée', 'perdue'], foot: 'Une cellule = une dépense ; j3 = troisième jour' },
    annee: { l: 'fr', title: 'La dépense d’une fois par an', header: 'Cinq dépenses connues, quatre cellules disponibles par mois · exemple construit',
      alt: `Exemple construit, une cellule vaut 1 000 DA. Douze petits cadres, un par mois, avec quatre cellules disponibles chacun. Cellule fermée par la cire : mise de côté ou payée pour une dépense de l’année. Cellule de miel : encore libre. Morceau de cire manquant, bois nu : argent qui manque. L’assurance de février demande 9 cellules, la fête de mai 7, le voyage d’août 6, la rentrée de septembre 8, les vêtements d’hiver en octobre 6. Sans préparation, l’argent manque cinq mois, de 5 000 DA au plus. Avec quatre mois, deux mois, de 1 000 DA. À partir de huit mois, il ne manque plus aucun mois, et chaque mois porte entre 2 000 et 4 000 DA ; avec douze mois, 3 000 DA tous les mois.`,
      mois: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], noms: { assurance: 'assurance', fete: 'fête', voyage: 'voyage', rentree: 'rentrée', hiver: 'vêtements' }, box: ['Mois en manque', 'Trou maximal', 'Mois le plus lourd'], key: ['libre', 'promis', 'il manque'], foot: 'Une cellule = 1 000 DA ; toute cellule entamée est comptée' },
    partage: { l: 'fr', title: 'Trois remboursements suffisent', header: 'Cinq personnes, sept achats, trois façons d’être quittes · exemple construit',
      alt: `Exemple construit. Cinq personnes, D, K, M, R et S, sont placées autour d’un cadre de ruche. D, M et S ont payé les sept achats d’un week-end. Chaque trait est un remboursement, avec une flèche vers la personne qui le reçoit. Achat par achat, il faut 20 remboursements et 29 066 DA changent de main. Deux par deux, 9 remboursements et 17 066 DA. Avec tout le groupe, 3 remboursements suffisent : R donne 6 000 DA à M, K donne 3 967 DA à D et 4 066 DA à S. Tous les partages possibles ont été essayés. Sous le cadre, une rangée de cellules compte les remboursements.`,
      compte: 'Une cellule pleine = un remboursement', payeurs: 'D, M et S ont payé les sept achats', box: ['Remboursements', 'Argent déplacé'], foot: 'La flèche va vers la personne qui reçoit l’argent' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Budget app:', 'what is', 'really left'], titleSize: 98, subtitle: ['34,000 DA on the screen,', '6,000 really free'] },
    libre: { l: 'en', title: 'How much is really free?', header: 'On the 12th, a balance of 34 cells, next income on the 30th · constructed example',
      alt: `Constructed example, one cell is worth 1,000 DA. A beehive frame holds 34 cells, the balance of a household on the 12th of the month. Open cell full of honey: free money. Cell closed by a lined wax cap: money already promised. Empty cell: a purchase already made by the other person. The rent takes 16 cells, the school term 5, phone and internet 2, this morning’s purchase 2, the share of the yearly expenses 3. Six free cells are left, which is 6,000 DA, or 333 DA a day for 18 days. Four dashed cells, set apart, are a refund that was promised and has not been received: counting them would suggest 10 free cells.`,
      rows: { loyer: ['Rent, the 15th', 16], ecole: ['School, the 18th', 5], telecom: ['Phone, internet', 2], autre: ['Other person paid', 2], annuel: ['Yearly share', 3], remb: ['Refund', 4] }, box: ['Free', 'A day (18 days)'], cadre: 'The balance on the 12th: 34 cells', attente: 'Not received', key: ['free', 'promised', 'spent', 'not received'], foot: 'One cell = 1,000 DA, a round unit, not a real price' },
    cash: { l: 'en', title: 'Withdrawing is not an expense', header: 'Ten cells withdrawn, seven cash purchases · constructed example',
      alt: `Constructed example, one cell is worth 1,000 DA. At the bank, ten cells withdrawn at the cash machine; in the wallet, the seven purchases paid with this money, two of which nobody wrote down. If the withdrawal and the purchases both count, the cells have a double outline joined by a small wax bridge: the app announces 17,000 DA of expenses for 10,000 in reality. If only the withdrawal counts, the total is right and the wallet is nothing but dashed outlines: nothing is explained. If the withdrawal moves the money, a bee carries the cells from the bank to the wallet: 7,000 DA explained and a single line of 3,000 DA not written down.`,
      lieu: ['Bank', 'Wallet'], liste: ['Written down: vegetables 2, pharmacy 2, taxi 1, bread 1, tools 1', 'Not written down: market 2, coffee 1'], note: { double: 'The same money is counted twice', retrait: 'The total is right, and nobody knows what for', deplacer: 'Counting the wallet shows what is missing' }, box: ['In the app', 'In reality', 'Explained'], key: ['spent', 'counted twice', 'not written', 'moved'], foot: 'One cell = 1,000 DA, a round unit, not a real price' },
    deux: { l: 'en', title: 'One purchase, or two?', header: 'Twenty expenses written on two phones · constructed example',
      alt: `Constructed example. Twenty cells, one for each expense written: eleven carry the blue dot of phone A, nine the green square of phone B. At the top, five pairs have the same day and the same amount. Three are a single purchase written twice: the groceries, the medicine and the shoes. Two really are two purchases: a taxi each and bread each. Keeping everything gives 40,000 DA for 31,000 in reality. Merging without asking gives 29,000, because two real purchases disappear. Suggesting the pair to a person gives 31,000, at the cost of five questions.`,
      noms: { courses: 'groceries', taxi: 'taxi', remede: 'medicine', chaussures: 'shoes', pain: 'bread', legumes: 'fruit', cafe: 'coffee', bus: 'bus', livre: 'book', outils: 'tools', coiffeur: 'haircut', cadeau: 'gift', jus: 'juice', essence: 'petrol' }, jour: (j) => `d${j}`, paires: 'Same day, same amount', seuls: 'The ten other expenses', etat: { trop: 'duplicate', perdu: 'one is lost', bon: 'only one', deux: 'two of them' }, box: ['Total counted', 'True total', 'Questions'], key: ['phone A', 'phone B', 'merged', 'lost'], foot: 'One cell = one expense; d3 = third day' },
    annee: { l: 'en', title: 'The once-a-year expense', header: 'Five known expenses, four cells available a month · constructed example',
      alt: `Constructed example, one cell is worth 1,000 DA. Twelve small frames, one for each month, with four cells available in each. Cell closed with wax: set aside or paid for a yearly expense. Cell of honey: still free. Missing piece of comb, bare wood: money that is short. The insurance in February takes 9 cells, the feast in May 7, the family trip in August 6, going back to school in September 8, winter clothes in October 6. Without preparation, money falls short in five months, by up to 5,000 DA. With four months, in two months, by 1,000 DA. From eight months on, no month is short, and each month carries between 2,000 and 4,000 DA; with twelve months, 3,000 DA every month.`,
      mois: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], noms: { assurance: 'insurance', fete: 'feast', voyage: 'family trip', rentree: 'school', hiver: 'clothes' }, box: ['Months short', 'Largest gap', 'Heaviest month'], key: ['free', 'promised', 'short'], foot: 'One cell = 1,000 DA; a cell that is started is counted' },
    partage: { l: 'en', title: 'Three repayments are enough', header: 'Five people, seven purchases, three ways to be even · constructed example',
      alt: `Constructed example. Five people, D, K, M, R and S, are placed around a beehive frame. D, M and S paid for the seven purchases of a weekend. Each line is a repayment, with an arrow towards the person who receives it. Purchase by purchase, it takes 20 repayments and 29,066 DA changes hands. Two by two, 9 repayments and 17,066 DA. With the whole group, 3 repayments are enough: R gives 6,000 DA to M, K gives 3,967 DA to D and 4,066 DA to S. Every possible way of settling was tried. Under the frame, a row of cells counts the repayments.`,
      compte: 'One full cell = one repayment', payeurs: 'D, M and S paid for the seven purchases', box: ['Repayments', 'Money moved'], foot: 'The arrow points to the person who receives the money' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق', 'إدارة', 'المصاريف'], titleSize: 108, subtitle: [`على الشاشة 34${N}000 دج،`, `والمتبقي فعلاً 6${N}000`] },
    libre: { l: 'ar', title: 'كم بقي فعلاً؟', header: 'يوم 12، رصيد من 34 خلية، والدخل القادم يوم 30 · مثال مركّب',
      alt: `مثال مركّب، الخلية الواحدة تساوي 1${N}000 دج. إطار خلية نحل فيه 34 خلية، هي رصيد أسرة يوم 12 من الشهر. الخلية المفتوحة المملوءة بالعسل مبلغ متبقٍّ. والخلية المغلقة بغطاء من الشمع عليه خطوط مبلغ ملتزَم به. والخلية الفارغة شراء قام به الشخص الآخر. يأخذ الكراء 16 خلية، والفصل الدراسي خمس خلايا، والهاتف والإنترنت خليتين، وشراء هذا الصباح خليتين، وحصة المصاريف السنوية ثلاث خلايا. تبقى ست خلايا، أي 6${N}000 دج، وهي 333 دج في اليوم خلال 18 يوماً. وعلى حدة أربع خلايا بخط متقطع، هي مبلغ موعود لم يصل بعد: لو حُسب لظهر أن المتبقي عشر خلايا.`,
      rows: { loyer: ['الكراء، يوم 15', 16], ecole: ['المدرسة، يوم 18', 5], telecom: ['الهاتف والإنترنت', 2], autre: ['شراء الشخص الآخر', 2], annuel: ['الحصة السنوية', 3], remb: ['مبلغ موعود', 4] }, box: ['المبلغ المتبقي', 'في اليوم'], cadre: 'رصيد يوم 12: 34 خلية', attente: 'موعود ولم يصل', key: ['متبقٍّ', 'ملتزَم به', 'مصروف', 'لم يصل'], foot: `الخلية = 1${N}000 دج، وحدة مدوّرة وليست سعراً حقيقياً` },
    cash: { l: 'ar', title: 'السحب ليس مصروفاً', header: 'سحب عشر خلايا، وسبع مشتريات نقداً · مثال مركّب',
      alt: `مثال مركّب، الخلية الواحدة تساوي 1${N}000 دج. في البنك عشر خلايا سُحبت من الموزّع الآلي، وفي المحفظة سبع مشتريات دُفعت بهذه النقود، منها اثنتان لم يدوّنهما أحد. إذا حُسب السحب والمشتريات معاً ظهر للخلايا إطار مزدوج يربطه جسر صغير من الشمع: يعلن التطبيق 17${N}000 دج والواقع 10${N}000. وإذا حُسب السحب وحده كان المجموع صحيحاً، وليس في المحفظة إلا خطوط متقطعة: لا شيء مفسَّر. وإذا كان السحب نقلاً للمال، حملت نحلة الخلايا من البنك إلى المحفظة: 7${N}000 دج مفسَّرة، وسطر واحد غير مدوَّن فيه 3${N}000 دج.`,
      lieu: ['البنك', 'المحفظة'], liste: ['مدوَّن: خضر 2، صيدلية 2، طاكسي 1، خبز 1، أدوات 1', 'غير مدوَّن: سوق 2، قهوة 1'], note: { double: 'المال نفسه محسوب مرتين', retrait: 'المجموع صحيح، ولا أحد يعرف فيمَ صُرف', deplacer: 'عدّ النقود في المحفظة يُظهر الناقص' }, box: ['حسب التطبيق', 'في الواقع', 'المفسَّر'], key: ['مصروف', 'محسوب مرتين', 'غير مدوَّن', 'منقول'], foot: `الخلية = 1${N}000 دج، وحدة مدوّرة وليست سعراً حقيقياً` },
    deux: { l: 'ar', title: 'شراء واحد أم اثنان؟', header: 'عشرون مصروفاً مدوَّناً على هاتفين · مثال مركّب',
      alt: `مثال مركّب. عشرون خلية، خلية لكل مصروف مدوَّن: إحدى عشرة عليها نقطة زرقاء للهاتف A، وتسع عليها مربع أخضر للهاتف B. في الأعلى خمسة أزواج لها اليوم نفسه والمبلغ نفسه. ثلاثة منها شراء واحد دُوّن مرتين: البقالة والدواء والحذاء. واثنان هما فعلاً شراءان: طاكسي لكل شخص وخبز لكل شخص. الاحتفاظ بكل شيء يعطي 40${N}000 دج والواقع 31${N}000. والدمج دون سؤال يعطي 29${N}000، لأن شراءين حقيقيين يختفيان. واقتراح الزوج على شخص يعطي 31${N}000، مقابل خمسة أسئلة.`,
      noms: { courses: 'بقالة', taxi: 'طاكسي', remede: 'دواء', chaussures: 'حذاء', pain: 'خبز', legumes: 'خضر', cafe: 'قهوة', bus: 'حافلة', livre: 'كتاب', outils: 'أدوات', coiffeur: 'حلاقة', cadeau: 'هدية', jus: 'عصير', essence: 'بنزين' }, jour: (j) => `يوم ${j}`, paires: 'اليوم نفسه والمبلغ نفسه', seuls: 'المصاريف العشرة الأخرى', etat: { trop: 'مكرّر', perdu: 'ضاع شراء', bon: 'شراء واحد', deux: 'شراءان' }, box: ['المجموع المحسوب', 'المجموع الحقيقي', 'الأسئلة'], key: ['الهاتف A', 'الهاتف B', 'مدموج', 'ضائع'], foot: 'الخلية الواحدة = مصروف واحد' },
    annee: { l: 'ar', title: 'مصروف يأتي مرة في السنة', header: 'خمسة مصاريف معروفة، وأربع خلايا متاحة كل شهر · مثال مركّب',
      alt: `مثال مركّب، الخلية الواحدة تساوي 1${N}000 دج. اثنا عشر إطاراً صغيراً، إطار لكل شهر، في كل منها أربع خلايا متاحة. الخلية المغلقة بالشمع مبلغ وُضع جانباً أو دُفع لمصروف سنوي. وخلية العسل مبلغ متبقٍّ. والقطعة الناقصة التي يظهر خلفها الخشب مال ينقص. يحتاج التأمين في فيفري إلى تسع خلايا، والعيد في ماي إلى سبع، والسفر في أوت إلى ست، والدخول المدرسي في سبتمبر إلى ثمان، وملابس الشتاء في أكتوبر إلى ست. دون تحضير ينقص المال في خمسة أشهر، وأكبر نقص 5${N}000 دج. ومع أربعة أشهر ينقص في شهرين، بمقدار 1${N}000 دج. وابتداءً من ثمانية أشهر لا ينقص في أي شهر، ويحمل كل شهر بين 2${N}000 و4${N}000 دج. ومع اثني عشر شهراً 3${N}000 دج كل شهر.`,
      mois: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'], noms: { assurance: 'التأمين', fete: 'العيد', voyage: 'سفر عائلي', rentree: 'الدخول المدرسي', hiver: 'ملابس الشتاء' }, box: ['أشهر فيها نقص', 'أكبر نقص', 'أثقل شهر'], key: ['متبقٍّ', 'ملتزَم به', 'ناقص'], foot: `الخلية = 1${N}000 دج، والحصة مقرّبة إلى الخلية الأعلى` },
    partage: { l: 'ar', title: 'ثلاثة تسديدات تكفي', header: 'خمسة أشخاص، وسبع مشتريات، وثلاث طرق للتعادل · مثال مركّب',
      alt: `مثال مركّب. خمسة أشخاص، D وK وM وR وS، حول إطار خلية نحل. دفع D وM وS ثمن المشتريات السبع في عطلة نهاية الأسبوع. كل خط تسديد، وفي طرفه سهم نحو من يستلم المال. شراء بعد شراء، يلزم 20 تسديداً ويُنقل 29${N}066 دج. وكل شخصين معاً، تسعة تسديدات و17${N}066 دج. ومع المجموعة كلها تكفي ثلاثة تسديدات: يعطي R لـ M مبلغ 6${N}000 دج، ويعطي K لـ D مبلغ 3${N}967 دج ولـ S مبلغ 4${N}066 دج. وقد جُرّبت كل الطرق الممكنة. وتحت الإطار صف من الخلايا يعدّ التسديدات.`,
      compte: 'خلية مملوءة = تسديد واحد', payeurs: 'دفع D وM وS ثمن المشتريات السبع', box: ['التسديدات', 'المال المنقول'], foot: 'يتجه السهم نحو من يستلم المال' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };
