// Data, arithmetic and words of the figures of poste-pneumatique.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. Everything here is constructed: the 40 visits, the note of 10 lines, the 30 notes, the 60 notes, the 24 notes.
// The figures, the sentences under them, the captions, the page and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const count = (L, f) => L.filter(f).length;

// ── 1. how many compulsory fields? 40 visits ──────────────────────────────
// ACCEPTE: the number of compulsory fields the person fills in before giving up (x = writes nothing in any case)
// BESOIN: how many of the first fields a colleague needs to find the note later (0 = the sentence is enough, 9 = nobody ever needs it)
export const CH = { min: 0, max: 6, step: 1, def: 4 };
const ACCEPTE = '26613335x066x1136025443x2563243x64422524'; const BESOIN = '1110211990299120090019299129011902021222';
export const VISITES = [...ACCEPTE].map((x, i) => ({ i, a: x === 'x' ? -1 : Number(x), b: Number(BESOIN[i]) }));
export const etatVisite = (v, f) => (v.a < f ? 'sans' : v.b <= f ? 'utile' : 'ecrite');
export const champs = (f) => { const E = VISITES.map((v) => etatVisite(v, f)); const sans = count(E, (e) => e === 'sans'); return { f, ecrites: VISITES.length - sans, utiles: count(E, (e) => e === 'utile'), sans }; };

// ── 2. two people correct the same note offline ───────────────────────────
// a note of 10 lines; the sales rep corrects three of them, the technician three, line 5 is corrected by both; the technician sends last
export const LIGNES = 10; export const REP = [2, 5, 8]; export const TEC = [5, 7, 9]; export const NC = REP.length + TEC.length;
export const REGLES = ['dernier', 'copies', 'ligne', 'verrou']; export const REG_DEF = 'dernier';
export const versions = (k) => ({
  dernier: { gardees: TEC.length, relire: 0, perdues: REP.length },
  copies: { gardees: NC, relire: 2 * LIGNES, perdues: 0 },
  ligne: { gardees: NC, relire: count(REP, (n) => TEC.includes(n)), perdues: 0 },
  verrou: { gardees: REP.length, relire: 0, perdues: TEC.length },
}[k]);

// ── 3. where does the note live? 30 notes a colleague will need ───────────
// a: does somebody ask the author? b = before, l = after the problem, n = never;  j: days between writing and need
// o: does the colleague open the customer record? b, l, n;  v: does the app know the visit or the delivery concerned? 1 = yes
// the first note is the one of the scene: written on Monday, needed on Thursday
const DEMANDE = 'lnnblnnnlnbnnlnnlnnlnbnlnnnlbn'; const OUVRE = 'lbbnbblbbnbbbnblbnbbnblbnbbnlb'; const PREVU = '111111011111011110111111101111';
export const JOURSN = [3, 12, 0, 1, 26, 9, 5, 1, 0, 14, 4, 19, 1, 33, 6, 8, 1, 11, 2, 0, 21, 7, 40, 1, 16, 3, 9, 13, 5, 1];
export const NOTES3 = JOURSN.map((j, i) => ({ i, j, a: DEMANDE[i], o: OUVRE[i], v: PREVU[i] === '1' }));
export const LIEUX = ['tel', 'groupe', 'fiche', 'moment']; export const LIE_DEF = 'tel';
// b = read in time, l = read too late, n = never read; in the group a note stays on the screen until the next day and can be found by scrolling for a week
export const lecture = (k, n) => (k === 'tel' ? n.a : k === 'groupe' ? (n.j <= 1 ? 'b' : n.j <= 7 ? 'l' : 'n') : k === 'moment' && n.v ? 'b' : n.o);
export const lieu = (k) => { const R = NOTES3.map((n) => lecture(k, n)); return { k, R, temps: count(R, (x) => x === 'b'), tard: count(R, (x) => x === 'l'), jamais: count(R, (x) => x === 'n') }; };

// ── 4. still true? 60 notes written last year ─────────────────────────────
// one character per note, in base 36, months counted from 0 (January of last year) to 23 (December of this year)
// ECRIT: written at the beginning of that month; OUVERT: opened once by a colleague, this year; FAUX: the month from which it is no longer true (- = still true)
const ECRIT = 'b349054442176280361593249a79368818a883158344b89b8829565a0018'; const OUVERT = 'jedifclidmdmnllgnmkjggijhjdlfgmhcglmnmgflginmiilikjhhjmdield'; const FAUX = 'e7cgb89eac9-a7c8ag-kmgden-l-if--g--k--j--------------m------';
export const TYPES = ['sensible', 'livraison', 'technique', 'commercial']; export const PAR_TYPE = 15;
const b36 = (x) => (x === '-' ? Infinity : parseInt(x, 36));
export const NOTES4 = [...ECRIT].map((x, i) => ({ i, t: TYPES[Math.floor(i / PAR_TYPE)], w: b36(x), r: b36(OUVERT[i]), f: b36(FAUX[i]) }));
export const DELAIS = [1, 2, 3, 6, 12, 24]; export const VA = { min: 1, max: 6, step: 1, def: 4 }; export const delai = (v) => DELAIS[v - 1];
// at the end of every D-th month after writing, the app asks; a note that is no longer true is withdrawn, the others are confirmed
export const vie = (n, D) => { const Q = []; let retrait = Infinity; for (let m = n.w; m < 24; m += 1) if ((m + 1 - n.w) % D === 0) { if (m >= 12) Q.push(m - 12); if (n.f <= m) { retrait = m; break; } } return { Q, etat: n.f > n.r ? 'vraie' : retrait < n.r ? 'retiree' : 'perimee' }; };
const bilan = (dl) => { const L = NOTES4.map((n) => vie(n, dl(n))); const mois = span(0, 11).map((m) => L.reduce((a, x) => a + count(x.Q, (q) => q === m), 0)); return { mois, questions: mois.reduce((a, b) => a + b, 0), perimees: count(L, (x) => x.etat === 'perimee'), retirees: count(L, (x) => x.etat === 'retiree'), vraies: count(L, (x) => x.etat === 'vraie') }; };
export const validite = (v) => bilan(() => delai(v));
export const PAR = { sensible: 3, livraison: 6, technique: 12, commercial: 24 }; export const parType = () => bilan((n) => PAR[n.t]);

