// Data, arithmetic and words of the figures of atelier-de-bougies.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The day of twelve activities, the twenty durations, the six projects, the five timers and the eight questions
// are constructed examples: they show a mechanism, they measure nobody and no product. The rule of forgetting (figure 1) is ours too.
// The figures, the sentences under them, the captions and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const sum = (L) => L.reduce((a, b) => a + b, 0);
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the right form of the noun (after a hundred, the last two digits decide)
const cnt = (n, none, one, two, few, many, w, hundred = many) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? few : n % 100 < 3 ? hundred : many}`);
export const nachatAr = (n) => cnt(n, 'لا شيء', 'نشاط واحد', 'نشاطان', 'أنشطة', 'نشاطاً', arM);
export const daqiqaAr = (n) => cnt(n, 'لا شيء', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة', arF);
export const machrouAr = (n) => cnt(n, 'لا شيء', 'مشروع واحد', 'مشروعان', 'مشاريع', 'مشروعاً', arM);
export const tanbihAr = (n) => cnt(n, 'لا شيء', 'تنبيه واحد', 'تنبيهان', 'تنبيهات', 'تنبيهاً', arM);
export const sualAr = (n) => cnt(n, 'لا شيء', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', arM);
export const saaAr = (m) => { const h = Math.floor(m / 60); const half = m % 60 === 30; const w = cnt(h, '', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة', arF); return m === 0 ? 'لا شيء' : h === 0 ? 'نصف ساعة' : half ? `${h === 1 ? 'ساعة' : w} ونصف` : w; };
// 510 minutes: « 8 h 30 », "8 h 30 min"
export const heures = (l, m) => { if (l === 'ar') return saaAr(m); const h = Math.floor(m / 60); const r = m % 60; return h === 0 ? `${r}${N}min` : r === 0 ? `${h}${N}h` : `${h}${N}h${N}${r}${l === 'en' ? `${N}min` : ''}`; };
const list = (l, L) => L.join(l === 'ar' ? '، ' : ', ');
const co = (l) => (l === 'fr' ? ' :' : ':');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. one day, twelve activities, four moments to fill the sheet ─────────
// [client, minutes] in the order of the day; our rule: at each later moment, activities shorter than the limit are forgotten,
// and their minutes go to the client who has the largest share of the day
export const JOUR = [['A', 120], ['B', 10], ['C', 35], ['D', 15], ['A', 95], ['B', 40], ['C', 10], ['D', 50], ['B', 15], ['C', 30], ['A', 10], ['D', 50]];
export const MO = ['change', 'soir', 'jeudi', 'mois']; export const MO_DEF = 'jeudi';
export const LIMITE = { change: 0, soir: 20, jeudi: 45, mois: 90 };
export const parClient = Object.fromEntries(['A', 'B', 'C', 'D'].map((k) => [k, sum(JOUR.filter((a) => a[0] === k).map((a) => a[1]))]));
export const GROS = Object.keys(parClient).reduce((a, b) => (parClient[b] > parClient[a] ? b : a));
export const noteA = (k, a) => a[1] >= LIMITE[k];
export const moments = (k) => ({ k, sur: JOUR.length, notees: JOUR.filter((a) => noteA(k, a)).length, ailleurs: sum(JOUR.filter((a) => !noteA(k, a) && a[0] !== GROS).map((a) => a[1])), total: sum(JOUR.map((a) => a[1])) });
export const MN = { fr: { change: 'À chaque changement', soir: 'Le soir même', jeudi: 'Le jeudi, en fin de semaine', mois: 'À la fin du mois' }, en: { change: 'At each change', soir: 'The same evening', jeudi: 'On Thursday, at the end of the week', mois: 'At the end of the month' }, ar: { change: 'عند كل تغيير', soir: 'في المساء نفسه', jeudi: 'يوم الخميس في آخر الأسبوع', mois: 'في آخر الشهر' } };
const moSay = (l) => (k) => { const q = moments(k);
  if (l === 'fr') return `${MN.fr[k]} : ${q.notees} activités notées sur ${q.sur}, ${q.ailleurs ? `${q.ailleurs} minutes écrites` : 'aucune minute écrite'} chez le mauvais client. Total de la feuille : ${heures(l, q.total)}, comme toujours. ${EX.fr}`;
  if (l === 'en') return `${MN.en[k]}: ${q.notees} activities noted out of ${q.sur}, ${q.ailleurs || 'no'} minutes written under the wrong client. Total of the timesheet: ${heures(l, q.total)}, as always. ${EX.en}`;
  return `${MN.ar[k]}: الأنشطة المسجّلة من أصل ${q.sur}: ${nachatAr(q.notees)}. الوقت المكتوب لدى العميل الخطأ: ${daqiqaAr(q.ailleurs)}. ومجموع الورقة ${heures(l, q.total)}، كما في كل مرة. ${EX.ar}`; };

// ── 2. twenty durations cut to size ───────────────────────────────────────
export const VINGT = [53, 4, 18, 7, 96, 12, 29, 6, 28, 41, 9, 67, 14, 3, 38, 22, 8, 83, 11, 51];
export const PAS = [1, 5, 15, 30, 60]; export const PAS_DEF = '15';
export const pres = (p, x) => Math.floor(x / p + 0.5) * p; // half a step goes up
export const haut = (p, x) => Math.ceil(x / p) * p;
export const REEL = sum(VINGT);
export const arrondi = (k) => { const p = +k; const one = (f) => { const L = VINGT.map((x) => f(p, x)); return { L, total: sum(L), ecart: sum(L) - REEL, zeros: L.filter((x) => !x).length }; }; return { p, pres: one(pres), haut: one(haut) }; };
const sg = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
export const signe = sg;
export const PN = { fr: { 1: '1 min', 5: '5 min', 15: '15 min', 30: '30 min', 60: '60 min' }, en: { 1: '1 min', 5: '5 min', 15: '15 min', 30: '30 min', 60: '60 min' }, ar: { 1: 'دقيقة واحدة', 5: 'خمس دقائق', 15: '15 دقيقة', 30: '30 دقيقة', 60: '60 دقيقة' } };
const arSay = (l) => (k) => { const q = arrondi(k); const a = q.pres; const b = q.haut;
  const gap = { fr: (e) => (e === 0 ? 'aucun écart' : e > 0 ? `${e} min de trop` : `${-e} min de moins`), en: (e) => (e === 0 ? 'no gap' : e > 0 ? `${e} min too many` : `${-e} min too few`), ar: (e) => (e === 0 ? 'دون أي فرق' : `${e > 0 ? 'بزيادة' : 'بنقص'} ${daqiqaAr(Math.abs(e))}`) }[l];
  if (l === 'fr') return `Pas de ${q.p} min, durée réelle ${REEL} min. Au plus proche : ${a.total} min, ${gap(a.ecart)}, ${a.zeros || 'aucune'} ${s2(l, a.zeros, 'activité', 'activités')} à zéro. Toujours vers le haut : ${b.total} min, ${gap(b.ecart)}. ${EX.fr}`;
  if (l === 'en') return `Step of ${q.p} min, real duration ${REEL} min. To the nearest: ${a.total} min, ${gap(a.ecart)}, ${a.zeros || 'no'} ${s2(l, a.zeros, 'activity', 'activities')} down to zero. Always up: ${b.total} min, ${gap(b.ecart)}. ${EX.en}`;
  return `الخطوة: ${PN.ar[k]}، والمدة الحقيقية ${daqiqaAr(REEL)}. إلى الأقرب: ${daqiqaAr(a.total)}، ${gap(a.ecart)}، والأنشطة التي صارت صفراً: ${nachatAr(a.zeros)}. إلى الأعلى دائماً: ${daqiqaAr(b.total)}، ${gap(b.ecart)}. ${EX.ar}`; };

// ── 3. six projects, a warning mark ───────────────────────────────────────
// vendu: hours in the quote; cumul: hours used at the end of each week; reste: hours still needed, asked at the end of each week
export const PROJETS = [
  { id: 'palmier', vendu: 120, cumul: [8, 18, 30, 43, 57, 70, 84, 99, 117, 136, 154, 171], reste: [110, 100, 90, 80, 71, 66, 61, 57, 47, 32, 16, 0] },
  { id: 'olivier', vendu: 40, cumul: [12, 22, 34, 47, 52], reste: [28, 22, 14, 5, 0] },
  { id: 'figuier', vendu: 90, cumul: [10, 24, 41, 64, 78, 95, 104], reste: [78, 64, 52, 35, 24, 9, 0] },
  { id: 'pin', vendu: 200, cumul: [40, 85, 130, 165, 182, 191, 203, 214], reste: [160, 114, 75, 44, 30, 21, 11, 0] },
  { id: 'amandier', vendu: 60, cumul: [9, 20, 31, 42, 50, 56], reste: [48, 38, 26, 17, 7, 0] },
  { id: 'noyer', vendu: 150, cumul: [15, 34, 52, 70, 86, 102], reste: [120, 100, 75, 45, 20, 0] },
];
export const SI = { min: 50, max: 100, step: 10, def: 80 }; export const AVANCE = 2;
export const depasse = (p) => p.cumul.findIndex((h) => h > p.vendu); // index of the week, -1 if never
const verdict = (p, i) => { const d = depasse(p); return d < 0 ? (i < 0 ? 'calme' : 'rien') : i >= 0 && d - i >= AVANCE ? 'temps' : 'tard'; };
export const alerte = (v, p) => { const i = p.cumul.findIndex((h) => h * 100 >= v * p.vendu); const d = depasse(p); return { i, etat: verdict(p, i), avance: d >= 0 && i >= 0 ? d - i : null }; };
export const alerte2 = (p) => { const i = p.cumul.findIndex((h, j) => h + p.reste[j] > p.vendu); const d = depasse(p); return { i, etat: verdict(p, i), avance: d >= 0 && i >= 0 ? d - i : null }; };
const compte = (f) => { const E = PROJETS.map((p) => f(p).etat); const n = (k) => E.filter((e) => e === k).length; return { temps: n('temps'), rien: n('rien'), tard: n('tard') }; };
export const signal = (v) => ({ v, ...compte((p) => alerte(v, p)) });
export const signal2 = compte(alerte2);
const siSay = (l) => (v) => { const q = signal(v);
  if (l === 'fr') return `Signal à ${v} % des heures vendues : ${q.temps || 'aucun'} ${s2(l, q.temps, 'projet prévenu', 'projets prévenus')} à temps, ${q.rien || 'aucune'} ${s2(l, q.rien, 'alerte', 'alertes')} pour rien, ${q.tard || 'aucun'} ${s2(l, q.tard, 'projet découvert', 'projets découverts')} trop tard. ${EX.fr}`;
  if (l === 'en') return `Warning at ${v}% of the hours sold: ${q.temps || 'no'} ${s2(l, q.temps, 'project', 'projects')} warned in time, ${q.rien || 'no'} needless ${s2(l, q.rien, 'warning', 'warnings')}, ${q.tard || 'no'} ${s2(l, q.tard, 'project', 'projects')} discovered too late. ${EX.en}`;
  return `التنبيه عند ${v}% من الساعات المتفق عليها. مشاريع نُبّه إليها في الوقت المناسب: ${machrouAr(q.temps)}. تنبيهات بلا داعٍ: ${tanbihAr(q.rien)}. مشاريع اكتُشفت بعد فوات الأوان: ${machrouAr(q.tard)}. ${EX.ar}`; };

// ── 4. five timers left running ───────────────────────────────────────────
// minutes: vrai (worked), trop (what the timer counts beyond it), fixe (what is left beyond it, or lost, when everything stops at 18:00),
// dit (error in the answer when the person is asked)
export const MINUTEURS = [
  { id: 'midi', vrai: 210, trop: 60, fixe: 60, dit: 0 }, // 10:00 to 12:00, lunch, 13:00 to 14:30
  { id: 'nuit', vrai: 120, trop: 900, fixe: 60, dit: 0 }, // 15:00 to 17:00, found at 08:00 the next day
  { id: 'soir', vrai: 180, trop: 0, fixe: -120, dit: 0 }, // 17:00 to 20:00, stopped by the person
  { id: 'nuit2', vrai: 150, trop: 960, fixe: 90, dit: 30 }, // 14:00 to 16:30, found at 08:30 the next day
  { id: 'autre', vrai: 90, trop: 300, fixe: 300, dit: 0 }, // 09:00 to 10:30, another project, noticed at 15:30
];
export const RE = ['garder', 'fixe', 'demander']; export const RE_DEF = 'garder';
export const ecartM = (k, m) => (k === 'garder' ? m.trop : k === 'fixe' ? m.fixe : m.dit);
export const minuteur = (k) => { const E = MINUTEURS.map((m) => ecartM(k, m)); return { k, vrai: sum(MINUTEURS.map((m) => m.vrai)), trop: sum(E.filter((e) => e > 0)), perdu: -sum(E.filter((e) => e < 0)), questions: k === 'demander' ? MINUTEURS.length : 0 }; };
export const RN = { fr: { garder: 'Tout garder', fixe: 'Arrêter à 18 h', demander: 'Demander au retour' }, en: { garder: 'Keep everything', fixe: 'Stop at 18:00', demander: 'Ask on return' }, ar: { garder: 'الاحتفاظ بكل شيء', fixe: 'الإيقاف في السادسة مساءً', demander: 'السؤال عند العودة' } };
const miSay = (l) => (k) => { const q = minuteur(k);
  if (l === 'fr') return `${RN.fr[k]} : ${heures(l, q.trop)} en trop dans la feuille, ${q.perdu ? `${heures(l, q.perdu)} de vrai travail ${s2(l, q.perdu / 60, 'perdue', 'perdues')}` : 'aucune heure de vrai travail perdue'}, ${q.questions || 'aucune'} ${s2(l, q.questions, 'question posée', 'questions posées')}. Travail réel : ${heures(l, q.vrai)}. ${EX.fr}`;
  if (l === 'en') return `${RN.en[k]}: ${heures(l, q.trop)} too many on the timesheet, ${q.perdu ? `${heures(l, q.perdu)} of real work lost` : 'no real work lost'}, ${q.questions || 'no'} ${s2(l, q.questions, 'question', 'questions')} asked. Real work: ${heures(l, q.vrai)}. ${EX.en}`;
  return `${RN.ar[k]}. الوقت الزائد في ورقة الساعات: ${heures(l, q.trop)}. العمل الحقيقي الضائع: ${heures(l, q.perdu)}. الأسئلة المطروحة: ${sualAr(q.questions)}. العمل الحقيقي: ${heures(l, q.vrai)}. ${EX.ar}`; };

// ── 5. six pieces of information, eight questions ─────────────────────────
export const INFO = ['debut', 'client', 'type', 'reste', 'photo', 'position']; export const INFO_DEF = { debut: true, client: true };
export const QUESTIONS = [
  { id: 'depasse', faut: ['debut', 'client', 'reste'] }, { id: 'corrige', faut: ['client', 'type'] }, { id: 'devis', faut: ['debut', 'client', 'type'] }, { id: 'mars', faut: ['reste'] },
  { id: 'nonfact', faut: ['debut', 'type'] }, { id: 'facture', faut: ['debut', 'client'] }, { id: 'urgence', faut: ['debut', 'type'] }, { id: 'partage', faut: ['client'] },
];
export const SERT = INFO.filter((k) => QUESTIONS.some((q) => q.faut.includes(k)));
export const informations = (s) => { const on = INFO.filter((k) => s[k]); return { on, reponses: QUESTIONS.filter((q) => q.faut.every((k) => s[k])).length, vides: on.filter((k) => !SERT.includes(k)) }; };
export const TOUT = Object.fromEntries(INFO.map((k) => [k, true]));
const IN = {
  fr: { debut: 'début et fin', client: 'client ou projet', type: 'type de travail', reste: 'reste à faire', photo: 'photo de l’écran', position: 'position' },
  en: { debut: 'start and end', client: 'client or project', type: 'type of work', reste: 'hours still needed', photo: 'photo of the screen', position: 'location' },
  ar: { debut: 'البداية والنهاية', client: 'العميل أو المشروع', type: 'نوع العمل', reste: 'الساعات المتبقية', photo: 'صورة الشاشة', position: 'الموقع' },
};
const inSay = (l) => (s) => { const q = informations(s); const n = q.on.length; const u = q.vides.length; const W = list(l, q.on.map((k) => IN[l][k])); const U = list(l, q.vides.map((k) => IN[l][k]));
  if (l === 'fr') return `${n ? `${n} ${s2(l, n, 'information inscrite', 'informations inscrites')} sur 6 : ${W}` : 'Aucune information inscrite sur 6'}. ${q.reponses || 'Aucune'} ${s2(l, q.reponses, 'question', 'questions')} sur 8 ${q.reponses === 0 ? 'n’a sa réponse' : s2(l, q.reponses, 'a sa réponse', 'ont leur réponse')}. ${u ? `${u} ${s2(l, u, 'information ne répond', 'informations ne répondent')} à aucune : ${U}. ` : ''}${EX.fr}`;
  if (l === 'en') return `${n ? `${n} ${s2(l, n, 'piece', 'pieces')} of information recorded out of 6: ${W}` : 'Nothing recorded out of 6'}. ${q.reponses || 'No'} ${s2(l, q.reponses, 'question', 'questions')} out of 8 answered. ${u ? `${u} ${s2(l, u, 'piece answers', 'pieces answer')} none: ${U}. ` : ''}${EX.en}`;
  return `${n ? `المعلومات المسجّلة ${n} من 6: ${W}` : 'لا معلومة مسجّلة من أصل ست'}. الأسئلة التي وجدت جواباً من أصل ثمانية: ${sualAr(q.reponses)}. ${u ? `معلومات لا تجيب عن أي سؤال: ${U}. ` : ''}${EX.ar}`; };

// short lists for the captions
export const listMoments = (l) => MO.map((k) => { const q = moments(k); return `${MN[l][k]}${co(l)} ${q.notees}/${q.ailleurs}`; }).join(' · ');
export const listArrondi = (l) => PAS.map((k) => { const q = arrondi(k); return `${l === 'ar' ? k : PN[l][k]}${co(l)} ${q.pres.total}/${q.pres.zeros}/${q.haut.total}`; }).join(' · ');
export const listSignal = (l) => span(SI.min, SI.max, SI.step).map((v) => { const q = signal(v); return `${v}${l === 'fr' ? ' %' : '%'}${co(l)} ${q.temps}/${q.rien}/${q.tard}`; }).join(' · ');
const dec = (l, m) => String(m / 60).replace('.', l === 'fr' ? ',' : '.');
export const decimal = dec;
export const listMinuteur = (l) => RE.map((k) => { const q = minuteur(k); return `${RN[l][k]}${co(l)} ${dec(l, q.trop)}/${dec(l, q.perdu)}/${q.questions}`; }).join(' · ');
export const listInfo = (l) => { const W = { fr: ['début, fin et client', 'plus le type de travail', 'plus le reste à faire', 'les six'], en: ['start, end and client', 'plus the type of work', 'plus the hours still needed', 'all six'], ar: ['البداية والنهاية والعميل', 'مع نوع العمل', 'ومع الساعات المتبقية', 'الست كلها'] }[l]; const a = INFO_DEF; const b = { ...a, type: true }; const c = { ...b, reste: true }; return [a, b, c, TOUT].map((s, i) => { const q = informations(s); return `${W[i]}${co(l)} ${q.reponses}/${q.vides.length}`; }).join(' · '); };

// ── words above the figures ───────────────────────────────────────────────
const C = {
  fr: {
    moments: { label: 'La feuille se remplit', options: MN.fr, say: moSay('fr') }, arrondi: { label: 'Arrondi', options: PN.fr, say: arSay('fr') },
    signal: { label: 'Prévenir à', format: (v) => `${v} %`, say: siSay('fr') }, minuteur: { label: 'Règle', options: RN.fr, say: miSay('fr') }, informations: { label: 'On inscrit', options: IN.fr, say: inSay('fr') },
  },
  en: {
    moments: { label: 'The timesheet is filled in', options: MN.en, say: moSay('en') }, arrondi: { label: 'Rounding', options: PN.en, say: arSay('en') },
    signal: { label: 'Warn at', format: (v) => `${v}%`, say: siSay('en') }, minuteur: { label: 'Rule', options: RN.en, say: miSay('en') }, informations: { label: 'Recorded', options: IN.en, say: inSay('en') },
  },
  ar: {
    moments: { label: 'تُملأ ورقة الساعات', options: MN.ar, say: moSay('ar') }, arrondi: { label: 'التقريب', options: PN.ar, say: arSay('ar') },
    signal: { label: 'التنبيه عند', format: (v) => `${v}%`, say: siSay('ar') }, minuteur: { label: 'القاعدة', options: RN.ar, say: miSay('ar') }, informations: { label: 'نسجّل', options: IN.ar, say: inSay('ar') },
  },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const Z = (p) => arrondi(p);
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Logiciel de', 'suivi du temps'], titleSize: 76, subtitle: ['Huit heures par jour.', 'Pour quel client ?'] },
    moments: { l: 'fr', title: 'La même journée, notée plus tard', header: 'Douze activités, quatre clients, huit heures · exemple construit',
      alt: `Exemple construit ; la règle d’oubli est la nôtre et ne mesure personne. À gauche, une grande bougie : la journée réelle, douze bandes de cire pour quatre clients, 480 minutes. Au milieu, les douze activités avec leur durée : bougie allumée, activité notée ; bougie couchée et sans mèche, activité oubliée. À droite, la bougie de la feuille, toujours de la même hauteur : les bandes oubliées y prennent la cire du client A, le plus gros de la journée. Dessous, les gouttes dans la coupelle, une pour 5 minutes écrites chez le mauvais client. À chaque changement : 12 activités notées, 0 minute. Le soir même : 7 et 50 minutes. Le jeudi : 4 et 155 minutes. À la fin du mois : 2 et 255 minutes. Le total affiche 8 heures les quatre fois.`,
      cols: ['La journée', 'Douze activités', 'La feuille'], client: 'Client', min: (n) => `${n} min`, drops: 'Les gouttes', box: ['Activités notées', 'Minutes ailleurs', 'Heures au total'], key: ['Client A', 'Client B', 'Client C', 'Client D', 'notée', 'oubliée'], foot: 'Une goutte = 5 minutes écrites chez le mauvais client' },
    arrondi: { l: 'fr', title: 'Vingt durées taillées au couteau', header: 'Durée réelle : 600 minutes, soit dix heures · exemple construit',
      alt: `Exemple construit. Vingt petites bougies, une par activité, de 3 à 96 minutes, 600 minutes en tout. Un trait sombre marque la durée réelle ; la bougie a la hauteur de la durée arrondie. En haut, l’arrondi au plus proche ; en bas, l’arrondi toujours vers le haut. Une activité tombée à zéro n’est plus qu’une flaque de cire sans mèche. Au plus proche, au pas de 15 minutes, le total est exact, ${Z(15).pres.total} minutes, et ${Z(15).pres.zeros} activités ont disparu ; ${Z(30).pres.zeros} au pas de 30, ${Z(60).pres.zeros} au pas de 60. Vers le haut, rien ne disparaît, mais le total monte : ${Z(15).haut.total} minutes au pas de 15, ${Z(30).haut.total} au pas de 30, ${Z(60).haut.total} au pas de 60.`,
      rules: ['Au plus proche', 'Toujours vers le haut'], box: ['Minutes notées', 'Écart', 'Tombées à zéro'], key: ['durée arrondie', 'durée réelle', 'zéro'], foot: 'Sous chaque bougie : les minutes inscrites après l’arrondi' },
    signal: { l: 'fr', title: 'À quelle hauteur poser l’anneau ?', header: 'Six projets, une bougie par devis · exemple construit',
      alt: `Exemple construit. Six bougies, une par projet ; la hauteur entière représente les heures vendues. La cire brûle avec les heures utilisées. Un anneau de métal est passé à la hauteur du signal. Chaque bougie est dessinée au moment où le signal arrive, avec un cran pour chaque fin de semaine ; quand un projet dépasse, les crans continuent sous la coupelle. À temps veut dire au moins deux semaines avant le dépassement. À 50 % : 4 projets prévenus à temps, 2 alertes pour rien, 0 trop tard. À 80 % : 2, 1 et 2. À 100 % : 0, 0 et 4. Un deuxième signal, heures utilisées plus reste à faire supérieures aux heures vendues, donne 4 à temps, 0 pour rien, 0 trop tard.`,
      noms: { palmier: 'Palmier', olivier: 'Olivier', figuier: 'Figuier', pin: 'Pin', amandier: 'Amandier', noyer: 'Noyer' }, res: { temps: 'À temps', rien: 'Pour rien', tard: 'Trop tard', calme: 'Calme' }, sem: (n) => `${n} sem.`, box: ['À temps', 'Pour rien', 'Trop tard'], second: ['Deuxième signal : utilisé + reste à faire > vendu', `${signal2.temps} à temps · ${signal2.rien} pour rien · ${signal2.tard} trop tard`], key: ['l’anneau', 'la fin d’une semaine'], foot: 'En haut : heures vendues → heures prises. En bas : semaines d’avance' },
    minuteur: { l: 'fr', title: 'Cinq minuteurs restés allumés', header: `${heures('fr', 750)} de vrai travail, trois règles · exemple construit`,
      alt: `Exemple construit. Cinq bougies, une par minuteur oublié ou prolongé. La partie jaune est le travail réel, 12 heures 30 en tout ; la partie sombre et hachurée, les heures en trop ; le contour vide, le vrai travail perdu. Tout garder : 37 heures en trop, à cause d’un déjeuner, de deux nuits et d’un changement de projet. Arrêter à 18 heures, avec un éteignoir : 8 heures 30 en trop, et 2 heures de vrai travail perdues pour la personne qui travaillait jusqu’à 20 heures. Demander au retour, avec une étiquette : 30 minutes en trop, aucune heure perdue, 5 questions posées.`,
      noms: { midi: 'Déjeuner', nuit: 'Une nuit', soir: 'Le soir', nuit2: 'Autre nuit', autre: 'Autre projet' }, q: '?', box: ['Heures en trop', 'Heures perdues', 'Questions'], key: ['travail réel', 'en trop', 'perdu'], foot: 'Sous chaque bougie : l’écart avec le travail réel, en heures' },
    informations: { l: 'fr', title: 'Six moules, huit lampes', header: 'Ce que l’on inscrit, et ce que cela éclaire · exemple construit',
      alt: `Exemple construit. En haut, un casier de six moules étiquetés ; un moule rempli de cire est une information que l’on inscrit. Dessous, huit petites lampes, une par question de gestion ; à côté de chacune, la forme des moules dont elle a besoin. Avec début, fin et client, 2 questions sur 8 ont leur réponse. Avec le type de travail en plus, 6. Avec le reste à faire en plus, 8. La photo de l’écran et la position n’allument aucune des huit lampes.`,
      moules: { debut: 'Début et fin', client: 'Client, projet', type: 'Type de travail', reste: 'Reste à faire', photo: 'Photo d’écran', position: 'Position' }, q: { depasse: 'Quel projet va dépasser ?', corrige: 'Quel client corrige le plus ?', devis: 'Que mettre dans le prochain devis ?', mars: 'Peut-on accepter un travail en mars ?', nonfact: 'Où vont les heures non facturées ?', facture: 'Quelles heures proposer à la facture ?', urgence: 'À quelle heure arrivent les urgences ?', partage: 'Sur combien de projets se partage-t-on ?' }, box: ['Réponses', 'Informations', 'N’éclairent rien'], key: ['a sa réponse', 'dans le noir'], foot: 'À côté de la question : les moules qu’il lui faut' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Time tracking', 'software'], titleSize: 82, subtitle: ['Eight hours a day.', 'For which client?'] },
    moments: { l: 'en', title: 'The same day, noted later', header: 'Twelve activities, four clients, eight hours · constructed example',
      alt: `Constructed example; the rule of forgetting is ours and measures nobody. On the left, a tall candle: the real day, twelve bands of wax for four clients, 480 minutes. In the middle, the twelve activities with their duration: lit candle, activity noted; candle lying down without a wick, activity forgotten. On the right, the candle of the timesheet, always the same height: the forgotten bands take the wax of client A, the largest of the day. Below, the drips in the dish, one for every 5 minutes written under the wrong client. At each change: 12 activities noted, 0 minutes. The same evening: 7, and 50 minutes. On Thursday: 4, and 155 minutes. At the end of the month: 2, and 255 minutes. The total shows 8 hours all four times.`,
      cols: ['The day', 'Twelve activities', 'The timesheet'], client: 'Client', min: (n) => `${n} min`, drops: 'The drips', box: ['Activities noted', 'Minutes misplaced', 'Hours in total'], key: ['Client A', 'Client B', 'Client C', 'Client D', 'noted', 'forgotten'], foot: 'One drip = 5 minutes written under the wrong client' },
    arrondi: { l: 'en', title: 'Twenty durations cut with a knife', header: 'Real duration: 600 minutes, or ten hours · constructed example',
      alt: `Constructed example. Twenty small candles, one per activity, from 3 to 96 minutes, 600 minutes in all. A dark line marks the real duration; the candle is as tall as the rounded duration. At the top, rounding to the nearest; at the bottom, rounding always up. An activity that has dropped to zero is only a puddle of wax without a wick. To the nearest, with a 15-minute step, the total is exact, ${Z(15).pres.total} minutes, and ${Z(15).pres.zeros} activities have disappeared; ${Z(30).pres.zeros} with 30, ${Z(60).pres.zeros} with 60. Always up, nothing disappears, but the total rises: ${Z(15).haut.total} minutes with a 15-minute step, ${Z(30).haut.total} with 30, ${Z(60).haut.total} with 60.`,
      rules: ['To the nearest', 'Always up'], box: ['Minutes noted', 'Gap', 'Down to zero'], key: ['rounded duration', 'real duration', 'zero'], foot: 'Under each candle: the minutes recorded after rounding' },
    signal: { l: 'en', title: 'How high should the ring sit?', header: 'Six projects, one candle per quote · constructed example',
      alt: `Constructed example. Six candles, one per project; the full height stands for the hours sold. The wax burns as hours are used. A metal ring is slipped on at the height of the warning. Each candle is drawn at the moment the warning arrives, with a notch for the end of every week; when a project goes over, the notches continue below the dish. In time means at least two weeks before the project goes over. At 50%: 4 projects warned in time, 2 needless warnings, 0 too late. At 80%: 2, 1 and 2. At 100%: 0, 0 and 4. A second signal, hours used plus hours still needed above the hours sold, gives 4 in time, 0 needless, 0 too late.`,
      noms: { palmier: 'Palm', olivier: 'Olive', figuier: 'Fig', pin: 'Pine', amandier: 'Almond', noyer: 'Walnut' }, res: { temps: 'In time', rien: 'Needless', tard: 'Too late', calme: 'Quiet' }, sem: (n) => `${n} wk`, box: ['In time', 'Needless', 'Too late'], second: ['Second signal: used + still needed > sold', `${signal2.temps} in time · ${signal2.rien} needless · ${signal2.tard} too late`], key: ['the ring', 'the end of a week'], foot: 'Top: hours sold → hours used. Bottom: weeks ahead' },
    minuteur: { l: 'en', title: 'Five timers left running', header: `${heures('en', 750)} of real work, three rules · constructed example`,
      alt: `Constructed example. Five candles, one per timer that was forgotten or ran late. The yellow part is the real work, 12 hours 30 in all; the dark hatched part, the hours too many; the empty outline, the real work lost. Keep everything: 37 hours too many, because of one lunch, two nights and a change of project. Stop at 18:00, with a snuffer: 8 hours 30 too many, and 2 hours of real work lost for the person who was working until 20:00. Ask on return, with a label: 30 minutes too many, no hour lost, 5 questions asked.`,
      noms: { midi: 'Lunch', nuit: 'One night', soir: 'Evening', nuit2: 'Next night', autre: 'Other job' }, q: '?', box: ['Hours too many', 'Hours lost', 'Questions'], key: ['real work', 'too many', 'lost'], foot: 'Under each candle: the gap with the real work, in hours' },
    informations: { l: 'en', title: 'Six moulds, eight lamps', header: 'What is recorded, and what it sheds light on · constructed example',
      alt: `Constructed example. At the top, a rack of six labelled moulds; a mould filled with wax is a piece of information that is recorded. Below, eight small lamps, one per management question; beside each one, the shape of the moulds it needs. With start, end and client, 2 questions out of 8 are answered. With the type of work added, 6. With the hours still needed added, 8. The photo of the screen and the location light none of the eight lamps.`,
      moules: { debut: 'Start and end', client: 'Client, project', type: 'Type of work', reste: 'Still needed', photo: 'Screen photo', position: 'Location' }, q: { depasse: 'Which project will go over?', corrige: 'Who asks for the most corrections?', devis: 'What goes in the next quote?', mars: 'Can we take a new job in March?', nonfact: 'Where do the unbilled hours go?', facture: 'Which hours go on the invoice?', urgence: 'When in the day do urgent jobs come in?', partage: 'How many projects does each person have?' }, box: ['Answered', 'Recorded', 'Shed no light'], key: ['answered', 'in the dark'], foot: 'Beside the question: the moulds it needs' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['برنامج حساب', 'ساعات العمل'], titleSize: 88, subtitle: ['ثماني ساعات في اليوم.', 'فلأي عميل؟'] },
    moments: { l: 'ar', title: 'اليوم نفسه، يُسجَّل لاحقاً', header: 'اثنا عشر نشاطاً، وأربعة عملاء، وثماني ساعات · مثال مركّب',
      alt: `مثال مركّب، وقاعدة النسيان من وضعنا ولا تقيس أحداً. في اليمين شمعة كبيرة: اليوم الحقيقي، اثنتا عشرة طبقة من الشمع لأربعة عملاء، أي 480 دقيقة. وفي الوسط الأنشطة الاثنا عشر ومدة كل منها: شمعة مضاءة تعني نشاطاً مسجّلاً، وشمعة ممدّدة بلا فتيل تعني نشاطاً منسياً. وفي اليسار شمعة ورقة الساعات، بالارتفاع نفسه دائماً: الطبقات المنسية تأخذ شمع العميل أ، وهو الأكبر في ذلك اليوم. وفي الأسفل قطرات في صحن، قطرة لكل خمس دقائق كُتبت لدى العميل الخطأ. عند كل تغيير: 12 نشاطاً مسجّلاً ولا دقيقة خاطئة. وفي المساء نفسه: سبعة أنشطة و50 دقيقة. ويوم الخميس: أربعة أنشطة و155 دقيقة. وفي آخر الشهر: نشاطان و255 دقيقة. والمجموع ثماني ساعات في المرات الأربع.`,
      cols: ['اليوم', 'اثنا عشر نشاطاً', 'ورقة الساعات'], client: 'العميل', letters: { A: 'أ', B: 'ب', C: 'ج', D: 'د' }, min: (n) => (n === 10 ? '10 دقائق' : `${n} دقيقة`), drops: 'القطرات', box: ['أنشطة مسجّلة', 'دقائق لدى غيره', 'مجموع الساعات'], key: ['العميل أ', 'العميل ب', 'العميل ج', 'العميل د', 'مسجّل', 'منسي'], foot: 'القطرة = خمس دقائق كُتبت لدى العميل الخطأ' },
    arrondi: { l: 'ar', title: 'عشرون مدة قُصّت بالسكين', header: 'المدة الحقيقية: 600 دقيقة، أي عشر ساعات · مثال مركّب',
      alt: `مثال مركّب. عشرون شمعة صغيرة، شمعة لكل نشاط، من ثلاث دقائق إلى 96 دقيقة، والمجموع 600 دقيقة. خط داكن يبيّن المدة الحقيقية، وارتفاع الشمعة هو المدة بعد التقريب. في الأعلى التقريب إلى الأقرب، وفي الأسفل التقريب إلى الأعلى دائماً. والنشاط الذي صار صفراً لا يبقى منه إلا بقعة شمع بلا فتيل. مع التقريب إلى الأقرب بخطوة 15 دقيقة يكون المجموع مضبوطاً، ${Z(15).pres.total} دقيقة، وقد اختفت ${nachatAr(Z(15).pres.zeros)}؛ ومع خطوة 30 تختفي ${nachatAr(Z(30).pres.zeros)}، ومع 60 يختفي ${nachatAr(Z(60).pres.zeros)}. ومع التقريب إلى الأعلى لا يختفي شيء، لكن المجموع يرتفع: ${Z(15).haut.total} دقيقة مع خطوة 15، و${Z(30).haut.total} مع 30، و${Z(60).haut.total} مع 60.`,
      rules: ['إلى الأقرب', 'إلى الأعلى دائماً'], box: ['الدقائق المسجّلة', 'الفرق', 'صارت صفراً'], key: ['المدة بعد التقريب', 'المدة الحقيقية', 'صفر'], foot: 'تحت كل شمعة: الدقائق المكتوبة بعد التقريب' },
    signal: { l: 'ar', title: 'على أي ارتفاع نضع الحلقة؟', header: 'ستة مشاريع، وشمعة لكل عرض سعر · مثال مركّب',
      alt: `مثال مركّب. ست شمعات، شمعة لكل مشروع، وارتفاعها الكامل هو الساعات المتفق عليها. يحترق الشمع مع الساعات المستهلكة. وتوضع حلقة معدنية على ارتفاع التنبيه. رُسمت كل شمعة في لحظة وصول التنبيه، مع علامة لنهاية كل أسبوع، وحين يتجاوز المشروع عدد الساعات تستمر العلامات تحت الصحن. «في الوقت المناسب» تعني قبل التجاوز بأسبوعين على الأقل. عند 50%: أربعة مشاريع نُبّه إليها في الوقت المناسب، وتنبيهان بلا داعٍ، ولا شيء بعد فوات الأوان. وعند 80%: مشروعان، وتنبيه واحد، ومشروعان. وعند 100%: لا شيء، ولا شيء، وأربعة. وتنبيه ثانٍ، حين تتجاوز الساعات المستهلكة مع المتبقية ما اتُّفق عليه، يعطي أربعة في الوقت المناسب، ولا شيء بلا داعٍ، ولا شيء بعد فوات الأوان.`,
      noms: { palmier: 'النخلة', olivier: 'الزيتونة', figuier: 'التينة', pin: 'الصنوبرة', amandier: 'اللوزة', noyer: 'الجوزة' }, res: { temps: 'في الوقت', rien: 'بلا داعٍ', tard: 'فات الأوان', calme: 'هادئ' }, sem: (n) => (n === 0 ? 'صفر' : n === 1 ? 'أسبوع' : n === 2 ? 'أسبوعان' : `${arM(n)} أسابيع`), box: ['في الوقت المناسب', 'بلا داعٍ', 'بعد فوات الأوان'], second: ['التنبيه الثاني: المستهلكة + المتبقية أكثر من المتفق عليها', `في الوقت المناسب: ${machrouAr(signal2.temps)}. وما عدا ذلك: لا شيء`], key: ['الحلقة', 'نهاية أسبوع'], foot: 'في الأعلى: المتفق عليها ثم المستهلكة. وفي الأسفل: مدة السبق' },
    minuteur: { l: 'ar', title: 'خمسة مؤقّتات تُركت تعمل', header: '12 ساعة ونصف من العمل الحقيقي، وثلاث قواعد · مثال مركّب',
      alt: `مثال مركّب. خمس شمعات، شمعة لكل مؤقّت نُسي أو طال. الجزء الأصفر هو العمل الحقيقي، ومجموعه 12 ساعة ونصف. والجزء الداكن المخطط هو الساعات الزائدة. والإطار الفارغ هو العمل الحقيقي الضائع. الاحتفاظ بكل شيء: 37 ساعة زائدة، بسبب استراحة غداء وليلتين وتغيير مشروع. الإيقاف في السادسة مساءً بغطاء الشمعة: ثماني ساعات ونصف زائدة، وساعتان ضائعتان من عمل حقيقي لمن كان يعمل حتى الثامنة مساءً. السؤال عند العودة ببطاقة: نصف ساعة زائدة، ولا ساعة ضائعة، وخمسة أسئلة مطروحة.`,
      noms: { midi: 'الغداء', nuit: 'ليلة', soir: 'المساء', nuit2: 'ليلة أخرى', autre: 'مشروع آخر' }, q: '؟', box: ['ساعات زائدة', 'ساعات ضائعة', 'الأسئلة'], key: ['عمل حقيقي', 'زائد', 'ضائع'], foot: 'تحت كل شمعة: الفرق مع العمل الحقيقي، بالساعات' },
    informations: { l: 'ar', title: 'ستة قوالب وثمانية مصابيح', header: 'ما نسجّله، وما يضيئه لنا · مثال مركّب',
      alt: `مثال مركّب. في الأعلى رفّ فيه ستة قوالب تحمل أسماءها، والقالب المملوء بالشمع معلومة نسجّلها. وتحته ثمانية مصابيح صغيرة، مصباح لكل سؤال من أسئلة الإدارة، وبجانب كل سؤال شكل القوالب التي يحتاج إليها. مع البداية والنهاية والعميل يجد سؤالان من ثمانية جواباً. ومع إضافة نوع العمل: ستة أسئلة. ومع إضافة الساعات المتبقية: ثمانية. أما صورة الشاشة والموقع فلا يضيئان أي مصباح من الثمانية.`,
      moules: { debut: 'البداية والنهاية', client: 'العميل أو المشروع', type: 'نوع العمل', reste: 'الساعات المتبقية', photo: 'صورة الشاشة', position: 'الموقع' }, q: { depasse: 'أي مشروع سيتجاوز عدد الساعات؟', corrige: 'أي عميل يطلب أكثر التعديلات؟', devis: 'ماذا نكتب في عرض السعر القادم؟', mars: 'هل نقبل عملاً جديداً في مارس؟', nonfact: 'أين تذهب الساعات غير المفوترة؟', facture: 'أي ساعات نقترح للفاتورة؟', urgence: 'في أي ساعة تصل الطلبات العاجلة؟', partage: 'على كم مشروع يتوزع كل شخص؟' }, box: ['وجدت جواباً', 'معلومات مسجّلة', 'لا تجيب عن شيء'], key: ['له جواب', 'في الظلام'], sur: 'من', foot: 'بجانب السؤال: القوالب التي يحتاج إليها' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };
