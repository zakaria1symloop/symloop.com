// Data, arithmetic and words of the figures of mat-signaux.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The twenty orders, the twelve customers, the five locks, the seven attempts, the subscribers and the
// forty-eight hours are constructed examples. The figures, the sentences under them, the captions and the check script all use the
// functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const N = '\u00a0';
export const nf = (l, v) => (l === 'ar' ? String(v) : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, l === 'fr' ? N : ','));
// Arabic: a counted noun after a number (one, two, 3 to 10, 11 to 99, then hundreds)
export const arN = (n, sg, one, two, few, many) => (n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const hAr = (n) => arN(n, 'ساعة', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة');
export const mAr = (n) => arN(n, 'دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة');
export const sAr = (n) => arN(n, 'ثانية', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية');
export const words = { hAr, mAr, sAr };
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':'); const sep = (l) => (l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (h|min|s)(?![\wé’])/g, `$1${N}$2`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. the same twenty orders, taken in four ways ─────────────────────────
// n: articles; miss: what is missing or unclear in free text (a article, s size, q quantity, t town, p phone);
// err: mistyped commands; shut: the page of the form does not open on this phone
export const ORD = [
  { n: 1, miss: 's', err: 0 }, { n: 1, miss: '', err: 1 }, { n: 2, miss: 'sq', err: 0 }, { n: 1, miss: 't', err: 1 }, { n: 1, miss: 'a', err: 0, shut: 1 },
  { n: 3, miss: 'sp', err: 1 }, { n: 1, miss: '', err: 0 }, { n: 2, miss: 'q', err: 0 }, { n: 1, miss: 'st', err: 2 }, { n: 14, miss: 'q', err: 2 },
  { n: 1, miss: '', err: 0, shut: 1 }, { n: 2, miss: 's', err: 1 }, { n: 1, miss: 'tp', err: 0 }, { n: 1, miss: '', err: 1 }, { n: 9, miss: 'sq', err: 2 },
  { n: 1, miss: 'a', err: 0 }, { n: 2, miss: '', err: 1 }, { n: 1, miss: 'p', err: 0, shut: 1 }, { n: 3, miss: 'sqt', err: 1 }, { n: 1, miss: '', err: 0 },
];
export const NO = ORD.length; export const ARTS = ORD.reduce((m, o) => m + o.n, 0);
export const WAY = ['txt', 'cmd', 'btn', 'frm']; export const WAY_DEF = 'btn';
export const PERART = 3; export const TAIL = 3; export const MAXBTN = 5; // buttons: 3 questions per article, then town, phone, confirmation; patience ends at the fifth article
export const fullBtn = (n) => 2 * (PERART * n + TAIL);
const ONE = {
  txt: (o) => ({ ex: 2 + 2 * o.miss.length, ok: !o.miss, ask: o.miss.length }),
  cmd: (o) => ({ ex: 2 * o.n + 2 * o.err + (o.err > 1 ? 2 : 0), ok: !o.err, ask: o.err > 1 ? 1 : 0 }),
  btn: (o) => (o.n > MAXBTN ? { ex: 2 * PERART * MAXBTN + 2, ok: false, ask: 1 } : { ex: fullBtn(o.n), ok: true, ask: 0 }),
  frm: (o) => ({ ex: 3 + (o.shut ? 2 : 0), ok: !o.shut, ask: o.shut ? 1 : 0 }),
};
export const drisses = (w) => { const L = ORD.map(ONE[w]); return { L, ex: L.reduce((m, q) => m + q.ex, 0), ok: L.filter((q) => q.ok).length, ask: L.reduce((m, q) => m + q.ask, 0) }; };
export const missOf = (k) => ORD.filter((o) => o.miss.includes(k)).length;
export const WN = {
  fr: { txt: 'Texte libre', cmd: 'Commandes tapées', btn: 'Boutons, une question à la fois', frm: 'Formulaire dans une Mini App' },
  en: { txt: 'Free text', cmd: 'Typed commands', btn: 'Buttons, one question at a time', frm: 'Form in a Mini App' },
  ar: { txt: 'نص حر', cmd: 'أوامر مكتوبة', btn: 'أزرار، سؤال بعد سؤال', frm: 'استمارة في تطبيق مصغر' },
};
export const BADFOR = {
  fr: { txt: 'une seule personne face à 180 boutiques', cmd: 'qui n’a jamais tapé une commande', btn: `un panier de 14 articles, ${fullBtn(14)} échanges`, frm: 'un téléphone où la page ne s’ouvre pas' },
  en: { txt: 'one person facing 180 shops', cmd: 'anyone who has never typed a command', btn: `a basket of 14 articles, ${fullBtn(14)} exchanges`, frm: 'a phone on which the page does not open' },
  ar: { txt: 'شخص واحد أمام 180 محلاً', cmd: 'من لم يكتب أمراً في حياته', btn: `سلة من 14 صنفاً، أي ${fullBtn(14)} تبادلاً`, frm: 'هاتف لا تُفتح فيه الصفحة' },
};
const drSay = (l) => (w) => { const q = drisses(w);
  if (l === 'fr') return `${WN.fr[w]} : ${nf(l, q.ex)} échanges pour ${NO} commandes, messages et appuis des deux côtés. Complètes du premier coup : ${q.ok} sur ${NO}. Questions qu’une personne doit encore poser : ${q.ask}. Ne convient pas : ${BADFOR.fr[w]}. ${EX.fr}`;
  if (l === 'en') return `${WN.en[w]}: ${nf(l, q.ex)} exchanges for ${NO} orders, messages and presses on both sides. Complete at the first attempt: ${q.ok} out of ${NO}. Questions a person must still ask: ${q.ask}. Wrong for: ${BADFOR.en[w]}. ${EX.en}`;
  return `${WN.ar[w]}: عدد التبادلات ${q.ex} لأخذ ${NO} طلبية، رسائل وضغطات من الجانبين. الكاملة من أول مرة: ${q.ok} من ${NO}. الأسئلة التي يبقى على شخص أن يطرحها: ${q.ask}. لا تناسب: ${BADFOR.ar[w]}. ${EX.ar}`; };

// ── 2. the bell pulled twice ──────────────────────────────────────────────
// w: seconds of patience before pressing again; more: this customer presses a third time after twice as long
export const CL = { min: 0, max: 10, step: 1, def: 3 };
export const PAT = [{ w: 1, more: 1 }, { w: 2, more: 1 }, { w: 2 }, { w: 3 }, { w: 4, more: 1 }, { w: 5 }, { w: 6 }, { w: 7 }, { w: 8 }, { w: 9 }, { w: 10 }, { w: 12 }];
export const NC = PAT.length;
export const cloche = (d) => { const p = PAT.map((c) => 1 + (d >= c.w ? 1 : 0) + (c.more && d >= 2 * c.w ? 1 : 0)); return { p, again: p.filter((x) => x > 1).length, third: p.filter((x) => x > 2).length, raw: p.reduce((m, x) => m + x, 0), key: NC }; };
const clSay = (l) => (d) => { const q = cloche(d);
  if (l === 'fr') return `Le bot réagit après ${d} s : ${q.again} ${s2(l, q.again, 'client', 'clients')} sur ${NC} ${s2(l, q.again, 'appuie', 'appuient')} une deuxième fois, et ${q.third} une troisième. Commandes créées sans numéro de panier : ${q.raw}. Avec un numéro par panier : ${q.key}. En trop : ${q.raw - q.key}. ${EX.fr}`;
  if (l === 'en') return `The bot reacts after ${d} s: ${q.again} ${s2(l, q.again, 'customer', 'customers')} out of ${NC} ${s2(l, q.again, 'presses', 'press')} a second time, and ${q.third} a third time. Orders created without a basket number: ${q.raw}. With one number per basket: ${q.key}. Too many: ${q.raw - q.key}. ${EX.en}`;
  return `${d ? `يتفاعل البوت بعد ${sAr(d).replace('ثانيتان', 'ثانيتين')}` : 'يتفاعل البوت فوراً، بعد 0 ثانية'}. من يضغط مرة ثانية: ${q.again} من ${NC}، ومن يضغط مرة ثالثة: ${q.third}. الطلبيات المسجّلة من دون رقم للسلة: ${q.raw}. ومع رقم لكل سلة: ${q.key}. الزائدة: ${q.raw - q.key}. ${EX.ar}`; };

// ── 3. five locks, seven attempts ─────────────────────────────────────────
export const LK = ['lien', 'num', 'chef', 'role', 'dep']; export const LK_DEF = { lien: true, num: true, chef: false, role: false, dep: false };
export const AT = ['col', 'cou', 'oct', 'prix', 'nouv', 'pret', 'nom']; export const HONEST = ['col', 'nouv'];
// the lock that stops an attempt, or null. The manager, when asked, lets the new colleague in and refuses strangers.
export const stopAt = (a, s) => {
  if (a === 'cou') return s.num ? 'num' : s.chef ? 'chef' : null;
  if (a === 'oct') return s.dep ? 'dep' : null;
  if (a === 'prix') return s.role ? 'role' : null;
  if (a === 'nouv') return s.num && !s.chef ? 'num' : null;
  if (a === 'nom') return s.lien ? 'lien' : s.num ? 'num' : s.chef ? 'chef' : null;
  return null; // the colleague; and the lent phone, which no lock of this list can see
};
export const passerelle = (s) => { const stop = Object.fromEntries(AT.map((a) => [a, stopAt(a, s)])); const inn = AT.filter((a) => !stop[a]); return { on: LK.filter((k) => !!s[k]), stop, inn, extra: inn.filter((a) => !HONEST.includes(a)), wrong: HONEST.filter((a) => !!stop[a]) }; };
export const LN = {
  fr: { lien: 'Lien secret', num: 'Numéro comparé à la liste du personnel', chef: 'Accord d’un responsable la première fois', role: 'Droits selon le rôle', dep: 'Accès retiré le jour du départ' },
  en: { lien: 'Secret link', num: 'Number compared with the staff list', chef: 'A manager approves the first time', role: 'Rights by role', dep: 'Access removed on the day of departure' },
  ar: { lien: 'رابط سري', num: 'رقم يُقارن بقائمة الموظفين', chef: 'موافقة مسؤول في المرة الأولى', role: 'حقوق حسب الدور', dep: 'سحب الدخول يوم المغادرة' },
};
export const AN = {
  fr: { col: 'collègue avec le bon lien', cou: 'cousin à qui l’on a transféré le lien', oct: 'chauffeur parti en octobre', prix: 'chauffeur qui demande la liste des prix', nouv: 'nouvelle recrue absente de la liste', pret: 'téléphone prêté pour la journée', nom: 'inconnu qui devine le nom du bot' },
  en: { col: 'colleague with the right link', cou: 'cousin who was forwarded the link', oct: 'driver who left in October', prix: 'driver who asks for the price list', nouv: 'new recruit not yet in the list', pret: 'phone lent for the day', nom: 'stranger who guesses the bot’s name' },
  ar: { col: 'زميل معه الرابط الصحيح', cou: 'قريب أُعيد إليه توجيه الرابط', oct: 'سائق غادر في أكتوبر', prix: 'سائق يطلب قائمة الأسعار', nouv: 'موظف جديد ليس في القائمة', pret: 'هاتف أُعير ليوم واحد', nom: 'غريب خمّن اسم البوت' },
};
const paSay = (l) => (s) => { const q = passerelle(s); const J = (L, M) => L.map((k) => M[l][k]).join(sep(l)); const T = q.on.length ? ` (${J(q.on, LN)})` : ''; const k = q.on.length;
  if (l === 'fr') return `${k} ${s2(l, k, 'verrou coché', 'verrous cochés')} sur ${LK.length}${T}. À bord : ${q.inn.length} sur ${AT.length}. À bord en trop : ${q.extra.length}${q.extra.length ? ` (${J(q.extra, AN)})` : ''}. À quai à tort : ${q.wrong.length}${q.wrong.length ? ` (${J(q.wrong, AN)})` : ''}. ${EX.fr}`;
  if (l === 'en') return `${k} ${s2(l, k, 'lock', 'locks')} ticked out of ${LK.length}${T}. Aboard: ${q.inn.length} out of ${AT.length}. Aboard but not allowed: ${q.extra.length}${q.extra.length ? ` (${J(q.extra, AN)})` : ''}. Wrongly left on the quay: ${q.wrong.length}${q.wrong.length ? ` (${J(q.wrong, AN)})` : ''}. ${EX.en}`;
  return `الأقفال المختارة: ${k} من ${LK.length}${T}. على المتن: ${q.inn.length} من ${AT.length}. على المتن بلا حق: ${q.extra.length}${q.extra.length ? ` (${J(q.extra, AN)})` : ''}. بقي على الرصيف ظلماً: ${q.wrong.length}${q.wrong.length ? ` (${J(q.wrong, AN)})` : ''}. ${EX.ar}`; };

// ── 4. telling everybody, about thirty at a time ──────────────────────────
export const PH = { min: 500, max: 20000, step: 500, def: 6000 }; export const RATE = 30; export const NEAR = 150; export const GRP = 500;
// last: expected place of the last of the 150 people when they are spread at random among n, 150/151 × (n + 1)
export const phare = (n) => ({ all: Math.ceil(n / RATE), min1: Math.min(n, RATE * 60), near1: Math.round((NEAR * Math.min(n, RATE * 60)) / n), last: Math.ceil((NEAR / (NEAR + 1)) * (n + 1) / RATE), first: NEAR / RATE, boats: n / GRP });
export const ms = (l, sec) => { const m = Math.floor(sec / 60); const s = sec % 60; if (l === 'ar') return m && s ? `${mAr(m)} و${sAr(s)}` : m ? mAr(m) : sAr(s); return m ? (s ? `${m} min ${s} s` : `${m} min`) : `${s} s`; };
const phSay = (l) => (n) => { const q = phare(n);
  if (l === 'fr') return `${nf(l, n)} abonnés, à environ ${RATE} messages par seconde : tout le monde est servi en ${ms(l, q.all)}. Servis après une minute : ${nf(l, q.min1)}. Les ${NEAR} personnes concernées, mêlées aux autres : environ ${q.near1} servies après une minute, la dernière vers ${ms(l, q.last)}. Envoyées d’abord : toutes en ${ms(l, q.first)}. ${EX.fr}`;
  if (l === 'en') return `${nf(l, n)} subscribers, at about ${RATE} messages per second: everybody is reached in ${ms(l, q.all)}. Reached after one minute: ${nf(l, q.min1)}. The ${NEAR} people concerned, mixed with the others: about ${q.near1} reached after one minute, the last one at around ${ms(l, q.last)}. Sent first: all of them in ${ms(l, q.first)}. ${EX.en}`;
  return `عدد المشتركين ${n}، بسرعة نحو ${RATE} رسالة في الثانية. المدة ليصل الخبر إلى الجميع: ${ms(l, q.all)}. من وصلهم بعد دقيقة: ${q.min1}. المعنيون وعددهم ${NEAR}، إن اختلطوا بغيرهم: وصل الخبر بعد دقيقة إلى نحو ${q.near1} منهم، والأخير بعد نحو: ${ms(l, q.last)}. وإن أُرسل إليهم أولاً، فالمدة للجميع: ${ms(l, q.first)}. ${EX.ar}`; };

// ── 5. the server asleep for up to forty-eight hours ──────────────────────
export const MA = { min: 0, max: 48, step: 4, def: 12 }; export const KEEP = 24; export const SLOT = 4; export const START = 18;
export const MSG = [14, 5, 1, 6, 9, 8, 12, 4, 1, 9, 13, 8]; export const TOTAL = MSG.reduce((a, b) => a + b, 0);
// the server stops at hour 0 and wakes at hour h: a message older than 24 hours is gone, a younger one is waiting, the rest arrives normally
export const maree = (h) => { const st = MSG.map((_, i) => (i * SLOT >= h ? 'now' : i * SLOT < h - KEEP ? 'lost' : 'late')); const sum = (k) => MSG.reduce((m, v, i) => m + (st[i] === k ? v : 0), 0); return { st, now: sum('now'), late: sum('late'), lost: sum('lost'), old: Math.min(h, KEEP) }; };
const maSay = (l) => (h) => { const q = maree(h);
  if (l === 'fr') return `${h ? `Serveur arrêté ${h} h à partir du jeudi, 18 h.` : 'Serveur jamais arrêté : 0 h.'} Au réveil : ${q.late} ${s2(l, q.late, 'message reçu', 'messages reçus')} en retard, ${q.lost} ${s2(l, q.lost, 'perdu', 'perdus')} pour toujours, ${q.now} ${s2(l, q.now, 'reçu', 'reçus')} normalement ensuite, sur ${TOTAL}. ${h ? `Le plus ancien message gardé attend depuis près de ${q.old} h.` : 'Aucun message n’attend.'} ${EX.fr}`;
  if (l === 'en') return `${h ? `Server stopped for ${h} h from Thursday, 18:00.` : 'Server never stopped: 0 h.'} On waking: ${q.late} ${s2(l, q.late, 'message', 'messages')} received late, ${q.lost} lost for good, ${q.now} received normally afterwards, out of ${TOTAL}. ${h ? `The oldest message kept has been waiting for almost ${q.old} h.` : 'No message is waiting.'} ${EX.en}`;
  return `${h ? `الخادم متوقف ابتداءً من الخميس الساعة 18، ومدة التوقف: ${hAr(h)}` : 'الخادم لم يتوقف: 0 ساعة'}. عند الاستيقاظ، رسائل وصلت متأخرة: ${q.late}، ورسائل ضاعت نهائياً: ${q.lost}، ورسائل وصلت بعد ذلك عادياً: ${q.now}، من أصل ${TOTAL}. ${h ? `أقدم رسالة محفوظة تنتظر منذ نحو ${hAr(q.old)}.` : 'لا رسالة تنتظر.'} ${EX.ar}`; };

// ── lists used by the captions and the descriptions ───────────────────────
export const listDrisses = (l) => WAY.map((w) => { const q = drisses(w); return `${WN[l][w]}${col(l)} ${q.ex} / ${q.ok} / ${q.ask}`; }).join(semi(l));
export const listPat = (l) => PAT.map((c) => c.w).join(l === 'ar' ? '، ' : ', ');
export const listCloche = (l) => [0, 1, 3, 5, 8, 10].map((d) => `${d}${col(l)} ${cloche(d).again} / ${cloche(d).raw} / ${cloche(d).key}`).join(semi(l));
const T = (...a) => Object.fromEntries(LK.map((k) => [k, a.includes(k)]));
export const SETS = [T(), T('lien'), T('lien', 'num'), T('lien', 'num', 'chef', 'role'), T(...LK)];
const PN = { fr: ['aucun verrou', 'lien secret', 'lien et liste', 'les quatre premiers', 'les cinq'], en: ['no lock', 'secret link', 'link and list', 'the first four', 'all five'], ar: ['بلا قفل', 'الرابط السري', 'الرابط والقائمة', 'الأربعة الأولى', 'الخمسة'] };
export const listPasserelle = (l) => SETS.map((s, i) => { const q = passerelle(s); return `${PN[l][i]}${col(l)} ${q.inn.length} / ${q.extra.length} / ${q.wrong.length}`; }).join(semi(l));
export const listPhare = (l) => [500, 2000, 6000, 12000, 20000].map((n) => { const q = phare(n); return `${nf(l, n)}${col(l)} ${ms(l, q.all)} / ${ms(l, q.last)}`; }).join(semi(l));
export const listMaree = (l) => [0, 12, 24, 28, 36, 48].map((h) => `${h}${col(l)} ${maree(h).late} / ${maree(h).lost}`).join(semi(l));
export const listMsg = (l) => MSG.join(l === 'ar' ? '، ' : ', ');

const C0 = {
  fr: {
    drisses: { label: 'Comment le client commande', options: WN.fr, say: drSay('fr') },
    cloche: { label: 'Secondes avant que le bot réagisse', format: (v) => `${v} s`, say: clSay('fr') },
    passerelle: { label: 'Les verrous du bot d’équipe', options: LN.fr, say: paSay('fr') },
    phare: { label: 'Nombre d’abonnés', format: (v) => nf('fr', v), say: phSay('fr') },
    maree: { label: 'Heures d’arrêt du serveur', format: (v) => `${v} h`, say: maSay('fr') },
  },
  en: {
    drisses: { label: 'How the customer orders', options: WN.en, say: drSay('en') },
    cloche: { label: 'Seconds before the bot reacts', format: (v) => `${v} s`, say: clSay('en') },
    passerelle: { label: 'The locks of the team bot', options: LN.en, say: paSay('en') },
    phare: { label: 'Number of subscribers', format: (v) => nf('en', v), say: phSay('en') },
    maree: { label: 'Hours the server is stopped', format: (v) => `${v} h`, say: maSay('en') },
  },
  ar: {
    drisses: { label: 'كيف يطلب الزبون', options: WN.ar, say: drSay('ar') },
    cloche: { label: 'الثواني قبل أن يتفاعل البوت', format: (v) => `${v} ث`, say: clSay('ar') },
    passerelle: { label: 'أقفال بوت الفريق', options: LN.ar, say: paSay('ar') },
    phare: { label: 'عدد المشتركين', format: (v) => String(v), say: phSay('ar') },
    maree: { label: 'ساعات توقف الخادم', format: (v) => `${v} سا`, say: maSay('ar') },
  },
};
export const CONTROLS = { ...C0, fr: typo(C0.fr) };

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Commandes, équipes, alertes · 2027', title: ['Créer un', 'bot Telegram'], titleSize: 104, subtitle: ['Le mât répond à chaque navire.', 'Il n’appelle jamais un inconnu.'] },
    drisses: { l: 'fr', title: 'Les mêmes vingt commandes', header: 'La drisse choisie monte, et les caisses se ferment', alt: `Un mât de signaux avec quatre drisses, une par façon de commander. La drisse choisie est hissée. Sur le quai, vingt caisses, une par commande, avec le nombre d’articles : fermées si la commande est complète du premier coup, ouvertes sinon. Échanges / commandes complètes / questions d’une personne · ${listDrisses('fr')}. Exemple construit.`, way: { txt: ['Texte', 'libre'], cmd: ['Commandes', 'tapées'], btn: ['Boutons'], frm: ['Formulaire'] }, crate: 'Une caisse, une commande ; chiffre : articles', box: ['Échanges', 'Complètes', 'Questions'], of: `sur ${NO}`, bad: 'Ne convient pas :', foot: 'Point d’interrogation : une personne doit demander.' },
    cloche: { l: 'fr', title: 'La corde tirée deux fois', header: 'Sous chaque corde, la patience en secondes', alt: `Une cloche de laiton et douze cordes, une par client, chacune tirée une, deux ou trois fois. Dessous, un registre : sans numéro de panier, chaque appui crée une commande ; avec un numéro, il en reste une par client. Patience des douze clients en secondes : ${listPat('fr')}. Secondes, puis clients qui appuient encore / commandes sans numéro / avec numéro · ${listCloche('fr')}. Exemple construit.`, s: 's', big: ['avant que', 'le bot réagisse'], no: 'Sans numéro de panier', yes: 'Un numéro par panier', ord: 'commandes', foot: 'Croix : la même commande, inscrite une fois de trop.' },
    passerelle: { l: 'fr', title: 'Qui monte à bord ?', header: 'Un verrou coché ferme sa barrière', alt: `Une passerelle avec cinq barrières et sept personnes. Chacune avance jusqu’à la barrière qui l’arrête, ou monte à bord. À bord / en trop / à quai à tort · ${listPasserelle('fr')}. Exemple construit.`, gate: { lien: 'lien', num: 'liste', chef: 'chef', role: 'rôle', dep: 'départ' }, who: AN.fr, st: { in: 'à bord', out: 'à quai', bad: 'en trop', wrong: 'à tort' }, box: ['À bord', 'En trop', 'À quai à tort'], foot: 'Le téléphone prêté passe partout : aucun verrou ne le voit.' },
    phare: { l: 'fr', title: 'Prévenir tout le port', header: `Un bateau : ${GRP} abonnés. Éclairé : servi en une minute`, alt: `Un port vu du dessus, comme sur une carte. Un phare éclaire les bateaux servis après une minute, en entier ou en partie ; les autres restent dans l’ombre. Dessous, les ${NEAR} personnes concernées, mêlées aux autres ou servies d’abord. Abonnés, puis durée pour tous / dernière personne concernée si elles sont mêlées · ${listPhare('fr')}. Exemple construit.`, all: 'Tout le monde servi en', sur: 'sur', one: 'Après une minute', mix: `Les ${NEAR} concernées, mêlées aux autres`, first: `Les ${NEAR} concernées, servies d’abord`, last: 'la dernière à', after: 'après 1 min', foot: `Hypothèse : environ ${RATE} messages par seconde.` },
    maree: { l: 'fr', title: 'Le serveur dort, la marée monte', header: 'Dans la bouteille, les messages de quatre heures', alt: `Une bande de quarante-huit heures, du jeudi 18 h au samedi 18 h, douze bouteilles, une par tranche de quatre heures. Messages par tranche : ${listMsg('fr')}. Après le réveil, la bouteille arrive au quai ; écrite pendant l’arrêt, elle attend derrière la digue ; plus vieille que ${KEEP} heures, elle part au large. Heures d’arrêt, puis messages en retard / perdus · ${listMaree('fr')}. Exemple construit.`, day: ['jeudi', 'vendredi', 'samedi'], stop: 'arrêt', now: 'Au quai : reçus normalement', late: 'Derrière la digue : en retard', lost: 'Au large : perdus', foot: `Hypothèse : gardés ${KEEP} h au plus, puis perdus.` },
  },
  en: {
    cover: { eyebrow: 'Orders, teams, alerts · 2027', title: ['Create a', 'Telegram bot'], titleSize: 104, subtitle: ['The mast answers every ship.', 'It never hails a stranger.'] },
    drisses: { l: 'en', title: 'The same twenty orders', header: 'The chosen halyard goes up, and the crates close', alt: `A signal mast with four halyards, one per way of ordering. The chosen halyard is hoisted. On the quay, twenty crates, one per order, with the number of articles: closed if the order is complete at the first attempt, open if not. Exchanges / complete orders / questions by a person · ${listDrisses('en')}. Constructed example.`, way: { txt: ['Free', 'text'], cmd: ['Typed', 'commands'], btn: ['Buttons'], frm: ['Form'] }, crate: 'One crate, one order; the figure, its articles', box: ['Exchanges', 'Complete', 'Questions'], of: `of ${NO}`, bad: 'Wrong for:', foot: 'Question mark: a person has to ask.' },
    cloche: { l: 'en', title: 'The rope pulled twice', header: 'Under each rope, the patience in seconds', alt: `A brass bell and twelve ropes, one per customer, each pulled once, twice or three times. Below, a log book: without a basket number, every press creates an order; with a number, one per customer is left. Patience of the twelve customers in seconds: ${listPat('en')}. Seconds, then customers who press again / orders without a number / with a number · ${listCloche('en')}. Constructed example.`, s: 's', big: ['before', 'the bot reacts'], no: 'Without a basket number', yes: 'One number per basket', ord: 'orders', foot: 'Cross: the same order, written once too often.' },
    passerelle: { l: 'en', title: 'Who comes aboard?', header: 'A ticked lock closes its gate', alt: `A gangway with five gates and seven people. Each one walks to the gate that stops them, or goes aboard. Aboard / aboard but not allowed / wrongly left on the quay · ${listPasserelle('en')}. Constructed example.`, gate: { lien: 'link', num: 'list', chef: 'boss', role: 'role', dep: 'leaver' }, who: AN.en, st: { in: 'aboard', out: 'on the quay', bad: 'not allowed', wrong: 'wrongly out' }, box: ['Aboard', 'Not allowed', 'Wrongly on quay'], foot: 'The lent phone passes everywhere: no lock can see it.' },
    phare: { l: 'en', title: 'Telling the whole harbour', header: `One boat: ${GRP} subscribers. Lit: reached in a minute`, alt: `A harbour seen from above, as on a chart. A lighthouse lights the boats reached after one minute, fully or in part; the others stay in the dark. Below, the ${NEAR} people concerned, mixed with the others or sent first. Subscribers, then time for everybody / last person concerned if they are mixed · ${listPhare('en')}. Constructed example.`, all: 'Everybody reached in', sur: 'of', one: 'After one minute', mix: `The ${NEAR} concerned, mixed with the others`, first: `The ${NEAR} concerned, sent first`, last: 'last one at', after: 'after 1 min', foot: `Assumption: about ${RATE} messages per second.` },
    maree: { l: 'en', title: 'The server sleeps, the tide rises', header: 'In each bottle, the messages of four hours', alt: `A strip of forty-eight hours, from Thursday 18:00 to Saturday 18:00, twelve bottles, one per slot of four hours. Messages per slot: ${listMsg('en')}. After waking, the bottle reaches the quay; written during the stop, it waits behind the breakwater; older than ${KEEP} hours, it drifts out to sea. Hours stopped, then messages late / lost · ${listMaree('en')}. Constructed example.`, day: ['Thu', 'Friday', 'Saturday'], stop: 'stopped', now: 'At the quay: received normally', late: 'Behind the breakwater: late', lost: 'Out at sea: lost', foot: `Assumption: kept for ${KEEP} h at most, then lost.` },
  },
  ar: {
    cover: { eyebrow: 'طلبيات وفرق وتنبيهات · 2027', title: ['إنشاء بوت', 'تيليجرام'], titleSize: 124, subtitle: ['الصاري يجيب كل سفينة.', 'ولا ينادي غريباً أبداً.'] },
    drisses: { l: 'ar', title: 'الطلبيات العشرون نفسها', header: 'الحبل المختار يرتفع، والصناديق تُغلق', alt: `صارٍ للإشارات فيه أربعة حبال، حبل لكل طريقة طلب. الحبل المختار مرفوع. وعلى الرصيف عشرون صندوقاً، صندوق لكل طلبية وعليه عدد أصنافها: مغلق إن كانت كاملة من أول مرة، ومفتوح إن لم تكن. التبادلات / الطلبيات الكاملة / أسئلة شخص · ${listDrisses('ar')}. مثال مركّب.`, way: { txt: ['نص حر'], cmd: ['أوامر', 'مكتوبة'], btn: ['أزرار'], frm: ['استمارة'] }, crate: 'كل صندوق طلبية، والرقم عدد أصنافها', box: ['التبادلات', 'الكاملة', 'الأسئلة'], of: `من ${NO}`, bad: 'لا تناسب:', foot: 'علامة الاستفهام: على شخص أن يسأل.' },
    cloche: { l: 'ar', title: 'الحبل المسحوب مرتين', header: 'تحت كل حبل، الصبر بالثواني', alt: `جرس نحاسي واثنا عشر حبلاً، حبل لكل زبون، سُحب مرة أو مرتين أو ثلاثاً. وتحتها سجل: من دون رقم للسلة تُنشئ كل ضغطة طلبية، ومع رقم تبقى واحدة لكل زبون. صبر الزبائن بالثواني: ${listPat('ar')}. الثواني، ثم من يضغط ثانية / الطلبيات من دون رقم / مع رقم · ${listCloche('ar')}. مثال مركّب.`, s: 'ث', big: ['قبل أن', 'يتفاعل البوت'], no: 'من دون رقم للسلة', yes: 'رقم لكل سلة', ord: 'الطلبيات:', foot: 'علامة الخطأ: الطلبية نفسها، كُتبت مرة زائدة.' },
    passerelle: { l: 'ar', title: 'من يصعد إلى المتن؟', header: 'كل قفل نختاره يغلق حاجزه', alt: `ممر صعود فيه خمسة حواجز وسبعة أشخاص. يتقدم كل منهم حتى الحاجز الذي يوقفه، أو يصعد إلى المتن. على المتن / بلا حق / على الرصيف ظلماً · ${listPasserelle('ar')}. مثال مركّب.`, gate: { lien: 'الرابط', num: 'القائمة', chef: 'المدير', role: 'الدور', dep: 'المغادر' }, who: AN.ar, st: { in: 'على المتن', out: 'على الرصيف', bad: 'بلا حق', wrong: 'ظلماً' }, box: ['على المتن', 'بلا حق', 'أُوقف ظلماً'], foot: 'الهاتف المُعار يمر من كل مكان: لا قفل يراه.' },
    phare: { l: 'ar', title: 'إبلاغ الميناء كله', header: `القارب: ${GRP} مشترك. المضاء: وصله الخبر في دقيقة`, alt: `ميناء يُرى من الأعلى كما في خريطة بحرية. منارة تضيء القوارب التي وصلها الخبر بعد دقيقة، كلها أو جزء منها، والباقي في الظل. وتحتها المعنيون وعددهم ${NEAR}، مختلطين بغيرهم أو مُقدَّمين. عدد المشتركين، ثم المدة للجميع / مدة آخر معني إن اختلطوا · ${listPhare('ar')}. مثال مركّب.`, all: 'يصل الخبر إلى الجميع في', sur: 'من', one: 'بعد دقيقة', mix: `المعنيون (${NEAR}) مختلطون بغيرهم`, first: `المعنيون (${NEAR}) قبل غيرهم`, last: 'الأخير بعد', after: 'بعد دقيقة', foot: `فرضية: نحو ${RATE} رسالة في الثانية.` },
    maree: { l: 'ar', title: 'الخادم نائم والمد يعلو', header: 'في كل قارورة، رسائل أربع ساعات', alt: `شريط من ثمانٍ وأربعين ساعة، من الخميس الساعة 18 إلى السبت الساعة 18، فيه اثنتا عشرة قارورة، واحدة لكل أربع ساعات. الرسائل في كل فترة: ${listMsg('ar')}. بعد الاستيقاظ تصل القارورة إلى الرصيف، وما كُتب أثناء التوقف ينتظر خلف كاسر الأمواج، وما تجاوز ${KEEP} ساعة يذهب إلى عرض البحر. ساعات التوقف، ثم الرسائل المتأخرة / الضائعة · ${listMaree('ar')}. مثال مركّب.`, day: ['الخميس', 'الجمعة', 'السبت'], stop: 'توقف', now: 'على الرصيف: وصلت عادياً', late: 'خلف كاسر الأمواج: متأخرة', lost: 'في عرض البحر: ضاعت', foot: `فرضية: تُحفظ ${KEEP} ساعة على الأكثر ثم تضيع.` },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