// ── 5. who reads? 24 notes, five groups ───────────────────────────────────
export const GROUPES = ['com', 'tec', 'liv', 'bur', 'cli']; export const GRO_DEF = { com: true };
const [c, t, l, b, k] = GROUPES;
// the groups that need the note, the groups that must not see it
export const TYPES5 = ['livraison', 'technique', 'commercial', 'sensible'];
export const NOTES5 = [
  ...[[l, b], [l], [l, b, k], [l, b], [l], [l, k], [l, b, k]].map((d) => ['livraison', d, []]),
  ['technique', [t], []], ['technique', [t], [k]], ['technique', [t, b], [k]], ['technique', [t], [k]], ['technique', [t, b], []], ['technique', [t], []], ['technique', [t, b], [k]],
  ['commercial', [c], []], ['commercial', [c, b], [k]], ['commercial', [c], [l, k]], ['commercial', [c, b], [t, l, k]], ['commercial', [c], [k]], ['commercial', [c, b], []],
  ['sensible', [t, l], [c, b, k]], ['sensible', [t, l], [b, k]], ['sensible', [t], [c, b, k]], ['sensible', [t, l], [c, b, k]],
].map(([ty, besoin, cacher], i) => ({ i, t: ty, besoin, cacher }));
export const arrive = (n, st) => n.besoin.every((g) => st[g]); export const deTrop = (n, st) => n.cacher.some((g) => st[g]);
export const lecteurs = (st) => { const L = GROUPES.filter((g) => st[g]); return { n: L.length, L, arrivent: count(NOTES5, (x) => arrive(x, st)), trop: count(NOTES5, (x) => deTrop(x, st)) }; };
export const ETATS5 = span(0, 31).map((z) => Object.fromEntries(GROUPES.map((g, i) => [g, !!((z >> i) & 1)])));
// a rule for each type: the groups needed by at least one note of the type
export const regleType = () => { const R = Object.fromEntries(TYPES5.map((ty) => [ty, Object.fromEntries(GROUPES.map((g) => [g, NOTES5.some((x) => x.t === ty && x.besoin.includes(g))]))])); return { R, arrivent: count(NOTES5, (x) => arrive(x, R[x.t])), trop: count(NOTES5, (x) => deTrop(x, R[x.t])) }; };

