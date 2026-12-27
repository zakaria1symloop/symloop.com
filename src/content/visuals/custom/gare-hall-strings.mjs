// Data, arithmetic and words of the figures of gare-hall.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The reception desk, its seven requests, the six people, the seconds, the patience and the four
// breakdowns are constructed examples. The figures, the sentences under them, the captions and the check script all use the
// functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
export const nf = (l, v) => String(v).replace('.', l === 'fr' ? ',' : '.').replace('-', '−');
const R1 = (v) => Math.round(v * 10 + 1e-9) / 10;
// Arabic: a counted noun after a number (one, two, 3 to 10, 11 and more; a decimal takes the singular)
export const arN = (n, sg, one, two, few, many) => { const f = nf('ar', n); return !Number.isInteger(n) || n === 0 ? `${f} ${sg}` : n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? `${f} ${few}` : `${f} ${many}`; };
const hAr = (n) => arN(n, 'ساعة', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة'); const mAr = (n) => arN(n, 'دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة'); const sAr = (n) => arN(n, 'ثانية', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية');
const wAr = (n) => arN(n, 'كلمة', 'كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة');
export const words = { hAr, mAr, sAr, wAr };
const N = '\u00a0'; const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':'); const sep = (l) => (l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (h|min|s|cm)(?![\wé’])/g, `$1${N}$2`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. seven requests on one departure board ──────────────────────────────
// n: people per day, s: seconds at the desk for one of them, p: share in % that finishes alone at the kiosk
export const RQ = ['rdv', 'ou', 'pap', 'dep', 'pay', 'rec', 'dos'];
export const REQ = { rdv: { n: 60, s: 50, p: 80 }, ou: { n: 45, s: 20, p: 80 }, pap: { n: 20, s: 90, p: 60 }, dep: { n: 12, s: 60, p: 50 }, pay: { n: 10, s: 90, p: 20 }, rec: { n: 8, s: 300, p: 5 }, dos: { n: 24, s: 150, p: 5 } };
export const RQ_DEF = { rdv: true, ou: true, pap: true, dep: true, pay: false, rec: false, dos: true };
export const READ1 = 1.5; // seconds of reading added by each button, for every person at the kiosk
export const gainOf = (k) => (REQ[k].n * REQ[k].s * REQ[k].p) / 6000;
const tot = (on) => { const users = on.reduce((m, k) => m + REQ[k].n, 0); const gain = R1(on.reduce((m, k) => m + gainOf(k), 0)); const cost = R1((users * READ1 * on.length) / 60); return { users, gain, cost, net: R1(gain - cost), sec: on.length * READ1 }; };
export const tableau = (s) => { const on = RQ.filter((k) => !!s[k]); const q = tot(on); const diff = Object.fromEntries(on.map((k) => [k, R1(q.net - tot(on.filter((z) => z !== k)).net)])); const bad = on.filter((k) => diff[k] < 0).sort((a, b) => diff[a] - diff[b]); return { on, n: on.length, ...q, diff, worst: bad[0] || null, lose: bad[0] ? -diff[bad[0]] : 0 }; };
export const RN = {
  fr: { rdv: 'j’ai rendez-vous', ou: 'trouver un bureau', pap: 'imprimer mon papier', dep: 'déposer un document', pay: 'payer', rec: 'réclamation', dos: 'question sur mon dossier' },
  en: { rdv: 'I have an appointment', ou: 'find an office', pap: 'print my paper', dep: 'drop off a document', pay: 'pay', rec: 'complaint', dos: 'question about my file' },
  ar: { rdv: 'عندي موعد', ou: 'أين المكتب', pap: 'طباعة ورقتي', dep: 'إيداع وثيقة', pay: 'الدفع', rec: 'شكوى', dos: 'سؤال عن ملفي' },
};
const taSay = (l) => (s) => { const q = tableau(s); const L = q.on.map((k) => RN[l][k]).join(sep(l)); const f = (v) => nf(l, v);
  if (l === 'fr') return `${q.n} ${s2(l, q.n, 'demande cochée', 'demandes cochées')}${q.n ? ` : ${L}` : ''}. Minutes rendues au guichet chaque jour : ${f(q.gain)}. Lecture ajoutée : ${f(q.sec)} s par personne, soit ${f(q.cost)} min pour ${q.users} ${s2(l, q.users, 'personne', 'personnes')}. Reste : ${f(q.net)} min. ${q.worst ? `À retirer d’abord : ${RN.fr[q.worst]}, qui coûte ${f(q.lose)} min de plus que son gain.` : 'À retirer : aucune.'} ${EX.fr}`;
  if (l === 'en') return `${q.n} ${s2(l, q.n, 'request', 'requests')} ticked${q.n ? `: ${L}` : ''}. Minutes given back to the desk each day: ${f(q.gain)}. Reading added: ${f(q.sec)} s per person, that is ${f(q.cost)} min for ${q.users} ${s2(l, q.users, 'person', 'people')}. Left: ${f(q.net)} min. ${q.worst ? `Remove first: ${RN.en[q.worst]}, which costs ${f(q.lose)} min more than it brings.` : 'To remove: none.'} ${EX.en}`;
  return `الطلبات المختارة: ${q.n}${q.n ? ` (${L})` : ''}. الدقائق التي يستعيدها المكتب كل يوم: ${f(q.gain)}. القراءة المضافة: ${sAr(q.sec)} لكل شخص، والمجموع بالدقائق ${f(q.cost)}، وعدد الأشخاص ${q.users}. الباقي بالدقائق: ${f(q.net)}. ${q.worst ? `ما نحذفه أولاً: ${RN.ar[q.worst]}، فكلفته تزيد على نفعه، والفرق بالدقائق ${f(q.lose)}.` : 'ما يُحذف: لا شيء.'} ${EX.ar}`; };

// ── 2. the words on the big sign ──────────────────────────────────────────
export const WPS = 3; export const EG = { min: 5, max: 60, step: 5, def: 25 };
export const PAT = [3, 4, 6, 8, 9, 11, 12, 14, 16, 20]; export const NP = PAT.length;
export const enseigne = (w) => { const t = w / WPS; const here = PAT.map((p) => p >= t); const n = here.filter(Boolean).length; return { t: R1(t), here, n, gone: NP - n }; };
const egSay = (l) => (w) => { const q = enseigne(w); const t = nf(l, q.t);
  if (l === 'fr') return `${w} mots, à ${WPS} mots par seconde : ${t} s de lecture. Encore devant l’écran : ${q.n} sur ${NP}. Déjà ${s2(l, q.gone, 'partie', 'parties')} au guichet : ${q.gone}. ${EX.fr}`;
  if (l === 'en') return `${w} words, at ${WPS} words a second: ${t} s of reading. Still in front of the screen: ${q.n} out of ${NP}. Already gone to the desk: ${q.gone}. ${EX.en}`;
  return `${wAr(w)}، بسرعة ${wAr(WPS)} في الثانية: مدة القراءة ${sAr(q.t)}. من بقي أمام الشاشة: ${q.n} من ${NP}. من ذهب إلى المكتب: ${q.gone}. ${EX.ar}`; };

// ── 3. the height of the button ───────────────────────────────────────────
export const PP = ['enf', 'fau', 'pet', 'gra', 'bra', 'age']; export const HA = { min: 70, max: 170, step: 10, def: 100 };
// comfortable reach of each person of the example, in cm from the floor
export const REACH = { enf: [60, 110], fau: [40, 120], pet: [70, 150], gra: [90, 180], bra: [80, 140], age: [80, 120] };
export const BAND = [Math.max(...PP.map((k) => REACH[k][0])), Math.min(...PP.map((k) => REACH[k][1]))];
// U.S. Access Board, guide on operable parts: 15 to 48 inches, unobstructed; here in whole centimetres, as a design reference
export const GUIDE = [15, 48].map((i) => Math.round(i * 2.54));
export const hauteur = (h) => { const yes = PP.filter((k) => h >= REACH[k][0] && h <= REACH[k][1]); return { yes, no: PP.filter((k) => !yes.includes(k)), n: yes.length, gap: h < BAND[0] ? BAND[0] - h : h > BAND[1] ? h - BAND[1] : 0 }; };
export const PN = {
  fr: { enf: 'enfant de 7 ans', fau: 'personne en fauteuil', pet: 'adulte de petite taille', gra: 'adulte de grande taille', bra: 'personne portant un enfant', age: 'personne âgée' },
  en: { enf: 'child of 7', fau: 'person in a wheelchair', pet: 'short adult', gra: 'tall adult', bra: 'person carrying a child', age: 'older person' },
  ar: { enf: 'طفل في السابعة', fau: 'شخص على كرسي متحرك', pet: 'راشد قصير القامة', gra: 'راشد طويل القامة', bra: 'شخص يحمل طفلاً', age: 'شخص مسنّ' },
};
const haSay = (l) => (h) => { const q = hauteur(h); const Y = q.yes.map((k) => PN[l][k]).join(sep(l)); const Z = q.no.map((k) => PN[l][k]).join(sep(l)); const [a, b] = BAND;
  if (l === 'fr') return `Bouton à ${h} cm du sol : ${q.n} ${s2(l, q.n, 'personne', 'personnes')} sur ${PP.length} l’${s2(l, q.n, 'atteint', 'atteignent')} sans effort (${Y}). ${Z ? `Restent dehors : ${Z}.` : 'Personne ne reste dehors.'} Distance à la bande commune, ${a} à ${b} cm : ${q.gap} cm. ${EX.fr}`;
  if (l === 'en') return `Button at ${h} cm from the floor: ${q.n} ${s2(l, q.n, 'person', 'people')} out of ${PP.length} ${s2(l, q.n, 'reaches', 'reach')} it without strain (${Y}). ${Z ? `Left out: ${Z}.` : 'Nobody is left out.'} Distance to the shared band, ${a} to ${b} cm: ${q.gap} cm. ${EX.en}`;
  return `ارتفاع الزر عن الأرض ${h} سم. من يبلغه دون عناء: ${q.n} من ${PP.length} (${Y}). ${Z ? `من لا يبلغه: ${Z}.` : 'لا أحد يبقى خارجاً.'} البعد عن النطاق المشترك، من ${a} إلى ${b} سم: ${q.gap} سم. ${EX.ar}`; };

// ── 4. the screen that goes back to zero ──────────────────────────────────
export const RE = { min: 10, max: 120, step: 10, def: 40 };
export const PAUSE = [6, 9, 12, 14, 18, 23, 27, 34, 38, 46, 58, 75]; export const GAP = [4, 13, 17, 26, 35, 38, 47, 66, 84, 95, 104, 112]; export const N12 = PAUSE.length;
export const retour = (t) => { const cut = PAUSE.map((p) => p > t); const see = GAP.map((g) => g < t); return { cut, see, nc: cut.filter(Boolean).length, ns: see.filter(Boolean).length }; };
// the way out of the text: a question after ASK seconds that covers the screen, then WAIT seconds before erasing (WAIT2: the longer choice)
export const ASK = 20; export const WAIT = 10; export const WAIT2 = 20; export const NOPRESS = [13, 38, 66, 104];
export const issue = () => ({ asked: PAUSE.filter((p) => p > ASK).length, see: GAP.filter((g) => g < ASK).length, meet: GAP.filter((g) => g >= ASK && g < ASK + WAIT).length, meet2: GAP.filter((g) => g >= ASK && g < ASK + WAIT2).length, press: N12 - NOPRESS.length, left: NOPRESS.length, seeP: NOPRESS.filter((g) => g < ASK).length, meetP: NOPRESS.filter((g) => g >= ASK && g < ASK + WAIT).length, meetP2: NOPRESS.filter((g) => g >= ASK && g < ASK + WAIT2).length });
const reSay = (l) => (t) => { const q = retour(t);
  if (l === 'fr') return `Retour à zéro après ${t} s sans toucher. Personnes encore là et coupées : ${q.nc} sur ${N12}. Personnes suivantes qui voient l’écran d’avant : ${q.ns} sur ${N12}. ${EX.fr}`;
  if (l === 'en') return `Back to zero after ${t} s without a touch. People still there and cut off: ${q.nc} out of ${N12}. Next visitors who see the previous screen: ${q.ns} out of ${N12}. ${EX.en}`;
  return `العودة إلى الصفر بعد ${sAr(t)} بلا لمس. من قُطع عليه وهو ما زال هنا: ${q.nc} من ${N12}. من رأى شاشة الشخص السابق: ${q.ns} من ${N12}. ${EX.ar}`; };

// ── 5. a week of fifty open hours, four breakdowns ────────────────────────
export const SI_OPT = ['no', 'ma', 'si', 're']; export const SI_DEF = 'ma'; export const OPEN = 8; export const DAYH = 10; export const WEEK = 5; export const HOURS = DAYH * WEEK;
// start, in open minutes since the first opening; fix: open minutes of work once somebody knows
export const BR = [{ k: 'app', at: 6 * 60, fix: 30 }, { k: 'cab', at: 17 * 60, fix: 30 }, { k: 'pap', at: 26 * 60, fix: 30 }, { k: 'ecr', at: 35 * 60, fix: 300 }];
export const VIS = 8 * 60; export const SIGN = 5; export const MISS = 2; export const BOOT = 5;
export const silence = (o) => { const L = BR.map((b) => { const known = o === 'no' ? b.at + VIS : o === 'ma' ? Math.ceil((b.at + 1) / (DAYH * 60)) * DAYH * 60 : b.at + SIGN * MISS; const self = o === 're' && b.k === 'app'; const end = Math.min(known + (self ? BOOT : b.fix), HOURS * 60); return { ...b, known, self, end, out: end - b.at }; }); return { L, out: L.reduce((m, b) => m + b.out, 0) }; };
export const dayOf = (m) => Math.floor(m / (DAYH * 60)); export const hourOf = (m) => OPEN + (m % (DAYH * 60)) / 60;
export const hm = (l, min) => { const h = Math.floor(min / 60); const m = min % 60; if (l === 'ar') return h && m ? `${hAr(h)} و${mAr(m)}` : h ? hAr(h) : mAr(m); if (!h) return `${m} min`; return m ? (l === 'fr' ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h ${m} min`) : `${h} h`; };
export const SN = {
  fr: { no: 'Personne ne regarde', ma: 'Un passage chaque matin', si: 'Un signe de vie toutes les 5 minutes', re: 'Signe de vie et redémarrage' },
  en: { no: 'Nobody looks', ma: 'A check every morning', si: 'A sign of life every 5 minutes', re: 'Sign of life and restart' },
  ar: { no: 'لا أحد يراقب', ma: 'مرور كل صباح', si: 'إشارة حياة كل 5 دقائق', re: 'إشارة حياة وإعادة تشغيل' },
};
export const BN = {
  fr: { app: 'application figée', cab: 'câble débranché', pap: 'plus de papier', ecr: 'écran mort' },
  en: { app: 'frozen application', cab: 'cable pulled out', pap: 'no more paper', ecr: 'dead screen' },
  ar: { app: 'تطبيق متجمّد', cab: 'كابل منزوع', pap: 'نفاد الورق', ecr: 'شاشة ميتة' },
};
export const HAND = BR.filter((b) => b.k !== 'app').map((b) => b.k);
const siSay = (l) => (o) => { const q = silence(o); const L = q.L.map((b) => `${BN[l][b.k]} ${hm(l, b.out)}`).join(sep(l)); const H = HAND.map((k) => BN[l][k]).join(sep(l)); const self = q.L.some((b) => b.self);
  if (l === 'fr') return `${SN.fr[o]} : ${hm(l, q.out)} hors service sur ${HOURS} h d’ouverture (${L}). ${self ? 'Réparée sans personne : l’application figée.' : 'Réparée sans personne : aucune panne.'} Il faut toujours une main pour : ${H}. ${EX.fr}`;
  if (l === 'en') return `${SN.en[o]}: ${hm(l, q.out)} out of order in ${HOURS} opening hours (${L}). ${self ? 'Repaired with nobody there: the frozen application.' : 'Repaired with nobody there: no breakdown.'} A hand is always needed for: ${H}. ${EX.en}`;
  return `${SN.ar[o]}: مدة التوقف ${hm(l, q.out)}، ومجموع ساعات الفتح ${HOURS} (${q.L.map((b) => `${BN.ar[b.k]}: ${hm(l, b.out)}`).join('؛ ')}). ${self ? 'ما أُصلح دون أحد: التطبيق المتجمّد.' : 'ما أُصلح دون أحد: لا شيء.'} وما يحتاج دائماً إلى يد: ${H}. ${EX.ar}`; };

// ── lists used by the captions and the descriptions ───────────────────────
export const listTableau = (l) => RQ.map((k) => `${RN[l][k]}${col(l)} ${REQ[k].n} × ${REQ[k].s} s × ${REQ[k].p}${l === 'fr' ? N : ''}% = ${nf(l, gainOf(k))} min`).join(semi(l));
export const listTableauAr = RQ.map((k) => `${RN.ar[k]}: ${REQ[k].n} / ${REQ[k].s} / ${REQ[k].p}% / ${nf('ar', gainOf(k))}`).join('؛ ');
export const listEnseigne = (l) => [5, 15, 25, 40, 60].map((w) => `${w}${col(l)} ${nf(l, enseigne(w).t)} / ${enseigne(w).n}`).join(semi(l));
export const listReach = (l) => PP.map((k) => `${PN[l][k]}${col(l)} ${REACH[k][0]}–${REACH[k][1]}`).join(semi(l));
export const listHauteur = (l) => span(HA.min, HA.max, HA.step).map((h) => `${h}${col(l)} ${hauteur(h).n}`).join(semi(l));
export const listRetour = (l) => span(RE.min, RE.max, RE.step).map((t) => `${t}${col(l)} ${retour(t).nc} / ${retour(t).ns}`).join(semi(l));
export const listSilence = (l) => SI_OPT.map((o) => `${SN[l][o].charAt(0).toLowerCase()}${SN[l][o].slice(1)}${col(l)} ${hm(l, silence(o).out)}`).join(semi(l));

// ── the sixty words of the sign, five on each line ────────────────────────
export const SIGNW = {
  fr: ['Bienvenue. Touchez votre demande ici.', 'Rendez-vous, bureau, papier, dépôt, autre.', 'Cette borne est à votre', 'service pendant nos heures d’ouverture.', 'Préparez votre convocation et vos', 'papiers avant de commencer, merci.', 'Votre demande sera ensuite transmise', 'au service qui la traite.', 'Nos équipes font tout leur', 'possible pour réduire votre attente.', 'En cas de difficulté, adressez-vous', 'à la personne de l’accueil.'],
  en: ['Welcome. Touch your request here.', 'Appointment, office, paper, document, other.', 'This kiosk is at your', 'service during our opening hours.', 'Have your letter and your', 'papers ready before starting, please.', 'Your request will then be', 'sent to the right department.', 'Our teams do everything they', 'can to shorten your wait.', 'If you have any difficulty,', 'please ask at the desk.'],
  ar: ['مرحباً بكم. المسوا طلبكم هنا.', 'موعد، مكتب، ورقة، وثيقة، غيرها.', 'هذا الكشك في خدمتكم طوال', 'ساعات العمل من كل يوم.', 'حضّروا رسالة الموعد وأوراقكم كلها', 'قبل أن تبدؤوا، وشكراً لكم.', 'بعد ذلك يُرسَل طلبكم إلى', 'المصلحة التي تتكفّل بمعالجته مباشرة.', 'وتبذل فرقنا كل ما في', 'وسعها لتقليص مدة الانتظار عندكم.', 'وإن واجهتكم أي صعوبة فتوجّهوا', 'إلى الشخص الموجود في الاستقبال.'],
};

const CONTROLS0 = {
  fr: {
    tableau: { label: 'Les demandes du premier écran', options: RN.fr, say: taSay('fr') },
    enseigne: { label: 'Mots sur le premier écran', format: (v) => String(v), say: egSay('fr') },
    hauteur: { label: 'Hauteur du bouton principal', format: (v) => `${v} cm`, say: haSay('fr') },
    retour: { label: 'Secondes avant le retour à zéro', format: (v) => `${v} s`, say: reSay('fr') },
    silence: { label: 'Qui s’aperçoit de la panne', options: SN.fr, say: siSay('fr') },
  },
  en: {
    tableau: { label: 'Requests on the first screen', options: RN.en, say: taSay('en') },
    enseigne: { label: 'Words on the first screen', format: (v) => String(v), say: egSay('en') },
    hauteur: { label: 'Height of the main button', format: (v) => `${v} cm`, say: haSay('en') },
    retour: { label: 'Seconds before going back to zero', format: (v) => `${v} s`, say: reSay('en') },
    silence: { label: 'Who notices the breakdown', options: SN.en, say: siSay('en') },
  },
  ar: {
    tableau: { label: 'طلبات الشاشة الأولى', options: RN.ar, say: taSay('ar') },
    enseigne: { label: 'كلمات الشاشة الأولى', format: (v) => String(v), say: egSay('ar') },
    hauteur: { label: 'ارتفاع الزر الرئيسي', format: (v) => `${v} سم`, say: haSay('ar') },
    retour: { label: 'الثواني قبل العودة إلى الصفر', format: (v) => `${v} ث`, say: reSay('ar') },
    silence: { label: 'من ينتبه إلى العطل', options: SN.ar, say: siSay('ar') },
  },
};
export const CONTROLS = { ...CONTROLS0, fr: typo(CONTROLS0.fr) };

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Accueils, hôtels, musées, magasins · 2027', title: ['Borne', 'interactive'], titleSize: 124, subtitle: ['Elle est seule sur le quai.', 'Qui verra qu’elle s’est arrêtée ?'], board: ['BONJOUR', 'مرحباً', 'HELLO'] },
    tableau: { l: 'fr', title: 'Que mettre sur le premier écran ?', header: 'Une demande cochée retourne son volet', alt: `Un grand tableau des départs à volets, sept lignes, une par demande. Une demande cochée montre les minutes qu’elle rend au guichet. En bas, les minutes rendues, les minutes de lecture ajoutées et ce qui reste. Par jour, personnes × secondes × part qui finit seule · ${listTableau('fr')}. Exemple construit.`, col: ['Demande', 'par jour', 'rend'], name: { rdv: 'J’ai rendez-vous', ou: 'Trouver un bureau', pap: 'Imprimer un papier', dep: 'Déposer un papier', pay: 'Payer', rec: 'Réclamation', dos: 'Mon dossier' }, out: 'à retirer', min: 'min', gain: 'Minutes rendues', cost: 'Lecture ajoutée', net: 'Reste, en min', sec: 'par personne', btn: ['bouton', 'boutons'], foot: `Hypothèse : ${nf('fr', READ1)} s de lecture par bouton.` },
    enseigne: { l: 'fr', title: 'Soixante mots, dix personnes', header: 'Chaque ligne ajoute cinq mots, et vide le banc', alt: `Une grande enseigne émaillée se remplit de mots, cinq par ligne. Sur le banc, dix personnes attendent ; celles qui n’ont plus de patience se lèvent. Mots, puis secondes de lecture / personnes encore là sur ${NP} · ${listEnseigne('fr')}. Exemple construit.`, w: 'mots', s: 's', t: 'de lecture', here: 'encore là', of: `sur ${NP}`, pat: 'Patience de chaque personne, en secondes', foot: `Hypothèse : ${WPS} mots lus par seconde, debout.` },
    hauteur: { l: 'fr', title: 'À quelle hauteur est le bouton ?', header: 'La barre glisse. Trait vertical : portée de chacun', alt: `Six silhouettes contre un mur carrelé avec une échelle de hauteur. Une barre porte le bouton principal et glisse de 70 à 170 cm. Portée confortable en cm · ${listReach('fr')}. Hauteur du bouton, puis nombre de personnes qui l’atteignent sur ${PP.length} · ${listHauteur('fr')}. Exemple construit.`, who: { enf: ['enfant', 'de 7 ans'], fau: ['en', 'fauteuil'], pet: ['petite', 'taille'], gra: ['grande', 'taille'], bra: ['enfant', 'au bras'], age: ['personne', 'âgée'] }, yes: 'oui', no: 'non', cm: 'cm', btn: 'Bouton à', reach: 'L’atteignent', of: `sur ${PP.length}`, gap: 'Écart à la bande', foot: `Bande claire : ${BAND[0]} à ${BAND[1]} cm, les six l’atteignent.` },
    retour: { l: 'fr', title: 'Quand faut-il tout effacer ?', header: 'L’aiguille compte les secondes sans toucher', alt: `Une horloge de quai dont l’aiguille rouge balaie les secondes choisies, et deux quais de douze voyageurs. En haut, des personnes encore là, avec leur plus longue pause ; en bas, des départs, avec les secondes avant la personne suivante. Secondes, puis personnes coupées / personnes qui voient l’écran d’avant, sur ${N12} · ${listRetour('fr')}. Exemple construit.`, s: 's', q1: 'Quai 1 · encore là', q2: 'Quai 2 · déjà partis', c1: 'coupés', c2: 'vus', k1: 'Leur plus longue pause, en secondes', k2: 'Secondes avant la personne suivante', of: `sur ${N12}`, big: ['sans toucher,', 'et l’écran', 's’efface'], foot: 'Croix : coupé, ou écran vu par la suivante.' },
    silence: { l: 'fr', title: 'Une semaine de cinquante heures', header: 'Dans le tunnel, la borne ne sert personne', alt: `Une semaine dessinée comme cinq voies de dix heures, de 8 h à 18 h. Quatre pannes : application figée, câble débranché, plus de papier, écran mort. Un tunnel sombre couvre les heures hors service. Heures hors service sur ${HOURS} · ${listSilence('fr')}. Exemple construit.`, day: ['Jour 1', 'Jour 2', 'Jour 3', 'Jour 4', 'Jour 5'], h: 'h', self: 'un redémarrage suffit', hand: 'il faut une main', ok: 'rien ne casse ce jour-là', out: 'Hors service', of: `sur ${HOURS} h`, who: 'Qui s’en aperçoit', foot: 'Ouvert de 8 h à 18 h, heures fermées non comptées.' },
  },
  en: {
    cover: { eyebrow: 'Receptions, hotels, museums, shops · 2027', title: ['Interactive', 'kiosk'], titleSize: 124, subtitle: ['It stands alone on the platform.', 'Who will see that it stopped?'], board: ['HELLO', 'مرحباً', 'BONJOUR'] },
    tableau: { l: 'en', title: 'What goes on the first screen?', header: 'A ticked request turns its flap over', alt: `A large split-flap departure board, seven rows, one per request. A ticked request shows the minutes it gives back to the desk. At the foot, the minutes given back, the minutes of reading added and what is left. Per day, people × seconds × share that finishes alone · ${listTableau('en')}. Constructed example.`, col: ['Request', 'a day', 'gives'], name: { rdv: 'My appointment', ou: 'Find an office', pap: 'Print my paper', dep: 'Drop off a paper', pay: 'Pay', rec: 'Complaint', dos: 'My file' }, out: 'remove', min: 'min', gain: 'Minutes given back', cost: 'Reading added', net: 'Left, in min', sec: 'per person', btn: ['button', 'buttons'], foot: `Assumption: ${READ1} s of reading per button.` },
    enseigne: { l: 'en', title: 'Sixty words, ten people', header: 'Each line adds five words, and empties the bench', alt: `A large enamel sign fills with words, five per line. On the bench, ten people wait; those who run out of patience stand up. Words, then seconds of reading / people still there out of ${NP} · ${listEnseigne('en')}. Constructed example.`, w: 'words', s: 's', t: 'of reading', here: 'still there', of: `out of ${NP}`, pat: 'Patience of each person, in seconds', foot: `Assumption: ${WPS} words read per second, standing.` },
    hauteur: { l: 'en', title: 'How high is the button?', header: 'The bar slides. Vertical line: each person’s reach', alt: `Six silhouettes against a tiled wall with a height scale. A bar carries the main button and slides from 70 to 170 cm. Comfortable reach in cm · ${listReach('en')}. Height of the button, then number of people who reach it out of ${PP.length} · ${listHauteur('en')}. Constructed example.`, who: { enf: ['child', 'of 7'], fau: ['wheel-', 'chair'], pet: ['short', 'adult'], gra: ['tall', 'adult'], bra: ['carries', 'a child'], age: ['older', 'person'] }, yes: 'yes', no: 'no', cm: 'cm', btn: 'Button at', reach: 'Reach it', of: `out of ${PP.length}`, gap: 'Off the band by', foot: `Pale band: ${BAND[0]} to ${BAND[1]} cm, all six reach it.` },
    retour: { l: 'en', title: 'When should it all be erased?', header: 'The hand counts the seconds without a touch', alt: `A platform clock whose red hand sweeps the chosen seconds, and two platforms of twelve travellers. Above, people still there, with their longest pause; below, departures, with the seconds before the next person. Seconds, then people cut off / people who see the previous screen, out of ${N12} · ${listRetour('en')}. Constructed example.`, s: 's', q1: 'Platform 1 · still there', q2: 'Platform 2 · already gone', c1: 'cut off', c2: 'seen', k1: 'Their longest pause, in seconds', k2: 'Seconds before the next person', of: `out of ${N12}`, big: ['without a touch,', 'and the screen', 'is erased'], foot: 'Cross: cut off, or screen seen by the next person.' },
    silence: { l: 'en', title: 'A week of fifty hours', header: 'In the tunnel, the kiosk serves nobody', alt: `A week drawn as five tracks of ten hours, from 8:00 to 18:00. Four breakdowns: frozen application, cable pulled out, no more paper, dead screen. A dark tunnel covers the hours out of order. Hours out of order in ${HOURS} · ${listSilence('en')}. Constructed example.`, day: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'], h: ':00', self: 'a restart is enough', hand: 'a hand is needed', ok: 'nothing breaks on this day', out: 'Out of order', of: `in ${HOURS} h`, who: 'Who notices', foot: 'Open 8:00 to 18:00, closed hours not counted.' },
  },
  ar: {
    cover: { eyebrow: 'استقبال وفنادق ومتاحف ومحلات · 2027', title: ['كشك الخدمة', 'الذاتية'], titleSize: 128, subtitle: ['وحده على الرصيف.', 'فمن ينتبه إن توقّف؟'], board: ['مرحباً', 'BONJOUR', 'HELLO'] },
    tableau: { l: 'ar', title: 'ماذا نضع على الشاشة الأولى؟', header: 'كل طلب نختاره يقلب لوحته', alt: `لوحة مواعيد كبيرة بألواح تنقلب، فيها سبعة أسطر، سطر لكل طلب. الطلب المختار يُظهر الدقائق التي يعيدها إلى المكتب. وفي الأسفل الدقائق المستعادة ودقائق القراءة المضافة والباقي. في اليوم: الأشخاص / الثواني / نسبة من ينهي وحده / الدقائق المستعادة · ${listTableauAr}. مثال مركّب.`, col: ['الطلب', 'في اليوم', 'بالدقائق'], name: { rdv: 'عندي موعد', ou: 'أين المكتب؟', pap: 'طباعة ورقتي', dep: 'إيداع وثيقة', pay: 'الدفع', rec: 'شكوى', dos: 'سؤال عن ملفي' }, out: 'يُحذف', min: '', gain: 'دقائق مستعادة', cost: 'قراءة مضافة', net: 'الباقي بالدقائق', sec: 'لكل شخص', btn: ['الأزرار'], foot: `الافتراض: ${sAr(READ1)} من القراءة لكل زر.` },
    enseigne: { l: 'ar', title: 'ستون كلمة وعشرة أشخاص', header: 'كل سطر يضيف خمس كلمات ويُفرغ المقعد', alt: `لافتة كبيرة مطلية بالمينا تمتلئ بالكلمات، خمس في كل سطر. وعلى المقعد عشرة أشخاص ينتظرون، ومن نفد صبره يقوم. عدد الكلمات، ثم ثواني القراءة / من بقي من ${NP} · ${listEnseigne('ar')}. مثال مركّب.`, w: 'الكلمات', s: 'ث', t: 'مدة القراءة', here: 'ما زالوا هنا', of: `من ${NP}`, pat: 'صبر كل شخص بالثواني', foot: `الافتراض: ${wAr(WPS)} في الثانية لمن يقرأ واقفاً.` },
    hauteur: { l: 'ar', title: 'على أي ارتفاع يكون الزر؟', header: 'القضيب ينزلق، والخط العمودي مدى يد كل شخص', alt: `ستة أشخاص أمام جدار مبلّط عليه سلّم ارتفاع. قضيب يحمل الزر الرئيسي وينزلق من 70 إلى 170 سم. مدى اليد المريح بالسنتيمتر · ${listReach('ar')}. ارتفاع الزر، ثم عدد من يبلغه من ${PP.length} · ${listHauteur('ar')}. مثال مركّب.`, who: { enf: ['طفل في', 'السابعة'], fau: ['كرسي', 'متحرك'], pet: ['قصير', 'القامة'], gra: ['طويل', 'القامة'], bra: ['يحمل', 'طفلاً'], age: ['شخص', 'مسنّ'] }, yes: 'نعم', no: 'لا', cm: 'سم', btn: 'ارتفاع الزر', reach: 'من يبلغه', of: `من ${PP.length}`, gap: 'البعد عن النطاق', foot: `النطاق الفاتح: من ${BAND[0]} إلى ${BAND[1]} سم، يبلغه الستة.` },
    retour: { l: 'ar', title: 'متى نمسح كل شيء؟', header: 'العقرب يعدّ الثواني التي تمرّ بلا لمس', alt: `ساعة رصيف يمسح عقربها الأحمر الثواني المختارة، ورصيفان في كل منهما اثنا عشر مسافراً. في الأعلى أشخاص ما زالوا هنا مع أطول توقف لكل منهم، وفي الأسفل من غادروا مع الثواني قبل وصول الشخص التالي. الثواني، ثم من قُطع عليهم / من رأوا الشاشة السابقة، من ${N12} · ${listRetour('ar')}. مثال مركّب.`, s: 'ث', q1: 'الرصيف 1 · ما زالوا هنا', q2: 'الرصيف 2 · غادروا', c1: 'قُطع عليهم', c2: 'شاشة رآها غيرهم', k1: 'أطول توقف لكل شخص، بالثواني', k2: 'الثواني قبل وصول الشخص التالي', of: `من ${N12}`, big: ['بلا لمس،', 'ثم تُمسح', 'الشاشة'], foot: 'علامة الخطأ: قُطع عليه، أو رأى التالي شاشته.' },
    silence: { l: 'ar', title: 'أسبوع من خمسين ساعة', header: 'في النفق، لا يخدم الكشك أحداً', alt: `أسبوع مرسوم على شكل خمس سكك، في كل منها عشر ساعات، من 8 إلى 18. أربعة أعطال: تطبيق متجمّد، وكابل منزوع، ونفاد الورق، وشاشة ميتة. ونفق داكن يغطي ساعات التوقف. مدة التوقف من ${HOURS} ساعة · ${listSilence('ar')}. مثال مركّب.`, day: ['اليوم 1', 'اليوم 2', 'اليوم 3', 'اليوم 4', 'اليوم 5'], h: '', self: 'تكفي إعادة التشغيل', hand: 'يحتاج إلى يد', ok: 'لا عطل في هذا اليوم', out: 'مدة التوقف', of: `من ${HOURS} ساعة`, who: 'من ينتبه', foot: 'الفتح من 8 إلى 18، ولا نحسب ساعات الإغلاق.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
