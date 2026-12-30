// Data, arithmetic and words of the figures of album-timbres.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The team of 30, its changes, the eight meetings, the seven events and the day of 24 conversations are
// constructed examples. The figure of the code (loupe) is a real computation: the capacities are those of the maker's table, level M,
// binary column. The figures, the sentences under them, the captions and the check script all use the functions below.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const N = '\u00a0';
// Arabic: a counted noun after a number (one, two, 3 to 10, 11 to 99, then hundreds)
export const arN = (n, sg, one, two, few, many) => (n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : n % 100 >= 11 ? `${n} ${many}` : `${n} ${sg}`);
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (mm)(?![\wé’])/g, `$1${N}$2`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. thirty printed cards, twenty-four months ───────────────────────────
// each change: [month, kind, people whose printed card it touches]; an arrival touches no printed card
export const AL = { min: 0, max: 24, step: 1, def: 6 }; export const TEAM = 30; const ALL = span(1, TEAM);
export const EV = [
  [1, 'tel', [4]], [2, 'poste', [11]], [3, 'depart', [22]], [4, 'arrivee', []], [5, 'tel', [17]], [6, 'poste', [8]], [6, 'tel', [21]], [7, 'depart', [29]], [8, 'tel', [13]], [9, 'arrivee', []],
  [10, 'agence', [25, 26, 27, 28, 29, 30]], [11, 'mail', [2]], [12, 'poste', [19]], [12, 'tel', [24]], [13, 'depart', [6]], [14, 'tel', [15]], [15, 'arrivee', []], [16, 'poste', [20]],
  [17, 'tel', [4]], [18, 'site', ALL], [19, 'poste', [1]], [20, 'depart', [23]], [21, 'arrivee', []], [22, 'tel', [9]], [23, 'poste', [15]], [24, 'siege', ALL],
];
// the first change that makes a printed card wrong: { person: [month, kind] }
export const FIRST = Object.fromEntries(ALL.map((p) => { const e = EV.find((x) => x[2].includes(p)); return [p, [e[0], e[1]]]; }));
export const album = (m) => { const past = EV.filter((e) => e[0] <= m); const wrong = ALL.filter((p) => FIRST[p][0] <= m); return { wrong: wrong.length, right: TEAM - wrong.length, list: wrong, fixes: past.length, came: past.filter((e) => e[1] === 'arrivee').length, left: past.filter((e) => e[1] === 'depart').length, now: EV.filter((e) => e[0] === m) }; };
const CH = {
  fr: { tel: (p) => `la personne ${p} change de numéro`, poste: (p) => `la personne ${p} change de fonction`, depart: (p) => `la personne ${p} s’en va`, arrivee: () => 'une personne arrive', agence: () => 'une agence de 6 personnes déménage', mail: (p) => `la personne ${p} change d’adresse e-mail`, site: () => 'le site change d’adresse', siege: () => 'le siège déménage' },
  en: { tel: (p) => `person ${p} changes number`, poste: (p) => `person ${p} changes job title`, depart: (p) => `person ${p} leaves`, arrivee: () => 'one person arrives', agence: () => 'a branch of 6 people moves', mail: (p) => `person ${p} changes e-mail address`, site: () => 'the site changes address', siege: () => 'the head office moves' },
  ar: { tel: (p) => `الشخص ${p} يغيّر رقمه`, poste: (p) => `الشخص ${p} يغيّر وظيفته`, depart: (p) => `الشخص ${p} يغادر`, arrivee: () => 'يصل موظف جديد', agence: () => 'فرع فيه 6 أشخاص ينتقل إلى عنوان آخر', mail: (p) => `الشخص ${p} يغيّر بريده الإلكتروني`, site: () => 'عنوان الموقع يتغيّر', siege: () => 'المقر ينتقل إلى عنوان آخر' },
};
export const moAr = (n) => arN(n, 'شهر', 'شهر واحد', 'شهران', 'أشهر', 'شهراً');
const alSay = (l) => (m) => { const q = album(m); const now = q.now.map((e) => CH[l][e[1]](e[2][0])).join(semi(l));
  if (l === 'fr') return `${m ? `${m} mois après l’impression` : 'Le jour de l’impression'} : ${q.wrong} ${s2(l, q.wrong, 'carte fausse', 'cartes fausses')} sur ${TEAM}, ${q.right} ${s2(l, q.right, 'juste', 'justes')}. ${m ? `Ce mois-là : ${now}.` : 'Rien n’a encore changé.'} ${s2(l, q.came, 'Personne arrivée', 'Personnes arrivées')} sans carte : ${q.came}. Corrections faites en ligne depuis le début : ${q.fixes}. ${EX.fr}`;
  if (l === 'en') return `${m ? `${m} ${s2(l, m, 'month', 'months')} after printing` : 'On printing day'}: ${q.wrong} ${s2(l, q.wrong, 'card', 'cards')} out of ${TEAM} wrong, ${q.right} right. ${m ? `That month: ${now}.` : 'Nothing has changed yet.'} People who arrived and have no card: ${q.came}. Corrections made online since the start: ${q.fixes}. ${EX.en}`;
  return `${m ? `المدة بعد الطباعة: ${moAr(m)}` : 'يوم الطباعة'}. البطاقات الخاطئة: ${q.wrong} من ${TEAM}، والصحيحة: ${q.right}. ${m ? `في ذلك الشهر: ${now}.` : 'لم يتغيّر شيء بعد.'} من وصلوا وليست لهم بطاقة: ${q.came}. التصحيحات على الصفحة منذ البداية: ${q.fixes}. ${EX.ar}`; };