// ── words: shared tools ───────────────────────────────────────────────────
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the form of the noun that follows the last two digits
const cnt = (n, none, one, two, few, many, hund, w) => { const r = n % 100; return n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${r >= 3 && r <= 10 ? few : r >= 11 ? many : hund}`; };
export const mulahazaAr = (n) => cnt(n, 'لا شيء', 'ملاحظة واحدة', 'ملاحظتان', 'ملاحظات', 'ملاحظة', 'ملاحظة', arF);
export const ziyaraAr = (n) => cnt(n, 'لا شيء', 'زيارة واحدة', 'زيارتان', 'زيارات', 'زيارة', 'زيارة', arF);
export const haqlAr = (n) => cnt(n, 'لا حقل', 'حقل واحد', 'حقلان', 'حقول', 'حقلاً', 'حقل', arM);
export const tashihAr = (n) => cnt(n, 'لا شيء', 'تصحيح واحد', 'تصحيحان', 'تصحيحات', 'تصحيحاً', 'تصحيح', arM);
export const satrAr = (n) => cnt(n, 'لا شيء', 'سطر واحد', 'سطران', 'أسطر', 'سطراً', 'سطر', arM);
export const sualAr = (n) => cnt(n, 'لا شيء', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', 'سؤال', arM);
export const majmuaAr = (n) => cnt(n, 'لا شيء', 'مجموعة واحدة', 'مجموعتان', 'مجموعات', 'مجموعة', 'مجموعة', arF);
export const shahrAr = (n) => cnt(n, '', 'شهر واحد', 'شهران', 'أشهر', 'شهراً', 'شهر', arM);
const s = (n) => (n > 1 ? 's' : ''); const es = (n) => (n === 1 ? '' : 's');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([q, v]) => [q, typo(v)])) : o);

// ── words: reader controls ────────────────────────────────────────────────
export const NF = {
  fr: (f) => (f ? `${f} champ${s(f)} obligatoire${s(f)}` : 'Aucun champ obligatoire'), en: (f) => (f ? `${f} compulsory field${es(f)}` : 'No compulsory field'),
  ar: (f) => (f === 0 ? 'لا حقل إلزامي' : f === 1 ? 'حقل إلزامي واحد' : f === 2 ? 'حقلان إلزاميان' : `${haqlAr(f)} إلزامية`),
};
const chSay = (g) => (f) => { const q = champs(f);
  if (g === 'fr') return `${NF.fr(f)}. Sur 40 visites : ${q.ecrites} notes écrites, dont ${q.utiles} répondent plus tard à la question d’un collègue, et ${q.sans} visites sans note. ${EX.fr}`;
  if (g === 'en') return `${NF.en(f)}. Out of 40 visits: ${q.ecrites} notes written, of which ${q.utiles} answer a colleague’s question later, and ${q.sans} visits without a note. ${EX.en}`;
  return `${NF.ar(f)}. من أصل 40 زيارة، الملاحظات المكتوبة: ${mulahazaAr(q.ecrites)}. منها ما أجاب لاحقاً عن سؤال زميل: ${mulahazaAr(q.utiles)}. الزيارات بلا ملاحظة: ${ziyaraAr(q.sans)}. ${EX.ar}`; };
export const RN = {
  fr: { dernier: 'Le dernier envoi remplace l’autre', copies: 'Deux copies côte à côte', ligne: 'Fusion ligne par ligne', verrou: 'Note verrouillée par le premier' },
  en: { dernier: 'The last one sent replaces the other', copies: 'Two copies side by side', ligne: 'Merged line by line', verrou: 'Note locked by the first person' },
  ar: { dernier: 'آخر نسخة تحل محل الأخرى', copies: 'نسختان جنباً إلى جنب', ligne: 'دمج سطراً بسطر', verrou: 'الملاحظة مقفلة لمن فتحها أولاً' },
};
const RS = {
  fr: { dernier: `${versions('dernier').perdues} corrections perdues, celles du commercial`, copies: 'aucune correction perdue', ligne: 'aucune correction perdue', verrou: `${versions('verrou').perdues} corrections jamais écrites, celles du technicien` },
  en: { dernier: `${versions('dernier').perdues} corrections lost, those of the sales rep`, copies: 'no correction lost', ligne: 'no correction lost', verrou: `${versions('verrou').perdues} corrections never written, those of the technician` },
  ar: { dernier: `التصحيحات الضائعة: ${tashihAr(versions('dernier').perdues)} كتبها المندوب`, copies: 'التصحيحات الضائعة: لا شيء', ligne: 'التصحيحات الضائعة: لا شيء', verrou: `تصحيحات لم تُكتب أصلاً: ${tashihAr(versions('verrou').perdues)} أرادها التقني` },
};
const veSay = (g) => (z) => { const q = versions(z);
  if (g === 'fr') return `${RN.fr[z]} : ${q.gardees} corrections gardées sur ${NC}, ${q.relire || 'aucune'} ligne${s(q.relire)} à relire par une personne, ${RS.fr[z]}. ${EX.fr}`;
  if (g === 'en') return `${RN.en[z]}: ${q.gardees} corrections kept out of ${NC}, ${q.relire || 'no'} line${es(q.relire)} for a person to read again, ${RS.en[z]}. ${EX.en}`;
  return `${RN.ar[z]}. التصحيحات المحفوظة من أصل ستة: ${tashihAr(q.gardees)}. الأسطر التي يجب أن يراجعها شخص: ${satrAr(q.relire)}. ${RS.ar[z]}. ${EX.ar}`; };
export const LN = {
  fr: { tel: 'Le téléphone de l’auteur', groupe: 'Le groupe de messages', fiche: 'La fiche du client', moment: 'La fiche, montrée avant la visite' },
  en: { tel: 'The author’s phone', groupe: 'The message group', fiche: 'The customer record', moment: 'The record, shown before the visit' },
  ar: { tel: 'هاتف كاتب الملاحظة', groupe: 'مجموعة الرسائل', fiche: 'بطاقة الزبون', moment: 'بطاقة الزبون مع عرض قبل الزيارة' },
};
const liSay = (g) => (z) => { const q = lieu(z);
  if (g === 'fr') return `${LN.fr[z]}. Sur 30 notes utiles à un collègue : ${q.temps} lue${s(q.temps)} à temps, ${q.tard} lue${s(q.tard)} trop tard, ${q.jamais} jamais lue${s(q.jamais)}. ${EX.fr}`;
  if (g === 'en') return `${LN.en[z]}. Out of 30 notes a colleague will need: ${q.temps} read in time, ${q.tard} read too late, ${q.jamais} never read. ${EX.en}`;
  return `${LN.ar[z]}. من أصل 30 ملاحظة يحتاجها زميل، ما قُرئ في وقته: ${mulahazaAr(q.temps)}. ما قُرئ بعد فوات الوقت: ${mulahazaAr(q.tard)}. ما لم يقرأه أحد: ${mulahazaAr(q.jamais)}. ${EX.ar}`; };
export const DN = { fr: (v) => `${delai(v)} mois`, en: (v) => `${delai(v)} month${es(delai(v))}`, ar: (v) => shahrAr(delai(v)) };
export const PN = { fr: (v) => `Question posée tous les ${DN.fr(v)}`.replace('tous les 1 mois', 'chaque mois'), en: (v) => `Question asked every ${DN.en(v)}`.replace('every 1 month', 'every month'), ar: (v) => `السؤال مرة كل ${delai(v) === 1 ? 'شهر' : delai(v) === 2 ? 'شهرين' : DN.ar(v)}` };
const vaSay = (g) => (v) => { const q = validite(v);
  if (g === 'fr') return `${PN.fr(v)}. ${q.questions} questions à l’équipe dans l’année. ${q.perimees} note${s(q.perimees)} périmée${s(q.perimees)} sur 60 encore montrée${s(q.perimees)} comme vraie${s(q.perimees)} le jour où un collègue ${q.perimees > 1 ? 'les' : 'l’'}${q.perimees > 1 ? ' ' : ''}ouvre, ${q.retirees || 'aucune'} retirée${s(q.retirees)} à temps. ${EX.fr}`;
  if (g === 'en') return `${PN.en(v)}. ${q.questions} questions to the team over the year. ${q.perimees} out-of-date note${es(q.perimees)} out of 60 still shown as true on the day a colleague opens ${q.perimees === 1 ? 'it' : 'them'}, ${q.retirees || 'none'} withdrawn in time. ${EX.en}`;
  return `${PN.ar(v)}. الأسئلة الموجّهة إلى الفريق خلال السنة: ${sualAr(q.questions)}. من أصل 60 ملاحظة، ما فات أوانه وما زال يُعرض كأنه صحيح يوم يفتحه زميل: ${mulahazaAr(q.perimees)}. ما سُحب في وقته: ${mulahazaAr(q.retirees)}. ${EX.ar}`; };
export const GN = {
  fr: { com: 'Commerciaux', tec: 'Techniciens', liv: 'Chauffeurs', bur: 'Bureau', cli: 'Client' },
  en: { com: 'Sales reps', tec: 'Technicians', liv: 'Drivers', bur: 'Office', cli: 'Customer' },
  ar: { com: 'المندوبون', tec: 'التقنيون', liv: 'السائقون', bur: 'المكتب', cli: 'الزبون' },
};
const leSay = (g) => (st) => { const q = lecteurs(st); const L = q.L.map((x) => (g === 'ar' ? GN.ar[x] : GN[g][x].toLowerCase()));
  if (g === 'fr') return `${q.n ? `Groupes ouverts (${q.n} sur 5) : ${L.join(', ')}.` : 'Aucun groupe ouvert (0 sur 5).'} Sur 24 notes : ${q.arrivent || 'aucune'} ${q.arrivent > 1 ? 'arrivent' : q.arrivent ? 'arrive' : 'n’arrive'} à tous ceux qui en ont besoin, ${q.trop || 'aucune'} ${q.trop > 1 ? 'sont montrées' : q.trop ? 'est montrée' : 'n’est montrée'} à quelqu’un qui ne devrait pas ${q.trop > 1 ? 'les' : 'la'} voir. ${EX.fr}`;
  if (g === 'en') return `${q.n ? `Groups open (${q.n} of 5): ${L.join(', ')}.` : 'No group open (0 of 5).'} Out of 24 notes: ${q.arrivent || 'none'} ${q.arrivent > 1 ? 'reach' : 'reaches'} everyone who needs ${q.arrivent > 1 ? 'them' : 'it'}, ${q.trop || 'none'} ${q.trop > 1 ? 'are' : 'is'} shown to someone who should not see ${q.trop > 1 ? 'them' : 'it'}. ${EX.en}`;
  return `${q.n ? `المجموعات المفتوحة: ${L.join('، ')}. عددها من أصل خمس: ${majmuaAr(q.n)}.` : 'لا مجموعة مفتوحة من المجموعات الخمس.'} من أصل 24 ملاحظة، ما يصل إلى كل من يحتاجه: ${mulahazaAr(q.arrivent)}. ما يراه شخص لا ينبغي أن يراه: ${mulahazaAr(q.trop)}. ${EX.ar}`; };
const C = {
  fr: { champs: { label: 'Champs obligatoires', format: (f) => String(f), say: chSay('fr') }, versions: { label: 'Au retour du réseau', options: RN.fr, say: veSay('fr') }, chemin: { label: 'La note vit dans', options: LN.fr, say: liSay('fr') }, validite: { label: 'Reposer la question après', format: DN.fr, say: vaSay('fr') }, lecteurs: { label: 'Toutes les notes vont à', options: GN.fr, say: leSay('fr') } },
  en: { champs: { label: 'Compulsory fields', format: (f) => String(f), say: chSay('en') }, versions: { label: 'When the network is back', options: RN.en, say: veSay('en') }, chemin: { label: 'The note lives in', options: LN.en, say: liSay('en') }, validite: { label: 'Ask again after', format: DN.en, say: vaSay('en') }, lecteurs: { label: 'All notes go to', options: GN.en, say: leSay('en') } },
  ar: { champs: { label: 'الحقول الإلزامية', format: (f) => String(f), say: chSay('ar') }, versions: { label: 'عند عودة الشبكة', options: RN.ar, say: veSay('ar') }, chemin: { label: 'مكان الملاحظة', options: LN.ar, say: liSay('ar') }, validite: { label: 'نعيد السؤال بعد', format: (v) => (delai(v) === 2 ? 'شهرين' : DN.ar(v)), say: vaSay('ar') }, lecteurs: { label: 'كل الملاحظات تصل إلى', options: GN.ar, say: leSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const F1 = champs; const V2 = versions; const P3 = lieu; const V4 = (D) => validite(DELAIS.indexOf(D) + 1); const TOUS = lecteurs(ETATS5[31]); const UN = lecteurs(GRO_DEF); const PT = parType();
const TY = { fr: { sensible: 'Sensible : un code, une alarme', livraison: 'Livraison : un accès, un horaire', technique: 'Technique : une machine, un joint', commercial: 'Commercial : une préférence' }, en: { sensible: 'Sensitive: a code, an alarm', livraison: 'Delivery: a way in, opening hours', technique: 'Technical: a machine, a seal', commercial: 'Commercial: a preference' }, ar: { sensible: 'حساسة: رمز أو إنذار', livraison: 'تسليم: مدخل أو توقيت', technique: 'تقنية: آلة أو قطعة', commercial: 'تجارية: ما يفضّله الزبون' } };
const TC = { fr: { sensible: 'Sensible', livraison: 'Livraison', technique: 'Technique', commercial: 'Commercial' }, en: { sensible: 'Sensitive', livraison: 'Delivery', technique: 'Technical', commercial: 'Commercial' }, ar: { sensible: 'حساسة', livraison: 'تسليم', technique: 'تقنية', commercial: 'تجارية' } };
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'prise', 'de notes'], titleSize: 88, subtitle: ['La note était juste,', 'personne ne l’a lue.'] },
    champs: { l: 'fr', title: 'Combien de champs obligatoires ?', header: '40 visites, un carnet et ses cases à remplir · exemple construit',
      alt: `Exemple construit, dessiné dans une salle de poste pneumatique. Un feuillet s’allonge d’une case à chaque champ obligatoire. À côté, 40 visites : un feuillet déplié sous un lorgnon quand la note répond plus tard à un collègue, une capsule fermée quand elle est écrite mais pas retrouvée, un anneau vide quand rien n’a été écrit. Sans champ : ${F1(0).ecrites} notes écrites et ${F1(0).utiles} utiles. Avec un champ : ${F1(1).ecrites} et ${F1(1).utiles}. Avec deux : ${F1(2).ecrites} et ${F1(2).utiles}, le meilleur résultat. Avec quatre : ${F1(4).ecrites} et ${F1(4).utiles}. Avec six : ${F1(6).ecrites} et ${F1(6).utiles}, et ${F1(6).sans} visites sans note.`,
      nom: NF.fr, auto: ['Date et auteur :', 'ajoutés tout seuls'], phrase: 'La phrase', cases: ['Client', 'Sujet', 'Type', 'Priorité', 'Référence', 'Suite prévue'], box: [['Notes', 'écrites'], ['Utiles à', 'un collègue'], ['Visites', 'sans note']], key: ['utile', 'pas retrouvée', 'sans note'], foot: 'Les deux premiers champs : le client et le sujet.' },
    versions: { l: 'fr', title: 'Deux corrections, une seule note', header: 'Une note de 10 lignes, corrigée deux fois sans réseau · exemple construit',
      alt: `Exemple construit. Deux tubes de laiton se rejoignent dans une boîte. Le commercial a corrigé les lignes 2, 5 et 8, marquées d’un triangle ; le technicien les lignes 5, 7 et 9, marquées d’un rond. Le technicien envoie en dernier. Le dernier envoi remplace l’autre : ${V2('dernier').gardees} corrections gardées sur ${NC} et ${V2('dernier').perdues} perdues, une capsule ouverte et vide. Deux copies : ${V2('copies').gardees} gardées et ${V2('copies').relire} lignes à relire. Fusion ligne par ligne : ${V2('ligne').gardees} gardées et ${V2('ligne').relire} ligne à relire, la cinquième, sous un lorgnon. Note verrouillée : ${V2('verrou').gardees} gardées et ${V2('verrou').perdues} jamais écrites, derrière une vanne fermée.`,
      nom: RN.fr, qui: [['Commercial', 'lignes 2, 5, 8'], ['Technicien', 'lignes 5, 7, 9']], cote: { dernier: ['La première version', 'a disparu'], ligne: ['Une personne', 'choisit la ligne 5'], verrou: ['Vanne fermée : rien', 'n’a pu être écrit'] }, box: [['Corrections', 'gardées'], ['Lignes', 'à relire'], ['Perdues ou', 'jamais écrites']], sur: ' / ', key: ['commercial', 'technicien', 'à relire'], foot: 'La ligne 5 est corrigée par les deux.' },
    chemin: { l: 'fr', title: 'Où vit la note ?', header: '30 notes dont un collègue aura besoin · exemple construit',
      alt: `Exemple construit. En haut, le trajet d’une note depuis la personne qui l’écrit jusqu’à celle qui en a besoin : un tube coupé pour le téléphone de l’auteur, une grande corbeille pleine pour le groupe de messages, un casier pour la fiche du client, un casier suivi d’un comptoir avec une sonnette pour la fiche montrée avant la visite. En bas, 30 notes sur trois comptoirs : lues à temps, lues trop tard, jamais lues. Téléphone : ${P3('tel').temps}, ${P3('tel').tard} et ${P3('tel').jamais}. Groupe : ${P3('groupe').temps}, ${P3('groupe').tard} et ${P3('groupe').jamais}. Fiche : ${P3('fiche').temps}, ${P3('fiche').tard} et ${P3('fiche').jamais}. Fiche montrée avant la visite : ${P3('moment').temps}, ${P3('moment').tard} et ${P3('moment').jamais}.`,
      nom: LN.fr, bouts: ['Écrite', 'Utile'], bacs: ['À temps', 'Trop tard', 'Jamais'], box: [['Lues', 'à temps'], ['Lues', 'trop tard'], ['Jamais', 'lues']], key: ['lue à temps', 'trop tard', 'jamais lue'], foot: 'Le dernier choix n’écrit pas mieux : il choisit le moment.' },
    validite: { l: 'fr', title: 'Est-ce encore vrai ?', header: '60 notes de l’an dernier, ouvertes une fois cette année · exemple construit',
      alt: `Exemple construit. Un casier de 60 feuillets, quinze par type de note. Le jour où un collègue ouvre la note, le feuillet porte un tampon rond si elle est encore vraie, il est déchiré si elle est périmée et encore montrée comme vraie, il ne reste que la pince si elle a été retirée à temps. Dessous, douze piles montrent les questions posées à l’équipe chaque mois. Tous les mois : ${V4(1).perimees} périmée et ${V4(1).questions} questions. Tous les 3 mois : ${V4(3).perimees} et ${V4(3).questions}. Tous les 6 mois : ${V4(6).perimees} et ${V4(6).questions}. Tous les 12 mois : ${V4(12).perimees} et ${V4(12).questions}. Tous les 24 mois : ${V4(24).perimees} et ${V4(24).questions}. Avec un délai par type de note : ${PT.perimees} et ${PT.questions}.`,
      nom: PN.fr, types: TY.fr, bande: 'Questions posées, mois par mois', box: [['Périmées,', 'montrées vraies'], ['Questions', 'dans l’année'], ['Retirées', 'à temps']], key: ['encore vraie', 'périmée', 'retirée'], foot: 'Un code vieillit plus vite qu’une préférence.' },
    lecteurs: { l: 'fr', title: 'Qui lit la note ?', header: '24 notes, cinq groupes de lecteurs · exemple construit',
      alt: `Exemple construit. Cinq vannes de laiton, une par groupe : commerciaux, techniciens, chauffeurs, bureau, client. Une vanne ouverte envoie toutes les notes à ce groupe. Dessous, 24 notes rangées par type : feuillet déplié sous un lorgnon quand tous ceux qui en ont besoin la reçoivent, capsule fermée quand il manque un lecteur, volet levé au-dessus quand quelqu’un la voit alors qu’il ne devrait pas. Commerciaux seuls : ${UN.arrivent} notes arrivent à tous ceux qui en ont besoin et ${UN.trop} sont vues par quelqu’un de trop. Les cinq groupes : ${TOUS.arrivent} et ${TOUS.trop}. Aucune des 32 combinaisons ne donne 24 et 0 ; une règle par type de note les donne.`,
      nom: GN.fr, types: TC.fr, box: [['Groupes', 'ouverts'], ['Arrivent à tous', 'ceux qu’il faut'], ['Vues par', 'quelqu’un de trop']], sur: ' / ', key: ['arrive à tous', 'lecteur oublié', 'vue de trop'], foot: 'Aucune combinaison ne donne 24 et 0.' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Note', 'taking', 'app'], titleSize: 92, subtitle: ['The note was right,', 'nobody read it.'] },
    champs: { l: 'en', title: 'How many compulsory fields?', header: '40 visits, a pad and its boxes to fill in · constructed example',
      alt: `Constructed example, drawn in a pneumatic tube post room. A slip grows by one box with each compulsory field. Beside it, 40 visits: an unrolled slip under a pince-nez when the note answers a colleague later, a closed capsule when it is written but not found again, an empty ring when nothing was written. With no field: ${F1(0).ecrites} notes written and ${F1(0).utiles} useful. With one field: ${F1(1).ecrites} and ${F1(1).utiles}. With two: ${F1(2).ecrites} and ${F1(2).utiles}, the best result. With four: ${F1(4).ecrites} and ${F1(4).utiles}. With six: ${F1(6).ecrites} and ${F1(6).utiles}, and ${F1(6).sans} visits without a note.`,
      nom: NF.en, auto: ['Date and author:', 'added by the app'], phrase: 'The sentence', cases: ['Customer', 'Subject', 'Type', 'Priority', 'Reference', 'Next step'], box: [['Notes', 'written'], ['Useful to', 'a colleague'], ['Visits', 'without a note']], key: ['useful', 'not found again', 'no note'], foot: 'The first two fields: the customer and the subject.' },
    versions: { l: 'en', title: 'Two corrections, one note', header: 'A note of 10 lines, corrected twice offline · constructed example',
      alt: `Constructed example. Two brass tubes meet at one box. The sales rep has corrected lines 2, 5 and 8, marked with a triangle; the technician lines 5, 7 and 9, marked with a circle. The technician sends last. The last one sent replaces the other: ${V2('dernier').gardees} corrections kept out of ${NC} and ${V2('dernier').perdues} lost, an open, empty capsule. Two copies: ${V2('copies').gardees} kept and ${V2('copies').relire} lines to read again. Merged line by line: ${V2('ligne').gardees} kept and ${V2('ligne').relire} line to read again, the fifth, under a pince-nez. Note locked: ${V2('verrou').gardees} kept and ${V2('verrou').perdues} never written, behind a closed valve.`,
      nom: RN.en, qui: [['Sales rep', 'lines 2, 5, 8'], ['Technician', 'lines 5, 7, 9']], cote: { dernier: ['The first version', 'has disappeared'], ligne: ['A person', 'chooses line 5'], verrou: ['Closed valve: nothing', 'could be written'] }, box: [['Corrections', 'kept'], ['Lines to', 'read again'], ['Lost or', 'never written']], sur: ' / ', key: ['sales rep', 'technician', 'to read again'], foot: 'Line 5 is corrected by both.' },
    chemin: { l: 'en', title: 'Where does the note live?', header: '30 notes a colleague will need · constructed example',
      alt: `Constructed example. At the top, the journey of a note from the person who writes it to the person who needs it: a cut tube for the author’s phone, a large full basket for the message group, a pigeonhole for the customer record, a pigeonhole followed by a counter with a bell for the record shown before the visit. Below, 30 notes on three counters: read in time, read too late, never read. Phone: ${P3('tel').temps}, ${P3('tel').tard} and ${P3('tel').jamais}. Group: ${P3('groupe').temps}, ${P3('groupe').tard} and ${P3('groupe').jamais}. Record: ${P3('fiche').temps}, ${P3('fiche').tard} and ${P3('fiche').jamais}. Record shown before the visit: ${P3('moment').temps}, ${P3('moment').tard} and ${P3('moment').jamais}.`,
      nom: LN.en, bouts: ['Written', 'Needed'], bacs: ['In time', 'Too late', 'Never'], box: [['Read', 'in time'], ['Read', 'too late'], ['Never', 'read']], key: ['read in time', 'too late', 'never read'], foot: 'The last choice does not write better: it picks the moment.' },
    validite: { l: 'en', title: 'Is it still true?', header: '60 notes from last year, each opened once this year · constructed example',
      alt: `Constructed example. A rack of 60 slips, fifteen for each type of note. On the day a colleague opens the note, the slip carries a round stamp if it is still true, it is torn if it is out of date and still shown as true, and only the clip is left if it was withdrawn in time. Below, twelve piles show the questions put to the team each month. Every month: ${V4(1).perimees} out of date and ${V4(1).questions} questions. Every 3 months: ${V4(3).perimees} and ${V4(3).questions}. Every 6 months: ${V4(6).perimees} and ${V4(6).questions}. Every 12 months: ${V4(12).perimees} and ${V4(12).questions}. Every 24 months: ${V4(24).perimees} and ${V4(24).questions}. With a delay for each type of note: ${PT.perimees} and ${PT.questions}.`,
      nom: PN.en, types: TY.en, bande: 'Questions asked, month by month', box: [['Out of date,', 'shown as true'], ['Questions', 'over the year'], ['Withdrawn', 'in time']], key: ['still true', 'out of date', 'withdrawn'], foot: 'A code and a preference do not age at the same speed.' },
    lecteurs: { l: 'en', title: 'Who reads the note?', header: '24 notes, five groups of readers · constructed example',
      alt: `Constructed example. Five brass valves, one for each group: sales reps, technicians, drivers, office, customer. An open valve sends every note to that group. Below, 24 notes arranged by type: an unrolled slip under a pince-nez when everyone who needs it receives it, a closed capsule when a reader is missing, a raised flap above it when someone sees it who should not. Sales reps alone: ${UN.arrivent} notes reach everyone who needs them and ${UN.trop} are seen by someone who should not see them. All five groups: ${TOUS.arrivent} and ${TOUS.trop}. None of the 32 combinations gives 24 and 0; a rule for each type of note does.`,
      nom: GN.en, types: TC.en, box: [['Groups', 'open'], ['Reach everyone', 'who needs them'], ['Seen by someone', 'who should not']], sur: ' / ', key: ['reaches all', 'reader missing', 'wrong reader'], foot: 'No combination gives 24 and 0.' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق', 'ملاحظات'], titleSize: 104, subtitle: ['كانت الملاحظة صحيحة،', 'ولم يقرأها أحد.'] },
    champs: { l: 'ar', title: 'كم حقلاً إلزامياً نطلب؟', header: '40 زيارة ودفتر فيه حقول يجب ملؤها · مثال مركّب',
      alt: `مثال مركّب مرسوم داخل قاعة بريد أنبوبي. تطول الورقة حقلاً مع كل حقل إلزامي. وبجانبها 40 زيارة: ورقة مفتوحة فوقها نظارة حين تجيب الملاحظة لاحقاً عن سؤال زميل، وكبسولة مغلقة حين كُتبت الملاحظة ولم يجدها أحد، وحلقة فارغة حين لم يُكتب شيء. بلا حقل إلزامي: ${mulahazaAr(F1(0).ecrites)} مكتوبة، والمفيد منها ${mulahazaAr(F1(0).utiles)}. مع حقل واحد: ${F1(1).ecrites} و${F1(1).utiles}. مع حقلين: ${F1(2).ecrites} و${F1(2).utiles}، وهي أفضل نتيجة. مع أربعة حقول: ${F1(4).ecrites} و${F1(4).utiles}. مع ستة حقول: ${mulahazaAr(F1(6).ecrites)} مكتوبة، والمفيد منها ${mulahazaAr(F1(6).utiles)}، مع ${ziyaraAr(F1(6).sans)} بلا ملاحظة.`,
      nom: NF.ar, auto: ['التاريخ والكاتب:', 'يضيفهما التطبيق'], phrase: 'الجملة', cases: ['الزبون', 'الموضوع', 'النوع', 'الأولوية', 'المرجع', 'الخطوة التالية'], box: [['ملاحظات', 'مكتوبة'], ['مفيدة', 'لزميل'], ['زيارات', 'بلا ملاحظة']], key: ['مفيدة', 'لم يجدها أحد', 'بلا ملاحظة'], foot: 'الحقلان الأولان: الزبون والموضوع.' },
    versions: { l: 'ar', title: 'تصحيحان لملاحظة واحدة', header: 'ملاحظة من عشرة أسطر صُحّحت مرتين بلا شبكة · مثال مركّب',
      alt: `مثال مركّب. أنبوبان من النحاس يلتقيان في صندوق واحد. صحّح المندوب الأسطر 2 و5 و8، وعلامته مثلث، وصحّح التقني الأسطر 5 و7 و9، وعلامته دائرة. والتقني هو آخر من أرسل. آخر نسخة تحل محل الأخرى: ${tashihAr(V2('dernier').gardees)} محفوظة من أصل ستة، و${tashihAr(V2('dernier').perdues)} ضائعة، وكبسولة مفتوحة فارغة. نسختان جنباً إلى جنب: ${tashihAr(V2('copies').gardees)} محفوظة و${satrAr(V2('copies').relire)} للمراجعة. دمج سطراً بسطر: ${tashihAr(V2('ligne').gardees)} محفوظة و${satrAr(V2('ligne').relire)} للمراجعة، وهو السطر الخامس وفوقه نظارة. ملاحظة مقفلة: ${tashihAr(V2('verrou').gardees)} محفوظة، و${tashihAr(V2('verrou').perdues)} لم تُكتب أصلاً، خلف صمام مغلق.`,
      nom: RN.ar, qui: [['المندوب', 'الأسطر 2، 5، 8'], ['التقني', 'الأسطر 5، 7، 9']], cote: { dernier: ['النسخة الأولى', 'اختفت'], ligne: ['شخص يختار', 'السطر الخامس'], verrou: ['صمام مغلق:', 'لم يُكتب شيء'] }, box: [['تصحيحات', 'محفوظة'], ['أسطر', 'للمراجعة'], ['ضاعت أو', 'لم تُكتب']], sur: ' / ', key: ['المندوب', 'التقني', 'للمراجعة'], foot: 'السطر الخامس صحّحه الاثنان.' },
    chemin: { l: 'ar', title: 'أين توجد الملاحظة؟', header: '30 ملاحظة سيحتاجها زميل · مثال مركّب',
      alt: `مثال مركّب. في الأعلى طريق الملاحظة من الشخص الذي يكتبها إلى الشخص الذي يحتاجها: أنبوب مقطوع لهاتف الكاتب، وسلّة كبيرة ممتلئة لمجموعة الرسائل، وخانة لبطاقة الزبون، وخانة بعدها طاولة عليها جرس لبطاقة الزبون التي تُعرض قبل الزيارة. وفي الأسفل 30 ملاحظة على ثلاث طاولات: قُرئت في وقتها، أو قُرئت بعد فوات الوقت، أو لم يقرأها أحد. هاتف الكاتب: ${mulahazaAr(P3('tel').temps)}، ثم ${mulahazaAr(P3('tel').tard)}، ثم ${mulahazaAr(P3('tel').jamais)}. مجموعة الرسائل: ${mulahazaAr(P3('groupe').temps)}، ثم ${mulahazaAr(P3('groupe').tard)}، ثم ${mulahazaAr(P3('groupe').jamais)}. بطاقة الزبون: ${mulahazaAr(P3('fiche').temps)}، ثم ${mulahazaAr(P3('fiche').tard)}، ثم ${mulahazaAr(P3('fiche').jamais)}. بطاقة الزبون مع عرض قبل الزيارة: ${mulahazaAr(P3('moment').temps)}، ثم ${mulahazaAr(P3('moment').tard)}، ثم ${mulahazaAr(P3('moment').jamais)}.`,
      nom: LN.ar, bouts: ['كُتبت', 'مطلوبة'], bacs: ['في وقتها', 'متأخرة', 'لم تُقرأ'], box: [['قُرئت', 'في وقتها'], ['قُرئت بعد', 'فوات الوقت'], ['لم يقرأها', 'أحد']], key: ['في وقتها', 'متأخرة', 'لم تُقرأ'], foot: 'الاختيار الأخير لا يكتب ملاحظات أفضل، بل يختار اللحظة.' },
    validite: { l: 'ar', title: 'هل ما زالت صحيحة؟', header: '60 ملاحظة من السنة الماضية، تُفتح مرة هذه السنة · مثال مركّب',
      alt: `مثال مركّب. رفّ فيه 60 ورقة، 15 ورقة لكل نوع من الملاحظات. يوم يفتح زميل الملاحظة، تحمل الورقة ختماً دائرياً إن كانت ما زالت صحيحة، وتكون ممزقة إن فات أوانها وما زالت تُعرض كأنها صحيحة، ولا يبقى إلا المشبك إن سُحبت في وقتها. وتحت الرفّ 12 كومة تبيّن الأسئلة الموجّهة إلى الفريق في كل شهر. السؤال مرة كل شهر: ${mulahazaAr(V4(1).perimees)} فات أوانها و${sualAr(V4(1).questions)}. كل ثلاثة أشهر: ${mulahazaAr(V4(3).perimees)} و${sualAr(V4(3).questions)}. كل ستة أشهر: ${mulahazaAr(V4(6).perimees)} و${sualAr(V4(6).questions)}. كل 12 شهراً: ${mulahazaAr(V4(12).perimees)} و${sualAr(V4(12).questions)}. كل 24 شهراً: ${mulahazaAr(V4(24).perimees)} و${sualAr(V4(24).questions)}. مع مدة لكل نوع: ${mulahazaAr(PT.perimees)} و${sualAr(PT.questions)}.`,
      nom: PN.ar, types: TY.ar, bande: 'الأسئلة المطروحة شهراً بشهر', box: [['فات أوانها', 'وتبدو صحيحة'], ['أسئلة', 'خلال السنة'], ['سُحبت', 'في وقتها']], key: ['ما زالت صحيحة', 'فات أوانها', 'سُحبت'], foot: 'رمز الباب وما يفضّله الزبون لا يتغيران بالسرعة نفسها.' },
    lecteurs: { l: 'ar', title: 'من يقرأ الملاحظة؟', header: '24 ملاحظة وخمس مجموعات من القراء · مثال مركّب',
      alt: `مثال مركّب. خمسة صمامات من النحاس، صمام لكل مجموعة: المندوبون، التقنيون، السائقون، المكتب، الزبون. الصمام المفتوح يرسل كل الملاحظات إلى مجموعته. وتحتها 24 ملاحظة مرتّبة حسب النوع: ورقة مفتوحة فوقها نظارة حين تصل إلى كل من يحتاجها، وكبسولة مغلقة حين ينقص قارئ، وغطاء مرفوع فوقها حين يراها شخص لا ينبغي أن يراها. المندوبون وحدهم: ${mulahazaAr(UN.arrivent)} تصل إلى كل من يحتاجها، و${mulahazaAr(UN.trop)} يراها شخص لا ينبغي أن يراها. المجموعات الخمس معاً: ${mulahazaAr(TOUS.arrivent)} ثم ${mulahazaAr(TOUS.trop)}. لا تركيبة من التركيبات الاثنتين والثلاثين تعطي 24 وصفراً، وقاعدة لكل نوع من الملاحظات تعطيهما.`,
      nom: GN.ar, types: TC.ar, box: [['مجموعات', 'مفتوحة'], ['تصل إلى كل', 'من يحتاجها'], ['يراها شخص', 'لا ينبغي له']], sur: ' / ', key: ['تصل إلى الجميع', 'قارئ ناقص', 'يراها غيرهم'], foot: 'لا تركيبة تعطي 24 وصفراً.' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };

// ── lists for the captions ────────────────────────────────────────────────
const co = (g) => (g === 'fr' ? ' :' : ':'); const pv = (g) => (g === 'ar' ? '؛ ' : '; ');
export const listChamps = (g) => span(CH.min, CH.max).map((f) => `${f}${co(g)} ${champs(f).ecrites}/${champs(f).utiles}/${champs(f).sans}`).join(pv(g));
export const listVersions = (g) => REGLES.map((z) => { const q = versions(z); return `${RN[g][z]}${co(g)} ${q.gardees}/${q.relire}/${q.perdues}`; }).join(pv(g));
export const listChemin = (g) => LIEUX.map((z) => { const q = lieu(z); return `${LN[g][z]}${co(g)} ${q.temps}/${q.tard}/${q.jamais}`; }).join(pv(g));
export const listValidite = (g) => DELAIS.map((d, i) => `${d}${co(g)} ${validite(i + 1).perimees}/${validite(i + 1).questions}`).join(pv(g));
export const listLecteurs = (g) => GROUPES.map((x) => `${GN[g][x]}${co(g)} ${count(NOTES5, (n) => n.besoin.includes(x))}/${count(NOTES5, (n) => n.cacher.includes(x))}`).join(pv(g));
