// Data, arithmetic and words of the figures of ecluse.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The payments, the people, the amounts in dinars, the hours and the seconds are constructed examples;
// no amount here is a fee, a commission or a tariff. The figures, the sentences under them, the captions and the check script
// all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const sum = (L) => L.reduce((a, b) => a + b, 0);
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// amounts: 12 500 DA in French, 12,500 DA in English, 12 500 and the right form of the noun in Arabic
export const grp = (l, n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, l === 'en' ? ',' : N);
const dzNoun = (n) => { const r = n % 100; return r >= 3 && r <= 10 ? 'دنانير' : r >= 11 ? 'ديناراً' : 'دينار'; };
export const da = (l, n) => (l === 'ar' ? (n === 0 ? 'لا شيء' : `${grp(l, n)} ${dzNoun(n)}`) : `${grp(l, n)}${N}DA`);
// Arabic: small counts in words, then the right form of the noun
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const cnt = (n, none, one, two, few, many, sg, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const payAr = (n) => cnt(n, 'لا دفعة', 'دفعة واحدة', 'دفعتان', 'دفعات', 'دفعة', 'دفعة', arF);
const protAr = (n) => cnt(n, 'لا حماية', 'حماية واحدة', 'حمايتان', 'حمايات', 'حماية', 'حماية', arF);
export const persAr = (n) => cnt(n, 'لا أحد', 'شخص واحد', 'شخصان', 'أشخاص', 'شخصاً', 'شخص', arM);
const doorAr = (n) => cnt(n, 'لا باب', 'باب واحد', 'بابان', 'أبواب', 'باباً', 'باب', arM);
const codeAr = (n) => cnt(n, 'لا مرة', 'مرة واحدة', 'مرتان', 'مرات', 'مرة', 'مرة', arF);
export const secAr = (n) => cnt(n, 'صفر', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية', 'ثانية', arF);
export const hourAr = (n) => cnt(n, 'صفر', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة', 'ساعة', arF);
const fileAr = (n) => cnt(n, 'لا ملف', 'ملف واحد', 'ملفان', 'ملفات', 'ملفاً', 'ملف', arM);
// hours with a half: 9 h 30, 9.5 hours, تسع ساعات ونصف
export const dur = (l, h) => { const w = Math.floor(h); const half = h !== w; return l === 'fr' ? `${w}${N}h${half ? `${N}30` : ''}` : l === 'en' ? `${half ? h.toFixed(1) : w} ${h === 1 ? 'hour' : 'hours'}` : `${hourAr(w)}${half ? ' ونصف' : ''}`; };
const low = (l, w) => (l === 'ar' ? w : w[0].toLowerCase() + w.slice(1));
const list = (l, L) => L.map((w) => low(l, w)).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ');
// French: a non-breaking space before : ; ? ! and inside « », and between a number and its unit, everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (h|min|s|DA)(?![\wé’])/g, `$1${N}$2`).replace(/(\d) (?=\d{3}(?!\d))/g, `$1${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. forty payments of an evening of bad network ────────────────────────
// o nothing happens · d double press · r the second press hides the first answer · l the answer is lost on the way back
// u the partner's answer is lost · p phone switched off, the person pays again · q phone switched off, the person leaves
// t two purchases at the same moment on a balance that can pay only one · s stop between the two sides · b the same, then a second press
const ROW = 'o350 l1800 o600 d1200 t2400 o900 u3100 o450 s1500 p2200 o800 r700 l950 o1100 d400 q1300 o2600 t1900 u850 o300 l2750 s600 d3300 o1400 p1050 b2100 o500 r1650 l400 u1200 o2300 t3500 p750 o150 s2900 l1250 q500 d1900 r2450 u650';
export const PAY = ROW.split(' ').map((w, i) => ({ id: i + 1, k: w[0], da: Number(w.slice(1)) }));
export const PR = ['num', 'deux', 'reserve', 'demande', 'redonne', 'reprend']; export const PR_DEF = { num: true, deux: true };
// what each payment becomes with the protections s
export const fate = (k, s) => {
  if (k === 'o') return 'ok';
  if (k === 'd') return s.num ? 'ok' : 'dbl';
  if (k === 'r') return !s.num ? 'dbl' : s.redonne ? 'ok' : 'unk';
  if (k === 'l') return s.num ? (s.demande || s.redonne ? 'ok' : 'unk') : s.demande ? 'unk' : 'dbl';
  if (k === 'u') return !s.demande ? 'dbl' : s.num ? 'ok' : 'unk';
  if (k === 'p') return !s.reprend ? 'dbl' : s.num ? 'ok' : 'unk';
  if (k === 'q') return s.reprend && s.num ? 'ok' : 'unk';
  if (k === 't') return s.reserve ? 'ok' : 'half';
  if (k === 's') return s.deux ? 'ok' : 'half';
  return !s.deux ? 'half' : s.num ? 'ok' : 'dbl';
};
export const soir = (s) => { const rows = PAY.map((p) => fate(p.k, s)); const n = (k) => rows.filter((r) => r === k).length; return { on: PR.filter((k) => !!s[k]), rows, ok: n('ok'), dbl: n('dbl'), half: n('half'), unk: n('unk'), da: sum(PAY.filter((p, i) => rows[i] !== 'ok').map((p) => p.da)) }; };
export const PRN = {
  fr: { num: 'Un numéro par intention', deux: 'Les deux côtés écrits ensemble', reserve: 'Le montant réservé d’abord', demande: 'Dans le doute, on demande', redonne: 'La réponse déjà donnée est redonnée', reprend: 'L’application reprend le paiement en cours' },
  en: { num: 'One number per intention', deux: 'Both sides written together', reserve: 'The amount reserved first', demande: 'When in doubt, it asks', redonne: 'The answer already given is given again', reprend: 'The app resumes the payment in progress' },
  ar: { num: 'رقم لكل نية دفع', deux: 'الجانبان يُكتبان معاً', reserve: 'المبلغ يُحجز أولاً', demande: 'عند الشك، يسأل النظام', redonne: 'الجواب السابق يُعاد كما هو', reprend: 'التطبيق يستأنف الدفعة الجارية' },
};
const prSay = (l) => (s) => { const q = soir(s); const k = q.on.length; const T = PAY.length; const J = list(l, q.on.map((x) => PRN[l][x])); const all = k === PR.length;
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'protection', 'protections')} en place sur ${PR.length} : ${J}.` : 'Aucune protection en place.'} Sur ${T} paiements, justes : ${q.ok} ; doublés : ${q.dbl} ; incomplets : ${q.half} ; sans réponse pour le client : ${q.unk}. À rechercher à la main : ${da(l, q.da)}. ${all ? 'Zéro sur cette liste n’est pas une preuve : il reste tout ce qu’elle ne contient pas.' : s.num ? 'Chaque protection absente laisse passer son propre incident.' : 'Sans numéro, un second appui devient un second paiement, et le système ne sait pas de quel paiement parler.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'protection', 'protections')} in place out of ${PR.length}: ${J}.` : 'No protection in place.'} Out of ${T} payments, right: ${q.ok}; doubled: ${q.dbl}; incomplete: ${q.half}; unanswered for the customer: ${q.unk}. To look for by hand: ${da(l, q.da)}. ${all ? 'Zero on this list is not a proof: everything the list does not contain remains.' : s.num ? 'Each missing protection lets its own incident through.' : 'Without a number, a second press is a second payment, and a question has nothing to refer to.'} ${EX.en}`;
  return `${k ? `الحمايات الموجودة من أصل ست: ${protAr(k)}: ${J}.` : 'لا توجد أي حماية.'} من بين ${T} دفعة، الصحيحة: ${payAr(q.ok)}؛ والمكرّرة: ${payAr(q.dbl)}؛ والناقصة: ${payAr(q.half)}؛ والتي بقيت بلا جواب للزبون: ${payAr(q.unk)}. وما يجب البحث عنه يدوياً: ${da(l, q.da)}. ${all ? 'الصفر في هذه القائمة ليس برهاناً: يبقى كل ما لا تحتويه.' : s.num ? 'كل حماية غائبة تترك حادثها يمرّ.' : 'دون رقم، تصبح الضغطة الثانية دفعة ثانية، ولا يجد السؤال ما يشير إليه.'} ${EX.ar}`; };

// ── 2. where is my money? six states of one payment ───────────────────────
export const START = 10000; export const PRICE = 1800;
export const ST = ['envoi', 'reserve', 'confirme', 'refuse', 'inconnu', 'rendu']; export const ST_DEF = 'inconnu';
// goods: may the shop hand them over? · bal: balance · dis: available amount · at: where the boat is
export const STV = {
  envoi: { goods: false, bal: START, dis: START, at: 'up' }, reserve: { goods: false, bal: START, dis: START - PRICE, at: 'in' }, confirme: { goods: true, bal: START - PRICE, dis: START - PRICE, at: 'down' },
  refuse: { goods: false, bal: START, dis: START, at: 'stop' }, inconnu: { goods: false, bal: START, dis: START - PRICE, at: 'fog' }, rendu: { goods: false, bal: START, dis: START, at: 'back' },
};
export const STN = {
  fr: { envoi: 'En cours d’envoi', reserve: 'Réservé', confirme: 'Confirmé', refuse: 'Refusé', inconnu: 'On ne sait pas encore', rendu: 'Rendu' },
  en: { envoi: 'Being sent', reserve: 'Reserved', confirme: 'Confirmed', refuse: 'Refused', inconnu: 'We do not know yet', rendu: 'Returned' },
  ar: { envoi: 'قيد الإرسال', reserve: 'محجوز', confirme: 'مؤكد', refuse: 'مرفوض', inconnu: 'لا نعرف بعد', rendu: 'مُعاد' },
};
// p what the payer reads · m what the shop reads · c what the payer can do · w who acts next
export const STW = {
  fr: {
    envoi: { p: ['Envoi de 1 800 DA.', 'Appuyer de nouveau', 'n’enverra rien de plus.'], m: ['Aucun paiement reçu', 'pour le moment.', ''], c: 'Annuler, tant que rien n’est réservé', w: 'Le téléphone, qui envoie' },
    reserve: { p: ['1 800 DA mis de côté.', 'Nous attendons', 'la réponse.'], m: ['Paiement annoncé,', 'pas encore confirmé.', ''], c: 'Attendre, sans rien refaire', w: 'Le système, qui écrit les deux côtés' },
    confirme: { p: ['Payé : 1 800 DA', 'à la pharmacie,', 'à 19 h 02.'], m: ['Reçu : 1 800 DA,', 'à 19 h 02.', 'Signal sonore.'], c: 'Ouvrir le reçu', w: 'La pharmacie, qui remet l’article' },
    refuse: { p: ['Refusé. Rien n’est', 'parti. Raison : limite', 'du jour atteinte.'], m: ['Refusé. Rien', 'à encaisser.', ''], c: 'Payer autrement, ou changer sa limite', w: 'Le client, qui choisit' },
    inconnu: { p: ['On ne sait pas encore.', 'Ne payez pas de', 'nouveau. Numéro : 417.'], m: ['Paiement 417 : réponse', 'attendue. Prochaine', 'question dans 30 s.'], c: 'Fermer l’application : le numéro reste', w: 'Le système, puis une personne nommée' },
    rendu: { p: ['1 800 DA rendus', 'à 19 h 40, par un', 'nouveau mouvement.'], m: ['Paiement 417 rendu', 'au client. Il en faut', 'un nouveau.'], c: 'Lire les deux lignes, aller et retour', w: 'Personne : le dossier est clos' },
  },
  en: {
    envoi: { p: ['Sending 1,800 DA.', 'Pressing again will', 'not send any more.'], m: ['No payment received', 'so far.', ''], c: 'Cancel, while nothing is reserved', w: 'The phone, which is sending' },
    reserve: { p: ['1,800 DA set aside.', 'Waiting for', 'the answer.'], m: ['Payment announced,', 'not confirmed yet.', ''], c: 'Wait, without doing it again', w: 'The system, which writes both sides' },
    confirme: { p: ['Paid: 1,800 DA', 'to the pharmacy,', 'at 7:02 p.m.'], m: ['Received: 1,800 DA,', 'at 7:02 p.m.', 'With a sound.'], c: 'Open the receipt', w: 'The pharmacy, which hands over the item' },
    refuse: { p: ['Refused. Nothing', 'has left. Reason:', 'daily limit reached.'], m: ['Refused. Nothing', 'to collect.', ''], c: 'Pay another way, or change their limit', w: 'The customer, who chooses' },
    inconnu: { p: ['We do not know yet.', 'Do not pay again.', 'Number: 417.'], m: ['Payment 417: answer', 'awaited. Next question', 'in 30 s.'], c: 'Close the app: the number stays', w: 'The system, then a named person' },
    rendu: { p: ['1,800 DA returned', 'at 7:40 p.m., by a', 'new movement.'], m: ['Payment 417 returned', 'to the customer.', 'A new one is needed.'], c: 'Read both lines, out and back', w: 'Nobody: the case is closed' },
  },
  ar: {
    envoi: { p: ['جارٍ إرسال 1 800 دينار.', 'الضغط مرة أخرى', 'لن يرسل شيئاً إضافياً.'], m: ['لم تصل أي دفعة', 'حتى الآن.', ''], c: 'الإلغاء، ما دام لا شيء محجوزاً', w: 'الهاتف، وهو يرسل' },
    reserve: { p: ['وُضع 1 800 دينار جانباً.', 'ننتظر الجواب.', ''], m: ['دفعة معلنة،', 'لم تتأكد بعد.', ''], c: 'الانتظار، دون إعادة شيء', w: 'النظام، وهو يكتب الجانبين' },
    confirme: { p: ['دُفع: 1 800 دينار', 'للصيدلية،', 'على الساعة 19:02.'], m: ['وصل: 1 800 دينار،', 'على الساعة 19:02.', 'مع إشارة صوتية.'], c: 'فتح الوصل', w: 'الصيدلية، وهي تسلّم السلعة' },
    refuse: { p: ['مرفوض. لم يخرج شيء.', 'السبب: بلغتَ', 'حدّ اليوم.'], m: ['مرفوض. لا شيء', 'لتحصيله.', ''], c: 'الدفع بطريقة أخرى، أو تغيير حدّه', w: 'الزبون، وهو يختار' },
    inconnu: { p: ['لا نعرف بعد.', 'لا تدفع مرة أخرى.', 'الرقم: 417.'], m: ['الدفعة 417: ننتظر', 'الجواب. السؤال التالي', 'بعد 30 ثانية.'], c: 'إغلاق التطبيق: الرقم يبقى', w: 'النظام، ثم شخص معروف الاسم' },
    rendu: { p: ['أُعيد 1 800 دينار', 'على الساعة 19:40،', 'بحركة جديدة.'], m: ['الدفعة 417 أُعيدت', 'إلى الزبون.', 'تلزم دفعة جديدة.'], c: 'قراءة السطرين، الذهاب والعودة', w: 'لا أحد: الملف مغلق' },
  },
};
const j3 = (L) => L.filter(Boolean).join(' ');
const stSay = (l) => (k) => { const v = STV[k]; const w = STW[l][k];
  if (l === 'fr') return `${STN.fr[k]}. Le client lit : « ${j3(w.p)} » La pharmacie lit : « ${j3(w.m)} » Remettre l’article : ${v.goods ? 'oui' : 'pas encore'}. Solde : ${da(l, v.bal)} ; disponible : ${da(l, v.dis)}. Le client peut : ${low(l, w.c)}. Qui agit ensuite : ${low(l, w.w)}. ${EX.fr}`;
  if (l === 'en') return `${STN.en[k]}. The customer reads: “${j3(w.p)}” The pharmacy reads: “${j3(w.m)}” Hand over the item: ${v.goods ? 'yes' : 'not yet'}. Balance: ${da(l, v.bal)}; available: ${da(l, v.dis)}. The customer can: ${low(l, w.c)}. Who acts next: ${low(l, w.w)}. ${EX.en}`;
  return `${STN.ar[k]}. يقرأ الزبون: «${j3(w.p)}» وتقرأ الصيدلية: «${j3(w.m)}» تسليم السلعة: ${v.goods ? 'نعم' : 'ليس بعد'}. الرصيد: ${da(l, v.bal)}؛ والمتاح: ${da(l, v.dis)}. ما يمكن للزبون فعله: ${w.c}. من يتصرف بعد ذلك: ${w.w}. ${EX.ar}`; };

// ── 3. the amount above which the code is asked again ─────────────────────
export const SE = { min: 500, max: 10000, step: 500, def: 3000 };
export const TAP = 3; export const COD = 12; export const DAY = 5;
// sixty payments of one month, in dinars
export const MOIS = '150 250 300 300 350 400 420 450 480 500 600 650 700 750 850 900 1000 1100 1200 1300 1450 1500 1600 1750 1800 2000 2100 2200 2400 2500 2600 2800 3000 3200 3300 3500 3800 4000 4300 4500 4800 5000 5400 5600 6000 6400 6800 7200 7500 7900 8300 8800 9200 9700 9900 11500 12000 14000 18000 25000'.split(' ').map(Number);
export const seuil = (h) => { const geste = MOIS.filter((x) => x <= h).length; const code = MOIS.length - geste; return { geste, code, sec: geste * TAP + code * COD, max: h * DAY }; };
const seSay = (l) => (h) => { const q = seuil(h); const T = MOIS.length;
  if (l === 'fr') return `Code demandé au-dessus de ${da(l, h)}. Sur ${T} paiements du mois, réglés en un geste : ${q.geste} ; codes demandés : ${q.code} ; temps passé : ${q.sec} secondes. Avec ${DAY} paiements sans code au plus par jour, une personne qui tient le téléphone déverrouillé pourrait dépenser jusqu’à ${da(l, q.max)} en un jour. ${EX.fr}`;
  if (l === 'en') return `Code requested above ${da(l, h)}. Out of ${T} payments in the month, made in one gesture: ${q.geste}; codes requested: ${q.code}; time spent: ${q.sec} seconds. With at most ${DAY} payments without a code per day, somebody holding the unlocked phone could spend up to ${da(l, q.max)} in one day. ${EX.en}`;
  return `يُطلب الرمز فوق ${da(l, h)}. من بين ${T} دفعة في الشهر، ما تمّ بلمسة واحدة: ${payAr(q.geste)}؛ وعدد مرات طلب الرمز: ${codeAr(q.code)}؛ والوقت المستغرق: ${secAr(q.sec)}. وبخمس دفعات دون رمز في اليوم على الأكثر، يمكن لمن يمسك الهاتف مفتوحاً أن ينفق إلى غاية ${da(l, q.max)} في يوم واحد. ${EX.ar}`; };

// ── 4. eight doors: in, use, out ──────────────────────────────────────────
export const DO = ['recharge', 'compte', 'salaire', 'magasin', 'facture', 'personne', 'retrait', 'virement'];
export const DO_DEF = { recharge: true, compte: true, salaire: true, magasin: true, facture: true, personne: true };
export const SIDE = { in: ['recharge', 'compte', 'salaire'], use: ['magasin', 'facture', 'personne'], out: ['retrait', 'virement'] };
// thirty people: the way they can put money in, what they would use it for, the way they need to take it out
const KEY = { P: 'recharge', B: 'compte', S: 'salaire', s: 'magasin', b: 'facture', p: 'personne', W: 'retrait', K: 'virement' };
export const GENS = 'PsW BsK SsW PsW PpW BbK PsW SsbW PspW BsbK PsW BpK PbW SspW PsbW BsK PsK SbK PpW BspW PspW BbK SpW PbK BsW PsW SsK BbK PsK SsW'.split(' ').map((w, i) => ({ id: i + 1, in: KEY[w[0]], use: w.slice(1, -1).split('').map((c) => KEY[c]), out: KEY[w.slice(-1)] }));
export const chemin = (g, s) => (!s[g.in] ? 'dehors' : !s[g.out] ? 'bloque' : g.use.some((u) => s[u]) ? 'tour' : 'vide');
export const portes = (s) => { const rows = GENS.map((g) => chemin(g, s)); const n = (k) => rows.filter((r) => r === k).length; return { on: DO.filter((k) => !!s[k]), rows, tour: n('tour'), bloque: n('bloque'), vide: n('vide'), dehors: n('dehors') }; };
export const DON = {
  fr: { recharge: 'Recharger en boutique', compte: 'Recharger depuis un compte bancaire', salaire: 'Recevoir un salaire ou une allocation', magasin: 'Payer en boutique', facture: 'Payer une facture', personne: 'Envoyer à une personne', retrait: 'Retirer en boutique', virement: 'Renvoyer vers un compte bancaire' },
  en: { recharge: 'Top up at a shop', compte: 'Top up from a bank account', salaire: 'Receive a salary or an allowance', magasin: 'Pay in shops', facture: 'Pay a bill', personne: 'Send to a person', retrait: 'Withdraw at a shop', virement: 'Send back to a bank account' },
  ar: { recharge: 'التعبئة في متجر', compte: 'التعبئة من حساب بنكي', salaire: 'استلام راتب أو منحة', magasin: 'الدفع في المتاجر', facture: 'دفع فاتورة', personne: 'التحويل إلى شخص', retrait: 'السحب في متجر', virement: 'الإعادة إلى حساب بنكي' },
};
const doSay = (l) => (s) => { const q = portes(s); const k = q.on.length; const T = GENS.length; const J = list(l, q.on.map((x) => DON[l][x])); const inn = SIDE.in.some((x) => s[x]);
  if (l === 'fr') return `${k ? `${k} ${s2(l, k, 'porte ouverte', 'portes ouvertes')} sur ${DO.length} : ${J}.` : 'Aucune porte ouverte.'} Sur ${T} personnes, font le tour complet : ${q.tour} ; leur argent entre et ne peut pas sortir : ${q.bloque} ; il entre et sort sans servir : ${q.vide} ; ne peuvent pas entrer : ${q.dehors}. ${!inn ? 'Personne ne peut encore mettre d’argent.' : q.bloque ? 'Avant d’ouvrir une entrée de plus, ouvrez une sortie.' : 'Ce qui entre peut sortir.'} ${EX.fr}`;
  if (l === 'en') return `${k ? `${k} ${s2(l, k, 'door', 'doors')} open out of ${DO.length}: ${J}.` : 'No door open.'} Out of ${T} people, go all the way round: ${q.tour}; their money comes in and cannot go out: ${q.bloque}; it comes in and goes out without being used: ${q.vide}; cannot come in: ${q.dehors}. ${!inn ? 'Nobody can put money in yet.' : q.bloque ? 'Before opening one more way in, open a way out.' : 'What comes in can go out.'} ${EX.en}`;
  return `${k ? `الأبواب المفتوحة من أصل ثمانية: ${doorAr(k)}: ${J}.` : 'لا يوجد أي باب مفتوح.'} من بين ${T} شخصاً، يُكمل الدورة: ${persAr(q.tour)}؛ ويدخل ماله ولا يستطيع الخروج: ${persAr(q.bloque)}؛ ويدخل ماله ويخرج دون أن ينفعه: ${persAr(q.vide)}؛ ولا يستطيع الدخول: ${persAr(q.dehors)}. ${!inn ? 'لا أحد يستطيع أن يضع مالاً بعد.' : q.bloque ? 'قبل أن تفتح مدخلاً آخر، افتح مخرجاً.' : 'ما يدخل يستطيع أن يخرج.'} ${EX.ar}`; };

// ── 5. the evening count: how long to wait before asking a person ─────────
export const EC = { min: 1, max: 24, step: 1, def: 8 };
export const HALF = 0.5; // one person takes the files one by one, half an hour each, in the order of the list
// eighteen differences found at the evening count: hours after which each one disappears (0: never), then the amount
const DIF = '2:1200 3:650 0:3400 1:2500 5:900 3:4200 8:300 0:1800 2:2100 3:750 11:5200 4:1600 0:2700 6:450 2:980 15:3100 3:620 0:1500';
export const ECARTS = DIF.split(' ').map((w, i) => { const [r, m] = w.split(':').map(Number); return { id: i + 1, r, da: m, vrai: r === 0 }; });
export const VRAIS = ECARTS.filter((e) => e.vrai).length;
export const compte = (h) => { let k = 0; const rows = ECARTS.map((e) => { if (e.r && e.r <= h) return { end: e.r, k: 'seul' }; k += 1; return { end: h + k * HALF, k: e.vrai ? 'vrai' : 'rien' }; }); const n = (z) => rows.filter((r) => r.k === z).length; return { rows, seul: n('seul'), rien: n('rien'), vrai: n('vrai'), remis: n('rien') + n('vrai'), da: sum(ECARTS.filter((e, i) => rows[i].k !== 'seul').map((e) => e.da)), wait: Math.max(...rows.filter((r) => r.k === 'vrai').map((r) => r.end)) }; };
const ecSay = (l) => (h) => { const q = compte(h); const T = ECARTS.length;
  if (l === 'fr') return `On attend ${dur(l, h)}. Sur ${T} écarts trouvés le soir, disparus seuls : ${q.seul}. Remis à une personne : ${q.remis}, dont ${q.rien ? `${q.rien} pour rien et ${q.vrai} vrais` : `aucun pour rien et ${q.vrai} vrais`}. Encore en doute à ce moment : ${da(l, q.da)}. Parmi les clients qui ont un vrai écart, celui qui attend le plus aura attendu ${dur(l, q.wait)}. ${EX.fr}`;
  if (l === 'en') return `Waiting ${dur(l, h)}. Out of ${T} differences found in the evening, gone by themselves: ${q.seul}. Handed to a person: ${q.remis}, of which ${q.rien || 'none'} for nothing and ${q.vrai} real. Still in doubt at that moment: ${da(l, q.da)}. Among the customers with a real gap, the one who waits longest will have waited ${dur(l, q.wait)}. ${EX.en}`;
  return `مدة الانتظار: ${dur(l, h)}. من بين ${T} فرقاً وُجد في المساء، ما اختفى وحده: ${cnt(q.seul, 'لا فرق', 'فرق واحد', 'فرقان', 'فروق', 'فرقاً', 'فرق', arM)}. وما سُلّم إلى شخص: ${fileAr(q.remis)}، منها بلا فائدة: ${fileAr(q.rien)}؛ ومنها فروق حقيقية: ${fileAr(q.vrai)}. والمبلغ الذي بقي موضع شك في تلك اللحظة: ${da(l, q.da)}. ومن بين الزبائن الذين لديهم فرق حقيقي، ينتظر آخرهم: ${dur(l, q.wait)}. ${EX.ar}`; };

// ── captions: every number comes from the functions above ─────────────────
const one = (...k) => Object.fromEntries(k.map((x) => [x, true]));
const colon = (l) => (l === 'fr' ? ' :' : ':');
const HOW = { fr: ['aucune', 'le numéro seul', 'le numéro et les deux côtés', 'les six sauf le numéro', 'les six'], en: ['none', 'the number alone', 'the number and both sides', 'all but the number', 'all six'], ar: ['لا حماية', 'الرقم وحده', 'الرقم والجانبان', 'الست دون الرقم', 'الست'] };
export const SETS = [{}, one('num'), PR_DEF, one(...PR.slice(1)), one(...PR)];
export const listProtections = (l) => SETS.map((s, i) => { const q = soir(s); return `${HOW[l][i]}${colon(l)} ${q.ok} / ${q.dbl} / ${q.half} / ${q.unk}`; }).join(' · ');
export const listEtats = (l) => ST.map((k) => `${STN[l][k]}${colon(l)} ${grp(l, STV[k].bal)} / ${grp(l, STV[k].dis)}`).join(' · ');
export const listSeuil = (l) => [500, 1000, 3000, 5000, 10000].map((h) => { const q = seuil(h); return `${grp(l, h)}${colon(l)} ${q.geste} / ${q.code} / ${q.sec} / ${grp(l, q.max)}`; }).join(' · ');
const WAY = { fr: ['six portes, aucune sortie', 'une entrée, un usage, une sortie', 'les huit'], en: ['six doors, no way out', 'one way in, one use, one way out', 'all eight'], ar: ['ستة أبواب دون مخرج', 'مدخل واستعمال ومخرج', 'الأبواب الثمانية'] };
export const WAYS = [DO_DEF, one('recharge', 'magasin', 'retrait'), one(...DO)];
export const listPortes = (l) => WAYS.map((s, i) => { const q = portes(s); return `${WAY[l][i]}${colon(l)} ${q.tour} / ${q.bloque} / ${q.vide} / ${q.dehors}`; }).join(' · ');
export const listEcarts = (l) => [1, 3, 8, 15, 24].map((h) => { const q = compte(h); return `${h}${colon(l)} ${q.rien} / ${q.vrai} / ${grp(l, q.da)} / ${l === 'ar' ? q.wait : dur(l, q.wait)}`; }).join(' · ');

// ── words drawn in the figures ────────────────────────────────────────────
const D = {
  fr: {
    cover: { eyebrow: 'Portefeuille électronique · Algérie · 2027', title: ['Créer une', 'application', 'de paiement'], titleSize: 88, subtitle: ['« Où est mon argent ? »', 'La réponse doit être vraie.'] },
    protections: { l: 'fr', title: 'Six protections, quarante paiements', header: 'Une soirée de mauvais réseau', alt: 'Une écluse vue de côté, avec six éléments numérotés : le numéro sur la coque, la barre qui relie les deux portes, l’échelle, la lanterne, le registre et l’amarre. Chacun est une protection que l’on met ou que l’on enlève. Quarante bateaux montrent les paiements justes, doublés, incomplets ou sans réponse.', on: 'en place', off: 'absente', people: 'Les quarante paiements de la soirée', key: ['juste', 'doublé', 'incomplet', 'sans réponse'], box: ['Justes', 'Doublés', 'Incomplets', 'Sans réponse'], hand: 'À rechercher à la main', unit: 'DA', foot: 'Liste fixe, choisie difficile. Exemple construit.' },
    etats: { l: 'fr', title: 'Où est mon argent ?', header: 'Un bateau, un paiement de 1 800 DA', alt: 'Une écluse entre deux bassins : à gauche le client, à droite la pharmacie, au milieu la chambre. Le bateau est le paiement : il est dans un bassin, dans l’autre, ou dans la chambre. Six états montrent ce que chacun lit et ce qu’affiche le solde.', side: ['Client', 'Pharmacie'], reads: ['Le client lit', 'La pharmacie lit'], goods: 'Remettre l’article ?', yes: 'oui', no: 'pas encore', bal: 'Solde', dis: 'Disponible', can: 'Ce que le client peut faire', next: 'Qui agit ensuite', foot: 'Solde de départ : 10 000 DA. Exemple construit.' },
    seuil: { l: 'fr', title: 'À partir de quand demander le code ?', header: 'Soixante paiements d’un mois, par montant', alt: 'Une échelle de niveau peinte sur un mur de pierre, de 500 à 10 000 dinars. L’eau monte jusqu’au montant choisi : les paiements sous l’eau passent en un geste, ceux qui restent au-dessus demandent le code.', unit: ['DA : au-dessus,', 'le code est demandé'], over: 'plus de 10 000', key: ['un geste', 'code demandé'], box: ['En un geste', 'Codes demandés', 'Secondes dans le mois', 'Exposé en un jour, en DA'], foot: `${TAP} s par geste, ${COD} s par code, ${DAY} sans code par jour. Exemple construit.` },
    portes: { l: 'fr', title: 'Entrer, servir, ressortir', header: 'Huit portes, trente personnes', alt: 'Huit petites vannes rangées en trois colonnes : trois pour entrer, trois pour utiliser, deux pour sortir. Une vanne levée laisse passer l’eau. Trente bateaux montrent les personnes qui font le tour complet et celles dont l’argent entre sans pouvoir sortir.', cols: ['Entrer', 'Utiliser', 'Sortir'], on: 'ouverte', off: 'fermée', door: { recharge: ['Recharger', 'en boutique'], compte: ['Depuis', 'une banque'], salaire: ['Salaire ou', 'allocation'], magasin: ['Payer', 'en boutique'], facture: ['Payer', 'une facture'], personne: ['Envoyer à', 'quelqu’un'], retrait: ['Retirer', 'en boutique'], virement: ['Vers', 'une banque'] }, people: 'Les trente personnes', key: ['tour complet', 'ne peut pas sortir', 'entre pour rien', 'reste dehors'], box: ['Tour complet', 'Sans sortie', 'Sans usage', 'Dehors'], foot: 'Personnes et besoins fixes. Exemple construit.' },
    ecarts: { l: 'fr', title: 'Le compte du soir', header: 'Dix-huit écarts avec le relevé du partenaire', alt: 'Dix-huit couloirs d’eau, un par écart, sur une règle graduée en heures. Un trait marque l’heure à laquelle on remet les écarts restants à une personne. Certains ont disparu seuls avant ; quatre ne disparaissent jamais.', unit: ['d’attente avant de', 'demander à une personne'], hu: 'h', da: 'DA', axis: 'Heures après le compte du soir', key: ['disparu seul', 'remis pour rien', 'vrai écart'], box: ['Remis pour rien', 'Vrais écarts', 'DA encore en doute', 'Plus longue attente'], foot: 'Une demi-heure par dossier remis. Exemple construit.' },
  },
  en: {
    cover: { eyebrow: 'Digital wallet · Algeria · 2027', title: ['E-wallet app', 'development'], titleSize: 96, subtitle: ['“Where is my money?”', 'The answer must be true.'] },
    protections: { l: 'en', title: 'Six protections, forty payments', header: 'One evening of bad network', alt: 'A canal lock seen from the side, with six numbered parts: the number on the hull, the bar that links the two gates, the level scale, the lantern, the register and the mooring rope. Each one is a protection that can be put in place or removed. Forty boats show the payments that are right, doubled, incomplete or unanswered.', on: 'in place', off: 'missing', people: 'The forty payments of the evening', key: ['right', 'doubled', 'incomplete', 'unanswered'], box: ['Right', 'Doubled', 'Incomplete', 'Unanswered'], hand: 'To look for by hand', unit: 'DA', foot: 'Fixed list, chosen to be hard. Constructed example.' },
    etats: { l: 'en', title: 'Where is my money?', header: 'One boat, one payment of 1,800 DA', alt: 'A canal lock between two basins: the customer on the left, the pharmacy on the right, the chamber in the middle. The boat is the payment: it is in one basin, in the other, or in the chamber. Six states show what each person reads and what the balance displays.', side: ['Customer', 'Pharmacy'], reads: ['The customer reads', 'The pharmacy reads'], goods: 'Hand over the item?', yes: 'yes', no: 'not yet', bal: 'Balance', dis: 'Available', can: 'What the customer can do', next: 'Who acts next', foot: 'Starting balance: 10,000 DA. Constructed example.' },
    seuil: { l: 'en', title: 'From which amount should it ask for the code?', header: 'Sixty payments of one month, by amount', alt: 'A level scale painted on a stone wall, from 500 to 10,000 dinars. The water rises to the chosen amount: the payments under water go through in one gesture, those still above ask for the code.', unit: ['DA: above it,', 'the code is requested'], over: 'over 10,000', key: ['one gesture', 'code requested'], box: ['In one gesture', 'Codes requested', 'Seconds in the month', 'Exposed in a day, in DA'], foot: `${TAP} s a gesture, ${COD} s a code, ${DAY} a day without. Constructed example.` },
    portes: { l: 'en', title: 'In, around, and out again', header: 'Eight doors, thirty people', alt: 'Eight small sluice gates in three columns: three to come in, three to use, two to go out. A raised gate lets the water through. Thirty boats show the people who go all the way round and those whose money comes in and cannot go out.', cols: ['Come in', 'Use', 'Go out'], on: 'open', off: 'closed', door: { recharge: ['Top up', 'at a shop'], compte: ['From a', 'bank account'], salaire: ['Salary or', 'allowance'], magasin: ['Pay', 'in shops'], facture: ['Pay', 'a bill'], personne: ['Send', 'to a person'], retrait: ['Withdraw', 'at a shop'], virement: ['To a', 'bank account'] }, people: 'The thirty people', key: ['all the way round', 'cannot go out', 'in for nothing', 'stays outside'], box: ['All the way', 'No way out', 'No use', 'Outside'], foot: 'Fixed people and needs. Constructed example.' },
    ecarts: { l: 'en', title: 'The evening count', header: 'Eighteen differences with the partner’s statement', alt: 'Eighteen lanes of water, one per difference, on a ruler marked in hours. A line marks the hour at which the remaining differences are handed to a person. Some have gone by themselves before; four never do.', unit: ['of waiting before', 'a person is asked'], hu: 'h', da: 'DA', axis: 'Hours after the evening count', key: ['gone by itself', 'handed for nothing', 'real gap'], box: ['Handed for nothing', 'Real gaps', 'DA still in doubt', 'Longest wait'], foot: 'Half an hour per file handed over. Constructed example.' },
  },
  ar: {
    cover: { eyebrow: 'محفظة إلكترونية · الجزائر · 2027', title: ['إنشاء تطبيق', 'دفع إلكتروني'], titleSize: 100, subtitle: ['«أين مالي؟»', 'يجب أن يكون الجواب صادقاً.'] },
    protections: { l: 'ar', title: 'ست حمايات، وأربعون دفعة', header: 'أمسية شبكتها ضعيفة', alt: 'هويس مائي من الجانب، فيه ستة أجزاء مرقّمة: الرقم على بدن القارب، والقضيب الذي يربط البابين، ومقياس المستوى، والفانوس، والسجل، وحبل الرسو. كل جزء حماية نضعها أو نزيلها. وأربعون قارباً تُظهر الدفعات الصحيحة أو المكرّرة أو الناقصة أو التي بقيت بلا جواب.', on: 'موجودة', off: 'غائبة', people: 'دفعات الأمسية الأربعون', key: ['صحيحة', 'مكرّرة', 'ناقصة', 'بلا جواب'], box: ['صحيحة', 'مكرّرة', 'ناقصة', 'بلا جواب'], hand: 'ما يجب البحث عنه يدوياً', unit: 'دينار', foot: 'قائمة ثابتة، اختيرت صعبة. مثال مركّب.' },
    etats: { l: 'ar', title: 'أين مالي؟', header: 'قارب واحد، ودفعة من 1 800 دينار', alt: 'هويس مائي بين حوضين: الزبون في جهة، والصيدلية في الجهة الأخرى، والغرفة في الوسط. القارب هو الدفعة: يكون في حوض، أو في الآخر، أو في الغرفة. وست حالات تُظهر ما يقرؤه كل طرف وما يعرضه الرصيد.', side: ['الزبون', 'الصيدلية'], reads: ['يقرأ الزبون', 'تقرأ الصيدلية'], goods: 'هل تُسلَّم السلعة؟', yes: 'نعم', no: 'ليس بعد', bal: 'الرصيد', dis: 'المتاح', can: 'ما يمكن للزبون فعله', next: 'من يتصرف بعد ذلك', foot: 'الرصيد في البداية: 10 000 دينار. مثال مركّب.' },
    seuil: { l: 'ar', title: 'ابتداءً من أي مبلغ يُطلب الرمز؟', header: 'ستون دفعة في شهر، حسب المبلغ', alt: 'مقياس مستوى مرسوم على جدار حجري، من 500 إلى 10 000 دينار. يرتفع الماء إلى المبلغ المختار: الدفعات تحت الماء تمرّ بلمسة واحدة، وما بقي فوقه يُطلب له الرمز.', unit: ['دينار: ما فوقه', 'يُطلب له الرمز'], over: 'فوق 10 000', key: ['لمسة واحدة', 'يُطلب الرمز'], box: ['بلمسة واحدة', 'مرات طلب الرمز', 'الثواني في الشهر', 'المعرَّض في يوم، بالدينار'], foot: `${TAP} ثوانٍ للمسة، ${COD} ثانية للرمز، ${DAY} دون رمز في اليوم. مثال مركّب.`.replace(/^3 /, 'ثلاث ').replace('5 دون', 'وخمس دون') },
    portes: { l: 'ar', title: 'دخول، واستعمال، وخروج', header: 'ثمانية أبواب، وثلاثون شخصاً', alt: 'ثماني بوابات ماء صغيرة في ثلاثة أعمدة: ثلاث للدخول، وثلاث للاستعمال، واثنتان للخروج. البوابة المرفوعة تترك الماء يمرّ. وثلاثون قارباً تُظهر من يُكمل الدورة ومن يدخل ماله ولا يستطيع الخروج.', cols: ['دخول', 'استعمال', 'خروج'], on: 'مفتوح', off: 'مغلق', door: { recharge: ['التعبئة', 'في متجر'], compte: ['من حساب', 'بنكي'], salaire: ['راتب', 'أو منحة'], magasin: ['الدفع', 'في المتاجر'], facture: ['دفع', 'فاتورة'], personne: ['التحويل', 'إلى شخص'], retrait: ['السحب', 'في متجر'], virement: ['إلى حساب', 'بنكي'] }, people: 'الأشخاص الثلاثون', key: ['دورة كاملة', 'لا يخرج', 'بلا فائدة', 'بقي خارجاً'], box: ['دورة كاملة', 'بلا مخرج', 'بلا استعمال', 'في الخارج'], foot: 'أشخاص وحاجات ثابتة. مثال مركّب.' },
    ecarts: { l: 'ar', title: 'حساب المساء', header: 'ثمانية عشر فرقاً مع كشف الشريك', alt: 'ثمانية عشر ممراً مائياً، واحد لكل فرق، على مسطرة مدرّجة بالساعات. وخط يحدد الساعة التي تُسلَّم فيها الفروق الباقية إلى شخص. بعضها اختفى وحده قبل ذلك؛ وأربعة لا تختفي أبداً.', unit: ['انتظار قبل', 'أن نسأل شخصاً'], hu: 'سا', da: 'دينار', axis: 'الساعات بعد حساب المساء', key: ['اختفى وحده', 'سُلّم بلا فائدة', 'فرق حقيقي'], box: ['سُلّم بلا فائدة', 'فروق حقيقية', 'دينار موضع شك', 'أطول انتظار، بالساعات'], foot: 'نصف ساعة لكل ملف مسلَّم. مثال مركّب.' },
  },
};
export const DRAWN = { ...D, fr: typo(D.fr), ar: JSON.parse(JSON.stringify(D.ar).replace(/(\d) (?=\d{3}(?!\d))/g, `$1${N}`)) };
for (const k of ST) for (const f of ['p', 'm']) { STW.ar[k][f] = STW.ar[k][f].map((x) => x.replace(/(\d) (?=\d{3}(?!\d))/g, `$1${N}`)); STW.fr[k][f] = typo(STW.fr[k][f]); }
for (const k of ST) for (const f of ['c', 'w']) STW.fr[k][f] = typo(STW.fr[k][f]);

const C = {
  fr: {
    protections: { label: 'Protections', options: PRN.fr, say: prSay('fr') },
    etats: { label: 'État du paiement', options: STN.fr, say: stSay('fr') },
    seuil: { label: 'Code demandé au-dessus de', format: (v) => da('fr', v), say: seSay('fr') },
    portes: { label: 'Portes ouvertes', options: DON.fr, say: doSay('fr') },
    ecarts: { label: 'Attendre avant de demander à une personne', format: (v) => `${v} h`, say: ecSay('fr') },
  },
  en: {
    protections: { label: 'Protections', options: PRN.en, say: prSay('en') },
    etats: { label: 'State of the payment', options: STN.en, say: stSay('en') },
    seuil: { label: 'Code requested above', format: (v) => da('en', v), say: seSay('en') },
    portes: { label: 'Doors open', options: DON.en, say: doSay('en') },
    ecarts: { label: 'Wait before asking a person', format: (v) => `${v} h`, say: ecSay('en') },
  },
  ar: {
    protections: { label: 'الحمايات', options: PRN.ar, say: prSay('ar') },
    etats: { label: 'حالة الدفعة', options: STN.ar, say: stSay('ar') },
    seuil: { label: 'يُطلب الرمز فوق', format: (v) => da('ar', v), say: seSay('ar') },
    portes: { label: 'الأبواب المفتوحة', options: DON.ar, say: doSay('ar') },
    ecarts: { label: 'الانتظار قبل سؤال شخص', format: (v) => `${v} سا`, say: ecSay('ar') },
  },
};
export const CONTROLS = { ...C, fr: typo(C.fr) };