// ── 2. five ways to give it, eight meetings ───────────────────────────────
export const WY = ['puce', 'qr', 'adr', 'fiche', 'encre']; export const WY_DEF = { puce: true, qr: true, adr: false, fiche: false, encre: false };
export const MT = ['rec', 'sans', 'hall', 'batt', 'visio', 'metal', 'lien', 'non'];
// a contact counts if the other person holds a name AND a way to answer before leaving the place
export const OKW = { rec: WY, sans: ['qr', 'adr', 'fiche', 'encre'], hall: ['encre'], batt: ['puce', 'qr', 'adr', 'encre'], visio: ['qr', 'adr', 'fiche'], metal: ['qr', 'adr', 'fiche', 'encre'], lien: ['encre'], non: [] };
export const tri = (s) => { const on = WY.filter((k) => !!s[k]); const by = Object.fromEntries(MT.map((m) => [m, on.find((k) => OKW[m].includes(k)) || null])); return { on, by, yes: MT.filter((m) => by[m]), no: MT.filter((m) => !by[m]) }; };
export const WN = {
  fr: { puce: 'Puce à toucher', qr: 'QR code', adr: 'Adresse courte imprimée', fiche: 'Fiche contact envoyée', encre: 'Nom et numéro à l’encre' },
  en: { puce: 'Chip to tap', qr: 'QR code', adr: 'Short printed address', fiche: 'Contact file sent', encre: 'Name and number in ink' },
  ar: { puce: 'شريحة تُلمس', qr: 'رمز QR', adr: 'عنوان قصير مطبوع', fiche: 'ملف جهة اتصال يُرسل', encre: 'الاسم والرقم بالحبر' },
};
export const MN = {
  fr: { rec: 'téléphone récent', sans: 'téléphone sans lecteur NFC', hall: 'salle sans réseau', batt: 'votre téléphone est éteint', visio: 'appel en visio', metal: 'carte à finition métal', lien: 'personne qui n’ouvre aucun lien', non: 'personne qui ne souhaite rien échanger' },
  en: { rec: 'recent phone', sans: 'phone without an NFC reader', hall: 'hall without network', batt: 'your phone is flat', visio: 'video call', metal: 'card with a metal finish', lien: 'person who opens no link', non: 'person who does not wish to exchange' },
  ar: { rec: 'هاتف حديث', sans: 'هاتف بلا قارئ NFC', hall: 'قاعة بلا شبكة', batt: 'هاتفك منطفئ', visio: 'مكالمة بالفيديو', metal: 'بطاقة بغلاف معدني', lien: 'شخص لا يفتح أي رابط', non: 'شخص لا يرغب في تبادل شيء' },
};
const trSay = (l) => (s) => { const q = tri(s); const k = q.on.length; const J = (L) => (L.length ? ` (${L.join(semi(l))})` : ''); const low = (w) => (l === 'ar' || w === 'qr' ? WN[l][w] : WN[l][w][0].toLowerCase() + WN[l][w].slice(1));
  const ways = J(q.on.map(low)); const yes = J(q.yes.map((m) => MN[l][m])); const no = J(q.no.map((m) => MN[l][m]));
  if (l === 'fr') return `${k} ${s2(l, k, 'façon cochée', 'façons cochées')} sur ${WY.length}${ways}. ${s2(l, q.yes.length, 'Repart', 'Repartent')} avec un contact : ${q.yes.length} sur ${MT.length}${yes}. Sans contact : ${q.no.length}${no}. ${EX.fr}`;
  if (l === 'en') return `${k} ${s2(l, k, 'way', 'ways')} ticked out of ${WY.length}${ways}. Leaving with a contact: ${q.yes.length} out of ${MT.length}${yes}. Without a contact: ${q.no.length}${no}. ${EX.en}`;
  return `الطرق المختارة: ${k} من ${WY.length}${ways}. من يغادر ومعه جهة اتصال: ${q.yes.length} من ${MT.length}${yes}. ومن يغادر بلا جهة اتصال: ${q.no.length}${no}. ${EX.ar}`; };

