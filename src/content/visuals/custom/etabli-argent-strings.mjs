// Data, arithmetic and words of the figures of etabli-argent.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The 1,200 members, the zones, the twelve people, the eight attempts, the twelve items of a profile and
// the seventy-two hours are constructed examples. The figures, the sentences under them, the captions and the check script all use
// the functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const N = '\u00a0';
export const nf = (l, v) => (l === 'ar' ? String(v) : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, l === 'fr' ? N : ','));
// Arabic: a counted noun after a number (one, two, 3 to 10, 11 to 99, then hundreds)
export const arN = (n, sg, one, two, few, many) => (n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
export const hAr = (n) => arN(n, 'ساعة', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة');
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (h|min|s)(?![\wé’])/g, `$1${N}$2`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
// shares a whole number between unequal weights: whole parts first, then one more to the largest remainders (the first in the list if equal)
export const share = (total, w) => { const sum = w.reduce((a, b) => a + b, 0); const q = w.map((x) => (total * x) / sum); const out = q.map((x) => Math.floor(x + 1e-9)); const rest = total - out.reduce((a, b) => a + b, 0); q.map((x, i) => [Math.round((x - out[i]) * 1e6), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, rest).forEach(([, i]) => { out[i] += 1; }); return out; };

// ── 1. the same 1,200 members, shared between more and more zones ─────────
// n zones: the biggest gets n parts, the next n − 1, down to one part for the smallest
export const PL = { min: 1, max: 24, step: 1, def: 8 }; export const MEM = 1200; export const FIT = { age: 30, goal: 50, on: 40 }; export const FITPC = (FIT.age * FIT.goal * FIT.on) / 10000; export const FLOOR = 5;
export const plateau = (n) => { const size = share(MEM, span(1, n).map((i) => n + 1 - i)); const fit = size.map((m) => Math.round((m * FITPC) / 100)); const at = (k) => { let c = 0; for (let i = 0; i < n; i += 1) { c += size[i]; if (k <= c) return fit[i]; } return 0; }; return { size, fit, med: (at(MEM / 2) + at(MEM / 2 + 1)) / 2, low: fit.filter((x) => x < FLOOR).length, last: size[n - 1], lastFit: fit[n - 1] }; };
const plSay = (l) => (n) => { const q = plateau(n);
  if (l === 'fr') return `${n} ${s2(l, n, 'zone ouverte', 'zones ouvertes')}, toujours ${nf(l, MEM)} membres. Personnes actives et compatibles que le membre du milieu trouve dans sa zone : ${q.med}. Zones où l’on en trouve moins de ${FLOOR} : ${q.low}. La plus petite zone : ${nf(l, q.last)} membres, dont ${q.lastFit} ${s2(l, q.lastFit, 'compatible', 'compatibles')}. ${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'zone', 'zones')} open, still ${nf(l, MEM)} members. Active, compatible people that the member in the middle finds in their zone: ${q.med}. Zones with fewer than ${FLOOR}: ${q.low}. The smallest zone: ${nf(l, q.last)} members, ${q.lastFit} of them compatible. ${EX.en}`;
  return `عدد المناطق المفتوحة: ${n}، والأعضاء دائماً ${MEM}. من يجدهم العضو الأوسط في منطقته من نشطين مناسبين: ${q.med}. المناطق التي فيها أقل من ${FLOOR}: ${q.low}. أصغر منطقة، عدد أعضائها: ${q.last}، والمناسبون منهم: ${q.lastFit}. ${EX.ar}`; };

// ── 2. twelve people, a number of requests allowed per week ───────────────
export const CO = { min: 1, max: 20, step: 1, def: 10 }; export const ATT = [28, 18, 13, 10, 8, 7, 6, 5, 3, 2, 0, 0]; export const NP = ATT.length; export const CAP = 10;
export const coupelles = (v) => { const got = share(v * NP, ATT); const read = got.map((x) => Math.min(x, CAP)); const sum = (a) => a.reduce((m, x) => m + x, 0); return { got, read, sent: v * NP, nr: sum(read), un: v * NP - sum(read), none: got.filter((x) => !x).length, full: got.filter((x) => x > CAP).length }; };
const coSay = (l) => (v) => { const q = coupelles(v);
  if (l === 'fr') return `${v} ${s2(l, v, 'demande permise', 'demandes permises')} par personne et par semaine : ${q.sent} envoyées par les ${NP}. Lues : ${q.nr}. Jamais lues : ${q.un}. Personnes qui ne reçoivent rien : ${q.none}. ${EX.fr}`;
  if (l === 'en') return `${v} ${s2(l, v, 'request', 'requests')} allowed per person per week: ${q.sent} sent by the ${NP} people. Read: ${q.nr}. Never read: ${q.un}. People who receive nothing: ${q.none}. ${EX.en}`;
  return `عدد الطلبات المسموح بها لكل شخص في الأسبوع: ${v}، فيرسل الجميع، وعددهم ${NP}: ${q.sent}. المقروءة: ${q.nr}. التي لم تُقرأ: ${q.un}. من لا يصلهم شيء: ${q.none}. ${EX.ar}`; };

// ── 3. five locks, eight attempts ─────────────────────────────────────────
export const LK = ['tel', 'video', 'flou', 'msg', 'hum']; export const LK_DEF = { tel: true, video: false, flou: false, msg: true, hum: false };
export const AT = ['vol', 'ban', 'arg', 'cap', 'min', 'mar', 'pub', 'hon']; export const HONEST = 'hon'; export const NB = AT.length - 1;
// the lock that stops an attempt, or null. A person who reads reports catches what the retained messages have let through, and pauses the honest member meanwhile.
export const stopAt = (a, s) => ({ vol: s.video && 'video', ban: s.tel && 'tel', arg: (s.msg && 'msg') || (s.hum && 'hum'), cap: s.flou && 'flou', min: s.video && 'video', mar: null, pub: (s.msg && 'msg') || (s.hum && 'hum'), hon: s.hum && 'hum' }[a] || null);
export const maillons = (s) => { const stop = Object.fromEntries(AT.map((a) => [a, stopAt(a, s)])); const bad = AT.filter((a) => a !== HONEST); return { on: LK.filter((k) => !!s[k]), stop, pass: bad.filter((a) => !stop[a]), held: bad.filter((a) => stop[a]), hurt: stop[HONEST] ? 1 : 0 }; };
export const LN = {
  fr: { tel: 'Un numéro confirmé, un compte', video: 'Courte vidéo comparée aux photos', flou: 'Photos floues jusqu’aux deux oui', msg: 'Argent, code ou lien : message retenu', hum: 'Signalement lu par une personne, compte en pause' },
  en: { tel: 'One confirmed number, one account', video: 'Short video compared with the photos', flou: 'Photos blurred until both say yes', msg: 'Money, code or link: message held', hum: 'Report read by a person, account paused' },
  ar: { tel: 'رقم مؤكَّد واحد، حساب واحد', video: 'فيديو قصير يُقارن بالصور', flou: 'صور مموّهة حتى موافقة الطرفين', msg: 'مال أو رمز أو رابط: الرسالة تُحجز', hum: 'بلاغ يقرؤه شخص، والحساب معلّق' },
};
export const AN = {
  fr: { vol: 'photos prises à quelqu’un d’autre', ban: 'personne bloquée qui revient', arg: 'demande d’argent après deux semaines', cap: 'capture d’une photo avant les deux oui', min: 'moins de 18 ans qui ment sur son âge', mar: 'personne mariée qui le cache', pub: 'même publicité envoyée à 40 personnes', hon: 'membre honnête signalé à tort' },
  en: { vol: 'photos taken from somebody else', ban: 'blocked person who comes back', arg: 'request for money after two weeks', cap: 'screenshot of a photo before both say yes', min: 'person under 18 who lies about their age', mar: 'married person who hides it', pub: 'same advert sent to 40 people', hon: 'honest member wrongly reported' },
  ar: { vol: 'صور مأخوذة من شخص آخر', ban: 'شخص محظور يعود', arg: 'طلب مال بعد أسبوعين', cap: 'لقطة شاشة لصورة قبل موافقة الطرفين', min: 'شخص دون 18 سنة يكذب في عمره', mar: 'شخص متزوج يخفي ذلك', pub: 'إعلان واحد أُرسل إلى 40 شخصاً', hon: 'عضو صادق أُبلغ عنه ظلماً' },
};
const maSay = (l) => (s) => { const q = maillons(s); const J = (L, M) => (L.length ? ` (${L.map((k) => M[l][k]).join(semi(l))})` : ''); const k = q.on.length;
  if (l === 'fr') return `${k} ${s2(l, k, 'verrou coché', 'verrous cochés')} sur ${LK.length}${J(q.on, LN)}. ${s2(l, q.pass.length, 'Passe', 'Passent')} : ${q.pass.length} sur ${NB}${J(q.pass, AN)}. ${s2(l, q.held.length, 'Arrêtée', 'Arrêtées')} : ${q.held.length}${J(q.held, AN)}. Membre honnête mis en pause à tort : ${q.hurt}. ${EX.fr}`;
  if (l === 'en') return `${k} ${s2(l, k, 'lock', 'locks')} ticked out of ${LK.length}${J(q.on, LN)}. Getting through: ${q.pass.length} out of ${NB}${J(q.pass, AN)}. Stopped: ${q.held.length}${J(q.held, AN)}. Honest member wrongly paused: ${q.hurt}. ${EX.en}`;
  return `الأقفال المختارة: ${k} من ${LK.length}${J(q.on, LN)}. ما يمر: ${q.pass.length} من ${NB}${J(q.pass, AN)}. ما يُوقف: ${q.held.length}${J(q.held, AN)}. عضو صادق عُلّق حسابه ظلماً: ${q.hurt}. ${EX.ar}`; };

// ── 4. five viewers, twelve items of a profile ────────────────────────────
export const VW = ['vis', 'mem', 'oui', 'pro', 'mod']; export const VW_DEF = 'mem';
export const IT = ['prenom', 'age', 'wilaya', 'cherche', 'verif', 'floue', 'claire', 'messages', 'signal', 'nom', 'tel', 'adresse']; export const NI = IT.length;
const BASE = ['prenom', 'age', 'wilaya', 'cherche', 'verif'];
export const SEE = { vis: [], mem: [...BASE, 'floue'], oui: [...BASE, 'claire', 'messages'], pro: BASE, mod: [...BASE, 'floue', 'claire', 'signal'] };
export const broche = (w) => ({ vis: IT.filter((k) => SEE[w].includes(k)), hid: IT.filter((k) => !SEE[w].includes(k)) });
export const NEVER = IT.filter((k) => VW.every((w) => !SEE[w].includes(k)));
export const VN = {
  fr: { vis: 'Visiteur sans compte', mem: 'Membre connecté', oui: 'Membre après les deux oui', pro: 'Proche choisi par le membre', mod: 'Équipe de modération' },
  en: { vis: 'Visitor without an account', mem: 'Signed-in member', oui: 'Member after both say yes', pro: 'Relative chosen by the member', mod: 'Moderation team' },
  ar: { vis: 'زائر بلا حساب', mem: 'عضو مسجَّل', oui: 'عضو بعد موافقة الطرفين', pro: 'قريب اختاره العضو', mod: 'فريق الإشراف' },
};
export const IN = {
  fr: { prenom: 'prénom', age: 'âge', wilaya: 'wilaya', cherche: 'ce que la personne cherche', verif: 'contrôle fait, oui ou non', floue: 'photo floue', claire: 'photo claire', messages: 'messages', signal: 'signalements', nom: 'nom de famille', tel: 'numéro de téléphone', adresse: 'adresse exacte' },
  en: { prenom: 'first name', age: 'age', wilaya: 'wilaya', cherche: 'what the person is looking for', verif: 'check done, yes or no', floue: 'blurred photo', claire: 'clear photo', messages: 'messages', signal: 'reports', nom: 'family name', tel: 'phone number', adresse: 'exact address' },
  ar: { prenom: 'الاسم الأول', age: 'العمر', wilaya: 'الولاية', cherche: 'ما يبحث عنه الشخص', verif: 'هل تم التحقق، نعم أو لا', floue: 'الصورة المموّهة', claire: 'الصورة الواضحة', messages: 'الرسائل', signal: 'البلاغات', nom: 'اللقب العائلي', tel: 'رقم الهاتف', adresse: 'العنوان الدقيق' },
};
const brSay = (l) => (w) => { const q = broche(w); const J = (L) => L.map((k) => IN[l][k]).join(semi(l)); const a = q.vis.length; const b = q.hid.length;
  if (l === 'fr') return `${VN.fr[w]} : ${a} ${s2(l, a, 'information visible', 'informations visibles')} sur ${NI}${a ? ` (${J(q.vis)})` : ''}. ${s2(l, b, 'Cachée', 'Cachées')} : ${b}${a ? ` (${J(q.hid)})` : ', donc tout'}. ${EX.fr}`;
  if (l === 'en') return `${VN.en[w]}: ${a} ${s2(l, a, 'item', 'items')} visible out of ${NI}${a ? ` (${J(q.vis)})` : ''}. Hidden: ${b}${a ? ` (${J(q.hid)})` : ', that is, everything'}. ${EX.en}`;
  return `${VN.ar[w]}: الظاهر ${a} من ${NI}${a ? ` (${J(q.vis)})` : ''}. المخفي: ${b}${a ? ` (${J(q.hid)})` : '، أي كل شيء'}. ${EX.ar}`; };

// ── 5. seventy-two hours after the first report ───────────────────────────
// WR: hours at which the reported account writes to one more person; RP: hours of the first three reports, from three people;
// HON: number of reports against six honest accounts of the example; HT: hour of the third report against the only one that reaches three
export const SA = { min: 0, max: 72, step: 6, def: 24 }; export const WR = [1, 3, 5, 8, 9, 14, 20, 21, 23, 26, 27, 31, 33, 38, 44, 46, 47, 52, 57, 58, 63, 68, 69, 71]; export const RP = [0, 10, 19]; export const NR = RP.length;
export const HON = [1, 1, 2, 1, 3, 1]; export const NH = HON.length; export const HT = 12;
export const sautoir = (h) => { const auto = Math.min(h, RP[NR - 1]); const wait = Math.max(0, h - HT); return { hand: WR.filter((t) => t < h).length, auto: WR.filter((t) => t < auto).length, hurt: wait ? HON.filter((x) => x >= NR).length : 0, wait, stop: auto }; };
const saSay = (l) => (h) => { const q = sautoir(h);
  if (l === 'fr') return `Signalement lu ${h ? `après ${h} h` : 'tout de suite, à 0 h'} : ${q.hand} ${s2(l, q.hand, 'personne de plus contactée', 'personnes de plus contactées')} avant la pause. Avec une pause automatique après ${NR} signalements : ${q.auto}. Son coût : ${q.hurt} compte honnête sur ${NH} en pause à tort${q.hurt ? `, pendant ${q.wait} h` : ''}. ${EX.fr}`;
  if (l === 'en') return `Report read ${h ? `after ${h} h` : 'at once, at 0 h'}: ${q.hand} more ${s2(l, q.hand, 'person', 'people')} contacted before the pause. With an automatic pause after ${NR} reports: ${q.auto}. Its cost: ${q.hurt} honest ${s2(l, q.hurt, 'account', 'accounts')} out of ${NH} wrongly paused${q.hurt ? `, for ${q.wait} h` : ''}. ${EX.en}`;
  return `${h ? `المدة قبل قراءة البلاغ: ${hAr(h)}` : 'قُرئ البلاغ فوراً، بعد 0 ساعة'}. أشخاص آخرون وصلتهم رسالة قبل التعليق: ${q.hand}. ومع تعليق آلي بعد ${NR} بلاغات: ${q.auto}. ثمن ذلك، حسابات صادقة عُلّقت ظلماً: ${q.hurt} من ${NH}${q.hurt ? `، والمدة: ${hAr(q.wait)}` : ''}. ${EX.ar}`; };

// ── lists used by the captions and the descriptions ───────────────────────
export const listPlateau = (l) => [1, 4, 8, 12, 18, 24].map((n) => { const q = plateau(n); return `${n}${col(l)} ${q.med} / ${q.low} / ${q.lastFit}`; }).join(semi(l));
export const listAtt = (l) => ATT.join(l === 'ar' ? '، ' : ', ');
export const listCoupelles = (l) => [1, 3, 5, 10, 15, 20].map((v) => { const q = coupelles(v); return `${v}${col(l)} ${q.nr} / ${q.un} / ${q.none}`; }).join(semi(l));
const T = (...a) => Object.fromEntries(LK.map((k) => [k, a.includes(k)]));
export const SETS = [T(), T('tel'), T('tel', 'msg'), T('tel', 'video', 'flou', 'msg'), T(...LK)];
const PN = { fr: ['aucun verrou', 'le numéro seul', 'numéro et messages', 'tous sauf la personne', 'les cinq'], en: ['no lock', 'the number alone', 'number and messages', 'all but the person', 'all five'], ar: ['بلا قفل', 'الرقم وحده', 'الرقم والرسائل', 'الكل إلا الشخص', 'الخمسة'] };
export const listMaillons = (l) => SETS.map((s, i) => { const q = maillons(s); return `${PN[l][i]}${col(l)} ${q.pass.length} / ${q.held.length} / ${q.hurt}`; }).join(semi(l));
export const listBroche = (l) => VW.map((w) => { const q = broche(w); return `${VN[l][w]}${col(l)} ${q.vis.length} / ${q.hid.length}`; }).join(semi(l));
export const listSautoir = (l) => [0, 6, 24, 48, 72].map((h) => { const q = sautoir(h); return `${h}${col(l)} ${q.hand} / ${q.auto} / ${q.wait}`; }).join(semi(l));

const C0 = {
  fr: {
    plateau: { label: 'Zones ouvertes', format: (v) => String(v), say: plSay('fr') },
    coupelles: { label: 'Demandes permises par semaine', format: (v) => String(v), say: coSay('fr') },
    maillons: { label: 'Les verrous', options: LN.fr, say: maSay('fr') },
    broche: { label: 'Qui regarde la fiche', options: VN.fr, say: brSay('fr') },
    sautoir: { label: 'Heures avant qu’une personne lise', format: (v) => `${v} h`, say: saSay('fr') },
  },
  en: {
    plateau: { label: 'Zones open', format: (v) => String(v), say: plSay('en') },
    coupelles: { label: 'Requests allowed per week', format: (v) => String(v), say: coSay('en') },
    maillons: { label: 'The locks', options: LN.en, say: maSay('en') },
    broche: { label: 'Who is looking at the profile', options: VN.en, say: brSay('en') },
    sautoir: { label: 'Hours before a person reads', format: (v) => `${v} h`, say: saSay('en') },
  },
  ar: {
    plateau: { label: 'المناطق المفتوحة', format: (v) => String(v), say: plSay('ar') },
    coupelles: { label: 'الطلبات المسموح بها في الأسبوع', format: (v) => String(v), say: coSay('ar') },
    maillons: { label: 'الأقفال', options: LN.ar, say: maSay('ar') },
    broche: { label: 'من ينظر إلى البطاقة', options: VN.ar, say: brSay('ar') },
    sautoir: { label: 'الساعات قبل أن يقرأ شخص', format: (v) => `${v} سا`, say: saSay('ar') },
  },
};
export const CONTROLS = { ...C0, fr: typo(C0.fr) };

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Mariage, rencontre sérieuse · 2027', title: ['Créer un', 'site de', 'rencontre'], titleSize: 108, subtitle: ['Un fermoir a deux moitiés.', 'Aucune ne se ferme seule.'] },
    plateau: { l: 'fr', title: 'Les mêmes perles, plus de cases', header: 'Une case : une zone. Une perle : une personne compatible', alt: `Un plateau d’orfèvre en bois clair, avec une case par zone ouverte. Dans chaque case, le nombre de membres de la zone et une perle par personne active et compatible. Quand les zones se multiplient, les perles se dispersent. Zones, puis personnes trouvées par le membre du milieu / zones à moins de ${FLOOR} / personnes compatibles dans la plus petite · ${listPlateau('fr')}. Exemple construit.`, zone: (n) => (n < 2 ? 'zone ouverte' : 'zones ouvertes'), total: `${nf('fr', MEM)} membres`, box: ['Membre du milieu', `Zones à moins de ${FLOOR}`, 'La plus petite'], foot: `En haut de la case : ses membres. Triangle : moins de ${FLOOR}.` },
    coupelles: { l: 'fr', title: 'Douze coupelles, une semaine', header: 'Dans la coupelle : lues. Sur le feutre : jamais lues', alt: `Douze petites coupelles d’argent, une par personne. Les perles bleues dans la coupelle sont les demandes lues, ${CAP} au plus ; les perles corail tombées sur le feutre ne sont jamais lues ; deux coupelles restent vides. Demandes permises, puis lues / jamais lues / personnes qui ne reçoivent rien · ${listCoupelles('fr')}. Exemple construit.`, per: (n) => (n < 2 ? 'demande par personne' : 'demandes par personne'), week: 'chaque semaine', none: 'rien', box: ['Envoyées', 'Lues', 'Non lues', 'Sans rien'], foot: `Hypothèse : chacun lit ${CAP} demandes par semaine, pas plus.` },
    maillons: { l: 'fr', title: 'Cinq maillons, huit pièces', header: 'Un verrou coché se ferme et retient sa pièce', alt: `Une chaîne de sûreté verticale avec cinq fermoirs numérotés, ouverts ou fermés. À gauche, les pièces retenues ; à droite, celles qui passent. Tentatives qui passent / arrêtées / membre honnête en pause à tort · ${listMaillons('fr')}. Exemple construit.`, lock: { tel: ['numéro'], video: ['vidéo'], flou: ['floutage'], msg: ['messages'], hum: ['personne'] }, who: { vol: ['photos prises', 'à quelqu’un d’autre'], ban: ['personne bloquée', 'qui revient'], arg: ['demande d’argent', 'après 2 semaines'], cap: ['capture de photo', 'avant les deux oui'], min: ['moins de 18 ans', 'qui ment'], mar: ['personne mariée', 'qui le cache'], pub: ['même publicité', 'à 40 personnes'], hon: ['membre honnête', 'signalé à tort'] }, side: ['Arrêtées', 'Passent'], box: ['Passent', 'Arrêtées', 'En pause à tort'], foot: 'Le mensonge sur sa situation passe toujours.' },
    broche: { l: 'fr', title: 'Douze champs d’émail', header: 'Émaillé : visible. Hachuré : caché', alt: `Une grande broche ronde de douze champs, un par information d’un profil. Les champs visibles sont émaillés et cochés, les autres sont en argent nu et hachuré. Personne qui regarde, puis visibles / cachées · ${listBroche('fr')}. Exemple construit.`, field: { prenom: ['prénom'], age: ['âge'], wilaya: ['wilaya'], cherche: ['ce qu’on', 'cherche'], verif: ['contrôle', 'fait'], floue: ['photo', 'floue'], claire: ['photo', 'claire'], messages: ['messages'], signal: ['signale-', 'ments'], nom: ['nom de', 'famille'], tel: ['numéro'], adresse: ['adresse'] }, of: `sur ${NI}`, vis: ['visible', 'visibles'], who: VN.fr, foot: 'Nom, numéro et adresse : jamais ouverts par le site.' },
    sautoir: { l: 'fr', title: 'Un signalement qui attend', header: 'Perle corail : une personne de plus contactée', alt: `Un sautoir de soixante-douze heures en trois rangs, un par jour. Chaque perle corail est une personne de plus contactée par le compte signalé ; un fermoir coupe le collier à l’heure où une personne lit ; trois losanges marquent les trois signalements. Heures d’attente, puis personnes contactées sans pause automatique / avec / heures de pause à tort d’un compte honnête · ${listSautoir('fr')}. Exemple construit.`, day: ['1er jour', '2e jour', '3e jour'], read: 'lu', box: ['Sans pause auto', 'Avec pause auto', 'Honnête en pause'], h: (v) => `${v} h`, foot: `Losange : un signalement. Au ${NR}e, la pause automatique.` },
  },
  en: {
    cover: { eyebrow: 'Marriage, serious dating · 2027', title: ['Create a', 'dating', 'site'], titleSize: 108, subtitle: ['A clasp has two halves.', 'Neither closes alone.'] },
    plateau: { l: 'en', title: 'The same beads, more boxes', header: 'One box: one zone. One bead: one compatible person', alt: `A silversmith's tray in pale wood, with one compartment per zone opened. In each one, the number of members of the zone and one bead per active, compatible person. As the zones multiply, the beads scatter. Zones, then people found by the member in the middle / zones with fewer than ${FLOOR} / compatible people in the smallest · ${listPlateau('en')}. Constructed example.`, zone: (n) => (n === 1 ? 'zone open' : 'zones open'), total: `${nf('en', MEM)} members`, box: ['Middle member', `Fewer than ${FLOOR}`, 'The smallest'], foot: `Top of the box: its members. Triangle: fewer than ${FLOOR}.` },
    coupelles: { l: 'en', title: 'Twelve dishes, one week', header: 'In the dish: read. On the felt: never read', alt: `Twelve small silver dishes, one per person. The blue beads in the dish are the requests read, ${CAP} at most; the coral beads fallen on the felt are never read; two dishes stay empty. Requests allowed, then read / never read / people who receive nothing · ${listCoupelles('en')}. Constructed example.`, per: (n) => (n === 1 ? 'request per person' : 'requests per person'), week: 'every week', none: 'none', box: ['Sent', 'Read', 'Unread', 'Got none'], foot: `Assumption: each person reads ${CAP} requests a week, no more.` },
    maillons: { l: 'en', title: 'Five links, eight pieces', header: 'A ticked lock closes and holds its piece', alt: `A vertical safety chain with five numbered clasps, open or closed. On the left, the pieces held; on the right, those that get through. Attempts getting through / stopped / honest member wrongly paused · ${listMaillons('en')}. Constructed example.`, lock: { tel: ['number'], video: ['video'], flou: ['blur'], msg: ['messages'], hum: ['person'] }, who: { vol: ['photos taken', 'from someone else'], ban: ['blocked person', 'who comes back'], arg: ['asks for money', 'after 2 weeks'], cap: ['photo screenshot', 'before both yes'], min: ['under 18', 'and lying'], mar: ['married person', 'who hides it'], pub: ['same advert', 'to 40 people'], hon: ['honest member', 'wrongly reported'] }, side: ['Stopped', 'Get through'], box: ['Get through', 'Stopped', 'Wrongly paused'], foot: 'A lie about one’s own situation always gets through.' },
    broche: { l: 'en', title: 'Twelve fields of enamel', header: 'Enamelled: visible. Hatched: hidden', alt: `A large round brooch with twelve fields, one per item of a profile. The visible fields are enamelled and ticked, the others are bare hatched silver. Person looking, then visible / hidden · ${listBroche('en')}. Constructed example.`, field: { prenom: ['first', 'name'], age: ['age'], wilaya: ['wilaya'], cherche: ['looking', 'for'], verif: ['check', 'done'], floue: ['blurred', 'photo'], claire: ['clear', 'photo'], messages: ['messages'], signal: ['reports'], nom: ['family', 'name'], tel: ['phone'], adresse: ['address'] }, of: `of ${NI}`, vis: ['visible', 'visible'], who: VN.en, foot: 'Family name, phone, address: never opened by the site.' },
    sautoir: { l: 'en', title: 'A report that waits', header: 'Coral bead: one more person contacted', alt: `A long necklace of seventy-two hours in three strands, one per day. Each coral bead is one more person contacted by the reported account; a clasp cuts the necklace at the hour when a person reads; three lozenges mark the three reports. Hours of waiting, then people contacted without automatic pause / with / hours an honest account is wrongly paused · ${listSautoir('en')}. Constructed example.`, day: ['Day 1', 'Day 2', 'Day 3'], read: 'read', box: ['No auto pause', 'With auto pause', 'Honest, paused'], h: (v) => `${v} h`, foot: `Lozenge: one report. At number ${NR}, the automatic pause.` },
  },
  ar: {
    cover: { eyebrow: 'زواج وتعارف جاد · 2027', title: ['إنشاء', 'موقع زواج'], titleSize: 124, subtitle: ['للمشبك نصفان.', 'ولا يُغلق أحدهما وحده.'] },
    plateau: { l: 'ar', title: 'الخرزات نفسها، وخانات أكثر', header: 'كل خانة منطقة، وكل خرزة شخص مناسب', alt: `صينية صائغ من خشب فاتح فيها خانة لكل منطقة مفتوحة. في كل خانة عدد أعضاء المنطقة وخرزة لكل شخص نشط مناسب. وكلما كثرت المناطق تفرّقت الخرزات. عدد المناطق، ثم من يجدهم العضو الأوسط / المناطق التي فيها أقل من ${FLOOR} / المناسبون في أصغرها · ${listPlateau('ar')}. مثال مركّب.`, zone: (n) => (n === 2 ? 'منطقتان مفتوحتان' : n > 2 && n < 11 ? 'مناطق مفتوحة' : 'منطقة مفتوحة'), total: `عدد الأعضاء ${MEM}`, box: ['العضو الأوسط', `مناطق دون ${FLOOR}`, 'أصغر منطقة'], foot: `في أعلى الخانة أعضاؤها. المثلث: أقل من ${FLOOR}.` },
    coupelles: { l: 'ar', title: 'اثنا عشر صحناً في أسبوع', header: 'في الصحن: قُرئت. على اللباد: لم تُقرأ', alt: `اثنا عشر صحناً صغيراً من الفضة، صحن لكل شخص. الخرزات الزرقاء في الصحن طلبات قُرئت، ${CAP} على الأكثر، والخرزات المرجانية الساقطة على اللباد لم تُقرأ، وصحنان يبقيان فارغين. الطلبات المسموح بها، ثم المقروءة / غير المقروءة / من لا يصلهم شيء · ${listCoupelles('ar')}. مثال مركّب.`, per: (n) => `${n === 1 ? 'طلب' : n === 2 ? 'طلبان' : n < 11 ? 'طلبات' : 'طلباً'} لكل شخص`, week: 'كل أسبوع', none: 'لا شيء', box: ['المرسلة', 'المقروءة', 'لم تُقرأ', 'بلا طلب'], foot: `فرضية: يقرأ كل شخص ${CAP} طلبات في الأسبوع، لا أكثر.` },
    maillons: { l: 'ar', title: 'خمس حلقات وثماني قطع', header: 'القفل المختار يُغلق ويمسك قطعته', alt: `سلسلة أمان عمودية فيها خمسة مشابك مرقّمة، مفتوحة أو مغلقة. في جهة القطع الموقوفة، وفي الجهة الأخرى ما يمر. المحاولات التي تمر / الموقوفة / عضو صادق عُلّق حسابه ظلماً · ${listMaillons('ar')}. مثال مركّب.`, lock: { tel: ['الرقم'], video: ['الفيديو'], flou: ['التمويه'], msg: ['الرسائل'], hum: ['شخص'] }, who: { vol: ['صور مأخوذة', 'من شخص آخر'], ban: ['شخص محظور', 'يعود'], arg: ['طلب مال', 'بعد أسبوعين'], cap: ['لقطة لصورة', 'قبل الموافقتين'], min: ['دون 18 سنة', 'ويكذب في عمره'], mar: ['شخص متزوج', 'يخفي ذلك'], pub: ['إعلان واحد', 'إلى 40 شخصاً'], hon: ['عضو صادق', 'أُبلغ عنه ظلماً'] }, side: ['ما يُوقف', 'ما يمر'], box: ['ما يمر', 'ما يُوقف', 'عُلّق ظلماً'], foot: 'الكذب في الحالة الشخصية يمر دائماً.' },
    broche: { l: 'ar', title: 'اثنا عشر حقلاً من المينا', header: 'المطلي بالمينا: ظاهر. والمخطّط: مخفي', alt: `دبوس دائري كبير فيه اثنا عشر حقلاً، حقل لكل معلومة في البطاقة. الحقول الظاهرة مطلية بالمينا وعليها علامة، والأخرى فضة عارية مخطّطة. من ينظر، ثم الظاهر / المخفي · ${listBroche('ar')}. مثال مركّب.`, field: { prenom: ['الاسم', 'الأول'], age: ['العمر'], wilaya: ['الولاية'], cherche: ['ما', 'يُبحث عنه'], verif: ['تم', 'التحقق'], floue: ['صورة', 'مموّهة'], claire: ['صورة', 'واضحة'], messages: ['الرسائل'], signal: ['البلاغات'], nom: ['اللقب', 'العائلي'], tel: ['رقم', 'الهاتف'], adresse: ['العنوان'] }, of: `من ${NI}`, vis: ['ظاهر', 'ظاهر'], who: VN.ar, foot: 'اللقب والرقم والعنوان: لا يفتحها الموقع أبداً.' },
    sautoir: { l: 'ar', title: 'بلاغ ينتظر', header: 'الخرزة المرجانية: شخص آخر وصلته رسالة', alt: `قلادة طويلة من اثنتين وسبعين ساعة في ثلاثة صفوف، صف لكل يوم. كل خرزة مرجانية شخص آخر راسله الحساب المبلَّغ عنه، ومشبك يقطع القلادة ساعة يقرأ شخص البلاغ، وثلاث معيّنات تشير إلى البلاغات الثلاثة. ساعات الانتظار، ثم من وصلتهم رسالة من دون تعليق آلي / معه / ساعات تعليق حساب صادق ظلماً · ${listSautoir('ar')}. مثال مركّب.`, day: ['اليوم 1', 'اليوم 2', 'اليوم 3'], read: 'قُرئ', box: ['بلا تعليق آلي', 'مع تعليق آلي', 'صادق معلّق'], h: (v) => `${v} سا`, foot: `كل معيّن بلاغ. وعند البلاغ ${NR} يبدأ التعليق الآلي.` },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