// ── 3. what the code carries: a real computation, not an example ──────────
// maximum number of characters, binary column, level M, versions 1 to 13, from the maker's official table
export const LO = { min: 20, max: 300, step: 10, def: 60 }; export const CAPM = [14, 26, 42, 62, 84, 106, 122, 152, 180, 213, 251, 287, 331]; export const WIDE = 20;
// chip of 144 bytes: 5 bytes already written by the maker, then 8 bytes around the text (3 for the envelope, 5 for the record)
export const CHIP = 144; export const WRAP = 13; export const ROOM = CHIP - WRAP;
export const loupe = (n) => { const v = CAPM.findIndex((c) => c >= n) + 1; const side = 17 + 4 * v; return { v, side, mm: Math.round((WIDE / side) * 100) / 100, fits: n <= ROOM, bytes: n + WRAP }; };
export const dec = (l, x) => { const s = x.toFixed(2); return l !== 'fr' ? s : s.replace('.', ','); };
const loSay = (l) => (n) => { const q = loupe(n);
  if (l === 'fr') return `${n} caractères : code de version ${q.v}, soit ${q.side} carrés de côté. Imprimé sur ${WIDE} mm, chaque carré mesure ${dec(l, q.mm)} mm. ${q.fits ? `Le même texte tient dans une puce de ${CHIP} octets : ${q.bytes} avec les ${WRAP} d’emballage.` : `Le même texte ne tient pas dans une puce de ${CHIP} octets : il y reste ${ROOM} places une fois l’emballage compté.`} Calcul réel, correction M.`;
  if (l === 'en') return `${n} characters: a version ${q.v} code, that is, ${q.side} squares per side. Printed ${WIDE} mm wide, each square measures ${dec(l, q.mm)} mm. ${q.fits ? `The same text fits in a chip of ${CHIP} bytes: ${q.bytes} with the ${WRAP} of wrapping.` : `The same text does not fit in a chip of ${CHIP} bytes: ${ROOM} places are left once the wrapping is counted.`} Real computation, correction level M.`;
  return `عدد الأحرف: ${n}. إصدار الرمز: ${q.v}، وعدد المربعات في كل ضلع: ${q.side}. عند طباعته بعرض ${WIDE} مم يكون ضلع المربع ${dec(l, q.mm)} مم. ${q.fits ? `النص نفسه يدخل في شريحة سعتها ${CHIP} بايت: يأخذ ${q.bytes}، منها ${WRAP} للتغليف.` : `النص نفسه لا يدخل في شريحة سعتها ${CHIP} بايت: لا يبقى فيها بعد التغليف إلا ${ROOM}.`} حساب حقيقي، بمستوى التصحيح M.`; };

// ── 4. the day something happens: card A, card B ──────────────────────────
// state of what the client finds: ok (true), old (partly wrong), ret (nobody answers), suivi (forwarded), nue (open to whoever finds it), off (switched off)
export const RV = ['tel', 'poste', 'depart', 'perdue', 'nom', 'service', 'domaine']; export const RV_DEF = 'tel';
export const TAB = {
  tel: { a: 'ret', b: 'ok', ra: 1, rb: 0 }, poste: { a: 'old', b: 'ok', ra: 1, rb: 0 }, depart: { a: 'ret', b: 'suivi', ra: 1, rb: 1 }, perdue: { a: 'nue', b: 'off', ra: 1, rb: 1 },
  nom: { a: 'old', b: 'suivi', ra: TEAM, rb: TEAM }, service: { a: 'ok', b: 'suivi', ra: 0, rb: 0 }, domaine: { a: 'ok', b: 'ret', ra: 0, rb: TEAM },
};
export const retour = (k) => TAB[k];
export const RN = {
  fr: { tel: 'Le numéro change', poste: 'La fonction change', depart: 'La personne s’en va', perdue: 'La carte est perdue', nom: 'L’entreprise change de nom', service: 'L’abonnement au service s’arrête', domaine: 'Le domaine n’est pas renouvelé' },
  en: { tel: 'The number changes', poste: 'The job title changes', depart: 'The person leaves', perdue: 'The card is lost', nom: 'The company changes name', service: 'The service subscription stops', domaine: 'The domain is not renewed' },
  ar: { tel: 'الرقم يتغيّر', poste: 'الوظيفة تتغيّر', depart: 'الشخص يغادر', perdue: 'البطاقة تضيع', nom: 'الشركة تغيّر اسمها', service: 'الاشتراك في الخدمة يتوقف', domaine: 'النطاق لا يُجدَّد' },
};
// what the client finds, in lines short enough for the envelope
export const FIND = {
  fr: {
    tel: [['l’ancien numéro,', 'personne ne décroche'], ['le nouveau numéro,', 'corrigé sur la page']],
    poste: [['l’ancienne fonction,', 'le numéro répond'], ['la nouvelle fonction,', 'corrigée sur la page']],
    depart: [['le numéro de quelqu’un', 'qui n’est plus là'], ['le nom de la personne', 'qui prend la suite']],
    perdue: [['toutes les coordonnées,', 'lisibles par qui la trouve'], ['« carte désactivée »,', 'et le standard']],
    nom: [['l’ancien nom', 'et l’ancien e-mail'], ['le nouveau nom, tant que', 'l’ancien domaine est gardé']],
    service: [['les coordonnées,', 'comme avant'], ['la page, une fois', 'l’adresse redirigée']],
    domaine: [['les coordonnées,', 'comme avant'], ['rien, toutes les cartes', 'muettes le même jour']],
  },
  en: {
    tel: [['the old number,', 'nobody picks up'], ['the new number,', 'corrected on the page']],
    poste: [['the old job title,', 'the number answers'], ['the new job title,', 'corrected on the page']],
    depart: [['the number of somebody', 'who is no longer there'], ['the name of the person', 'who takes over']],
    perdue: [['all the details, open', 'to whoever finds it'], ['“card deactivated”,', 'and the main number']],
    nom: [['the old name', 'and the old e-mail'], ['the new name, while the', 'old domain is kept']],
    service: [['the details,', 'as before'], ['the page, once the', 'address is redirected']],
    domaine: [['the details,', 'as before'], ['nothing, every card', 'silent the same day']],
  },
  ar: {
    tel: [['الرقم القديم،', 'ولا أحد يجيب'], ['الرقم الجديد،', 'مصحّحاً على الصفحة']],
    poste: [['الوظيفة القديمة،', 'والرقم يجيب'], ['الوظيفة الجديدة،', 'مصحّحة على الصفحة']],
    depart: [['رقم شخص', 'لم يعد هنا'], ['اسم الشخص', 'الذي يتولّى المتابعة']],
    perdue: [['كل البيانات،', 'مفتوحة لمن يجدها'], ['«بطاقة معطّلة»،', 'ورقم الاستقبال']],
    nom: [['الاسم القديم', 'والبريد القديم'], ['الاسم الجديد، ما دام', 'النطاق القديم محفوظاً']],
    service: [['البيانات،', 'كما كانت'], ['الصفحة، بعد', 'تحويل العنوان']],
    domaine: [['البيانات،', 'كما كانت'], ['لا شيء، كل البطاقات', 'تصمت في اليوم نفسه']],
  },
};
// who can correct it: [A, B]
export const WHO = {
  fr: { tel: ['personne', 'le bureau'], poste: ['personne', 'le bureau'], depart: ['personne', 'le bureau'], perdue: ['personne', 'le bureau'], nom: ['personne', 'le bureau'], service: ['rien à corriger', 'qui gère le domaine'], domaine: ['rien à corriger', 'qui gère le domaine'] },
  en: { tel: ['nobody', 'the office'], poste: ['nobody', 'the office'], depart: ['nobody', 'the office'], perdue: ['nobody', 'the office'], nom: ['nobody', 'the office'], service: ['nothing to correct', 'the domain manager'], domaine: ['nothing to correct', 'the domain manager'] },
  ar: { tel: ['لا أحد', 'المكتب'], poste: ['لا أحد', 'المكتب'], depart: ['لا أحد', 'المكتب'], perdue: ['لا أحد', 'المكتب'], nom: ['لا أحد', 'المكتب'], service: ['لا شيء يُصحَّح', 'مسيّر النطاق'], domaine: ['لا شيء يُصحَّح', 'مسيّر النطاق'] },
};
export const PRINT = {
  fr: (k, n) => (n === 0 ? '0 jeu de cartes' : k === 'perdue' ? '1 carte' : n === 1 ? '1 jeu de cartes' : `${n} jeux de cartes`),
  en: (k, n) => (k === 'perdue' ? '1 card' : n === 1 ? '1 set of cards' : `${n} sets of cards`),
  ar: (k, n) => (n === 0 ? '0 بطاقة' : k === 'perdue' ? 'بطاقة واحدة' : n === 1 ? 'بطاقات شخص واحد' : `بطاقات ${n} شخصاً`),
};
const reSay = (l) => (k) => { const q = TAB[k]; const f = FIND[l][k].map((x) => x.join(' ')); const w = WHO[l][k]; const p = [PRINT[l](k, q.ra), PRINT[l](k, q.rb)];
  if (l === 'fr') return `${RN.fr[k]}. Carte A, les détails dans le code : le client trouve : ${f[0]} ; à réimprimer : ${p[0]} ; qui corrige : ${w[0]}. Carte B, une adresse à vous : le client trouve : ${f[1]} ; à réimprimer : ${p[1]} ; qui corrige : ${w[1]}. ${EX.fr}`;
  if (l === 'en') return `${RN.en[k]}. Card A, details inside the code: the client finds: ${f[0]}; to reprint: ${p[0]}; who corrects: ${w[0]}. Card B, an address of your own: the client finds: ${f[1]}; to reprint: ${p[1]}; who corrects: ${w[1]}. ${EX.en}`;
  return `${RN.ar[k]}. البطاقة أ، والبيانات داخل الرمز: يجد الزبون: ${f[0]}؛ ما يُعاد طبعه: ${p[0]}؛ من يصحّح: ${w[0]}. البطاقة ب، وفيها عنوان تملكه: يجد الزبون: ${f[1]}؛ ما يُعاد طبعه: ${p[1]}؛ من يصحّح: ${w[1]}. ${EX.ar}`; };

// ── 5. a note after every n meetings ──────────────────────────────────────
// at each pause the last three conversations are clear; one more pause closes the day if some meetings are left
export const BA = { min: 1, max: 12, step: 1, def: 6 }; export const DAY = 24; export const MEMO = 3;
export const bande = (n) => { const stops = [...new Set([...span(n, DAY, n), DAY])]; const noted = stops.flatMap((e, i) => span(Math.max((stops[i - 1] || 0) + 1, e - MEMO + 1), e)); return { stops, pauses: stops.length, list: noted, noted: noted.length, bare: DAY - noted.length }; };
export const paAr = (n) => arN(n, 'وقفة', 'وقفة واحدة', 'وقفتان', 'وقفات', 'وقفة');
const baSay = (l) => (n) => { const q = bande(n);
  if (l === 'fr') return `Une note ${n < 2 ? 'après chaque rencontre' : `toutes les ${n} rencontres`} : ${q.noted} rencontres sur ${DAY} avec une suite écrite, ${q.bare} ${s2(l, q.bare, 'nom seul', 'noms seuls')}, ${q.pauses} pauses pour écrire. ${EX.fr}`;
  if (l === 'en') return `A note after every ${n < 2 ? 'meeting' : `${n} meetings`}: ${q.noted} meetings out of ${DAY} with a next step written, ${q.bare} bare ${s2(l, q.bare, 'name', 'names')}, ${q.pauses} pauses to write. ${EX.en}`;
  return `ملاحظة ${n < 2 ? 'بعد كل لقاء' : `بعد كل ${n === 2 ? 'لقاءين' : arN(n, 'لقاء', '', '', 'لقاءات', 'لقاءً')}`}. لقاءات كُتبت خطوتها التالية: ${q.noted} من ${DAY}. أسماء مجرّدة: ${q.bare}. وقفات للكتابة: ${q.pauses}. ${EX.ar}`; };

// ── lists used by the captions and the descriptions ───────────────────────
export const listAlbum = (l) => [0, 3, 6, 12, 18, 24].map((m) => { const q = album(m); return `${m}${col(l)} ${q.wrong} / ${q.right} / ${q.fixes}`; }).join(semi(l));
const T = (...a) => Object.fromEntries(WY.map((k) => [k, a.includes(k)]));
export const SETS = [T(), T('puce'), T('puce', 'qr'), T('puce', 'encre'), T('qr', 'encre'), T(...WY)];
const PN = { fr: ['aucune façon', 'la puce seule', 'puce et code', 'puce et encre', 'code et encre', 'les cinq'], en: ['no way', 'the chip alone', 'chip and code', 'chip and ink', 'code and ink', 'all five'], ar: ['بلا طريقة', 'الشريحة وحدها', 'الشريحة والرمز', 'الشريحة والحبر', 'الرمز والحبر', 'الخمس كلها'] };
export const listTri = (l) => SETS.map((s, i) => { const q = tri(s); return `${PN[l][i]}${col(l)} ${q.yes.length} / ${q.no.length}`; }).join(semi(l));
export const listLoupe = (l) => [20, 60, 100, 130, 140, 200, 300].map((n) => { const q = loupe(n); return `${n}${col(l)} ${q.v} / ${q.side} / ${dec(l, q.mm)}`; }).join(semi(l));
export const SW = { fr: { ok: 'ARRIVÉ', old: 'PÉRIMÉ', ret: 'RETOUR', suivi: 'SUIVI', nue: 'OUVERTE', off: 'BLOQUÉE' }, en: { ok: 'DELIVERED', old: 'OUT OF DATE', ret: 'RETURNED', suivi: 'FORWARDED', nue: 'OPEN', off: 'BLOCKED' }, ar: { ok: 'وصلت', old: 'قديمة', ret: 'أُعيدت', suivi: 'حُوِّلت', nue: 'مكشوفة', off: 'معطّلة' } };
export const listRetour = (l) => RV.map((k) => `${RN[l][k]}${col(l)} ${l === 'ar' ? SW.ar[TAB[k].a] : SW[l][TAB[k].a].toLowerCase()} / ${l === 'ar' ? SW.ar[TAB[k].b] : SW[l][TAB[k].b].toLowerCase()}`).join(semi(l));
export const listBande = (l) => [1, 3, 4, 6, 8, 12].map((n) => { const q = bande(n); return `${n}${col(l)} ${q.noted} / ${q.bare} / ${q.pauses}`; }).join(semi(l));

const C0 = {
  fr: {
    album: { label: 'Mois depuis l’impression', format: (v) => String(v), say: alSay('fr') },
    tri: { label: 'Les façons de la donner', options: WN.fr, say: trSay('fr') },
    loupe: { label: 'Caractères dans le code', format: (v) => String(v), say: loSay('fr') },
    retour: { label: 'Ce qui arrive', options: RN.fr, say: reSay('fr') },
    bande: { label: 'Rencontres entre deux notes', format: (v) => String(v), say: baSay('fr') },
  },
  en: {
    album: { label: 'Months since printing', format: (v) => String(v), say: alSay('en') },
    tri: { label: 'Ways to give it', options: WN.en, say: trSay('en') },
    loupe: { label: 'Characters in the code', format: (v) => String(v), say: loSay('en') },
    retour: { label: 'What happens', options: RN.en, say: reSay('en') },
    bande: { label: 'Meetings between two notes', format: (v) => String(v), say: baSay('en') },
  },
  ar: {
    album: { label: 'الأشهر منذ الطباعة', format: (v) => String(v), say: alSay('ar') },
    tri: { label: 'طرق إعطائها', options: WN.ar, say: trSay('ar') },
    loupe: { label: 'عدد الأحرف في الرمز', format: (v) => String(v), say: loSay('ar') },
    retour: { label: 'ما الذي يحدث', options: RN.ar, say: reSay('ar') },
    bande: { label: 'اللقاءات بين ملاحظتين', format: (v) => String(v), say: baSay('ar') },
  },
};
export const CONTROLS = { ...C0, fr: typo(C0.fr) };

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Équipes commerciales, salons · 2027', title: ['Carte de', 'visite', 'numérique'], titleSize: 112, subtitle: ['Une lettre sans adresse au dos', 'ne reçoit pas de réponse.'] },
    album: { l: 'fr', title: 'Trente cartes, et le temps qui passe', header: 'Bande brique : la carte est devenue fausse, et pourquoi', alt: `Une page d’album noire avec 30 timbres gravés, un par personne de l’équipe. Quand une carte devient fausse, son timbre reçoit une bande brique avec un mot : numéro, fonction, départ, agence, e-mail ou site. Mois, puis cartes fausses / justes / corrections en ligne · ${listAlbum('fr')}. Exemple construit.`, mo: (n) => (n === 0 ? 'le jour de l’impression' : 'mois après l’impression'), word: { tel: 'numéro', poste: 'fonction', depart: 'départ', agence: 'agence', mail: 'e-mail', site: 'site' }, box: ['Cartes fausses', 'Arrivés sans carte', 'Corrections en ligne'], foot: 'En ligne, un changement se corrige une fois, au même endroit.' },
    tri: { l: 'fr', title: 'Huit rencontres, huit enveloppes', header: 'Le cachet dit par où le contact est passé', alt: `Huit enveloppes à bord rayé, une par rencontre. Un cachet rond porte la première façon qui a marché ; sinon, la mention « sans contact ». Façons cochées, puis rencontres avec un contact / sans contact · ${listTri('fr')}. Exemple construit.`, way: { puce: ['puce'], qr: ['QR'], adr: ['adresse'], fiche: ['fiche'], encre: ['encre'] }, who: { rec: ['téléphone', 'récent'], sans: ['téléphone', 'sans NFC'], hall: ['salle', 'sans réseau'], batt: ['votre tél.', 'est éteint'], visio: ['appel', 'en visio'], metal: ['carte finie', 'en métal'], lien: ['n’ouvre', 'aucun lien'], non: ['préfère', 's’abstenir'] }, none: ['sans', 'contact'], nope: ['non', 'merci'], box: ['Avec un contact', 'Sans contact'], foot: 'Contact : un nom et un moyen de répondre, avant de sortir.' },
    loupe: { l: 'fr', title: 'Le même code, de plus en plus fin', header: 'À gauche : le code grossi. À droite : sa place sur la carte', alt: `Un grand timbre dont la gravure est la grille d’un QR code, avec le vrai nombre de carrés par côté ; à côté, une carte de visite où le même code occupe ${WIDE} mm. C’est un dessin, à ne pas scanner. Caractères, puis version / carrés par côté / taille d’un carré en mm · ${listLoupe('fr')}. Calcul réel, correction M.`, chars: 'caractères', card: 'carte de 85 × 54 mm', code: `code : ${WIDE} mm`, sq: 'un carré', chip: `Puce de ${CHIP} octets`, yes: 'le texte tient', no: 'il ne tient pas', box: ['Version', 'Carrés par côté', 'Un carré, en mm'], foot: 'Dessin au bon nombre de carrés : il ne se scanne pas.' },
    retour: { l: 'fr', title: 'Deux cartes, le même jour', header: 'Ce que trouve le client qui touche ou scanne', alt: `Deux enveloppes côte à côte. À gauche, la carte A, dont le code contient les détails ; à droite, la carte B, dont le code contient une adresse de l’entreprise. Un mot tamponné dit le sort de chacune. Événement, puis carte A / carte B · ${listRetour('fr')}. Exemple construit.`, name: [['Carte A', 'détails dans le code'], ['Carte B', 'adresse à vous']], print: 'À réimprimer', fix: 'Qui corrige', foot: 'Un point faible de B : sans réseau, sa page ne s’ouvre pas.' },
    bande: { l: 'fr', title: 'Vingt-quatre rencontres, un jour', header: 'Oblitéré : une suite est écrite. Pâle : un nom seul', alt: `Une bande de 24 timbres qui serpente sur trois rangs, un par rencontre de la journée. Un trait ocre marque chaque pause pour écrire ; les trois timbres qui la précèdent reçoivent un cachet, les autres restent pâles. Rencontres entre deux notes, puis suites écrites / noms seuls / pauses · ${listBande('fr')}. Exemple construit.`, per: (n) => (n < 2 ? 'rencontre par note' : 'rencontres par note'), day: 'puis une note en fin de journée', box: ['Suites écrites', 'Noms seuls', 'Pauses'], foot: `Hypothèse : on se rappelle bien ses ${MEMO} dernières conversations.` },
  },
  en: {
    cover: { eyebrow: 'Sales teams, trade shows · 2027', title: ['Digital', 'business', 'card'], titleSize: 116, subtitle: ['A letter with no return address', 'gets no answer.'] },
    album: { l: 'en', title: 'Thirty cards, and time passing', header: 'Brick band: the card has become wrong, and why', alt: `A black album page with 30 engraved stamps, one per person in the team. When a card becomes wrong, its stamp receives a brick-red band with a word: number, title, left, branch, e-mail or site. Months, then cards wrong / right / corrections online · ${listAlbum('en')}. Constructed example.`, mo: (n) => (n === 0 ? 'printing day' : n === 1 ? 'month after printing' : 'months after printing'), word: { tel: 'number', poste: 'title', depart: 'left', agence: 'branch', mail: 'e-mail', site: 'site' }, box: ['Cards wrong', 'New, no card', 'Corrections online'], foot: 'Online, a change is corrected once, in one place.' },
    tri: { l: 'en', title: 'Eight meetings, eight envelopes', header: 'The postmark says which way the contact took', alt: `Eight envelopes with striped edges, one per meeting. A round postmark carries the first way that worked; otherwise, the words "no contact". Ways ticked, then meetings with a contact / without · ${listTri('en')}. Constructed example.`, way: { puce: ['chip'], qr: ['QR'], adr: ['address'], fiche: ['file'], encre: ['ink'] }, who: { rec: ['recent', 'phone'], sans: ['phone with', 'no NFC'], hall: ['hall with', 'no network'], batt: ['your phone', 'is flat'], visio: ['video', 'call'], metal: ['card with', 'metal face'], lien: ['opens', 'no link'], non: ['prefers', 'not to'] }, none: ['no', 'contact'], nope: ['no,', 'thanks'], box: ['With a contact', 'Without a contact'], foot: 'Contact: a name and a way to answer, before leaving.' },
    loupe: { l: 'en', title: 'The same code, finer and finer', header: 'Left: the code enlarged. Right: its place on the card', alt: `A large stamp engraved with the grid of a QR code, with the true number of squares per side; beside it, a business card on which the same code takes ${WIDE} mm. It is a drawing, not to be scanned. Characters, then version / squares per side / size of a square in mm · ${listLoupe('en')}. Real computation, correction level M.`, chars: 'characters', card: 'card of 85 × 54 mm', code: `code: ${WIDE} mm`, sq: 'one square', chip: `Chip of ${CHIP} bytes`, yes: 'the text fits', no: 'it does not fit', box: ['Version', 'Squares per side', 'One square, in mm'], foot: 'A drawing with the right number of squares: do not scan it.' },
    retour: { l: 'en', title: 'Two cards, the same day', header: 'What the client who taps or scans finds', alt: `Two envelopes side by side. On the left, card A, whose code holds the details; on the right, card B, whose code holds an address of the company. A stamped word says what became of each. Event, then card A / card B · ${listRetour('en')}. Constructed example.`, name: [['Card A', 'details inside the code'], ['Card B', 'an address of your own']], print: 'To reprint', fix: 'Who corrects', foot: 'A weak point of B: without a network, its page does not open.' },
    bande: { l: 'en', title: 'Twenty-four meetings, one day', header: 'Postmarked: a next step is written. Pale: a bare name', alt: `A strip of 24 stamps winding over three rows, one per meeting of the day. An ochre line marks each pause to write; the three stamps before it receive a postmark, the others stay pale. Meetings between two notes, then next steps written / bare names / pauses · ${listBande('en')}. Constructed example.`, per: (n) => (n === 1 ? 'meeting per note' : 'meetings per note'), day: 'then one note at the end of the day', box: ['Next steps', 'Bare names', 'Pauses'], foot: `Assumption: the last ${MEMO} conversations are recalled clearly.` },
  },
  ar: {
    cover: { eyebrow: 'فرق المبيعات والمعارض · 2027', title: ['بطاقة أعمال', 'رقمية'], titleSize: 122, subtitle: ['رسالة بلا عنوان على ظهرها', 'لا يصلها جواب.'] },
    album: { l: 'ar', title: 'ثلاثون بطاقة، والوقت يمر', header: 'الشريط: البطاقة صارت خاطئة، وهذا هو السبب', alt: `صفحة ألبوم سوداء عليها 30 طابعاً محفوراً، طابع لكل شخص في الفريق. حين تصبح البطاقة خاطئة يأخذ طابعها شريطاً بلون الآجر عليه كلمة: الرقم أو الوظيفة أو مغادرة أو الفرع أو البريد أو الموقع. الأشهر، ثم البطاقات الخاطئة / الصحيحة / التصحيحات على الصفحة · ${listAlbum('ar')}. مثال مركّب.`, mo: (n) => (n === 0 ? 'يوم الطباعة' : n === 2 ? 'شهران بعد الطباعة' : n > 2 && n < 11 ? 'أشهر بعد الطباعة' : n > 10 ? 'شهراً بعد الطباعة' : 'شهر بعد الطباعة'), word: { tel: 'الرقم', poste: 'الوظيفة', depart: 'مغادرة', agence: 'الفرع', mail: 'البريد', site: 'الموقع' }, box: ['بطاقات خاطئة', 'جدد بلا بطاقة', 'تصحيحات الصفحة'], foot: 'على الصفحة، يُصحَّح التغيير مرة واحدة وفي مكان واحد.' },
    tri: { l: 'ar', title: 'ثمانية لقاءات وثمانية أظرف', header: 'الختم يقول من أي طريق مرّت جهة الاتصال', alt: `ثمانية أظرف بحواف مخطّطة، ظرف لكل لقاء. ختم دائري يحمل أول طريقة نجحت، وإلا فعبارة «بلا اتصال». الطرق المختارة، ثم اللقاءات التي انتهت بجهة اتصال / بلا جهة اتصال · ${listTri('ar')}. مثال مركّب.`, way: { puce: ['شريحة'], qr: ['QR'], adr: ['عنوان'], fiche: ['ملف'], encre: ['حبر'] }, who: { rec: ['هاتف', 'حديث'], sans: ['هاتف', 'بلا NFC'], hall: ['قاعة', 'بلا شبكة'], batt: ['هاتفك', 'منطفئ'], visio: ['مكالمة', 'بالفيديو'], metal: ['بطاقة بغلاف', 'معدني'], lien: ['لا يفتح', 'أي رابط'], non: ['لا يرغب', 'في التبادل'] }, none: ['بلا', 'اتصال'], nope: ['لا،', 'شكراً'], box: ['مع جهة اتصال', 'بلا جهة اتصال'], foot: 'جهة الاتصال: اسم ووسيلة للجواب، قبل المغادرة.' },
    loupe: { l: 'ar', title: 'الرمز نفسه، أدقّ فأدقّ', header: 'الطابع: الرمز مكبّراً. وبجانبه: مكانه على البطاقة', alt: `طابع كبير محفور عليه شبكة رمز QR بالعدد الحقيقي للمربعات في كل ضلع، وبجانبه بطاقة أعمال يأخذ فيها الرمز نفسه ${WIDE} مم. هذا رسم لا يُمسح. عدد الأحرف، ثم الإصدار / المربعات في الضلع / ضلع المربع بالمليمتر · ${listLoupe('ar')}. حساب حقيقي، بمستوى التصحيح M.`, chars: 'حرفاً', charsOf: (n) => (n % 100 === 0 ? 'حرف' : 'حرفاً'), card: 'بطاقة 85 × 54 مم', code: `الرمز: ${WIDE} مم`, sq: 'مربع واحد', chip: `شريحة ${CHIP} بايت`, yes: 'النص يدخل', no: 'النص لا يدخل', box: ['الإصدار', 'المربعات في الضلع', 'ضلع المربع بالمم'], foot: 'رسم فيه العدد الصحيح من المربعات: لا يُمسح.' },
    retour: { l: 'ar', title: 'بطاقتان في اليوم نفسه', header: 'ما يجده الزبون حين يلمس أو يمسح', alt: `ظرفان جنباً إلى جنب. الأول للبطاقة أ التي يحمل رمزها البيانات نفسها، والثاني للبطاقة ب التي يحمل رمزها عنواناً تملكه الشركة. وكلمة مختومة تقول مصير كل منهما. الحدث، ثم البطاقة أ / البطاقة ب · ${listRetour('ar')}. مثال مركّب.`, name: [['البطاقة أ', 'البيانات داخل الرمز'], ['البطاقة ب', 'عنوان تملكه أنت']], print: 'ما يُعاد طبعه', fix: 'من يصحّح', foot: 'نقطة ضعف في ب: من دون شبكة لا تُفتح صفحتها.' },
    bande: { l: 'ar', title: 'أربعة وعشرون لقاءً في يوم واحد', header: 'المختوم: خطوة تالية مكتوبة. والباهت: اسم مجرّد', alt: `شريط من 24 طابعاً يلتفّ على ثلاثة صفوف، طابع لكل لقاء في اليوم. خط أصفر يدل على كل وقفة للكتابة، والطوابع الثلاثة التي قبله تأخذ ختماً، والأخرى تبقى باهتة. اللقاءات بين ملاحظتين، ثم الخطوات المكتوبة / الأسماء المجرّدة / الوقفات · ${listBande('ar')}. مثال مركّب.`, per: (n) => (n === 1 ? 'لقاء لكل ملاحظة' : n === 2 ? 'لقاءان لكل ملاحظة' : n < 11 ? 'لقاءات لكل ملاحظة' : 'لقاءً لكل ملاحظة'), day: 'ثم ملاحظة في آخر اليوم', box: ['خطوات مكتوبة', 'أسماء مجرّدة', 'وقفات'], foot: 'فرضية: تبقى آخر ثلاث محادثات واضحة في الذاكرة.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
