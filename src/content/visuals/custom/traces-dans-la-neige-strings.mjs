// Data, arithmetic and words of the figures of traces-dans-la-neige.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The coat, the ten questions, the twenty parcels, the 300 parcels and the six late parcels are constructed
// examples: they show a mechanism, they measure nobody and no carrier. Figure 4 is real arithmetic: the check digit of the UPU standard S10.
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
export const tardAr = (n) => cnt(n, 'لا شيء', 'طرد واحد', 'طردان', 'طرود', 'طرداً', arM);
export const sualAr = (n) => cnt(n, 'لا شيء', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', arM);
export const mukalamaAr = (n) => cnt(n, 'لا شيء', 'مكالمة واحدة', 'مكالمتان', 'مكالمات', 'مكالمة', arF);
export const saaAr = (n) => cnt(n, 'لا شيء', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة', arF);
export const talabAr = (n) => cnt(n, 'لا شيء', 'طلب واحد', 'طلبان', 'طلبات', 'طلباً', arM, 'طلب');
export const risalaAr = (n) => cnt(n, 'لا شيء', 'رسالة واحدة', 'رسالتان', 'رسائل', 'رسالة', arF);
export const halaAr = (n) => cnt(n, 'لا شيء', 'حالة واحدة', 'حالتان', 'حالات', 'حالة', arF);
const co = (l) => (l === 'fr' ? ' :' : ':');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. four pages, ten questions ──────────────────────────────────────────
// niveau: the first page that answers the question; null: only a person can answer
export const PAGES = ['mot', 'commun', 'passage', 'etape']; export const PAGES_DEF = 'passage';
export const DIX = [['parti', 0], ['mot', 1], ['main', 1], ['ou', 2], ['quand', 2], ['jour', 2], ['arrive', 3], ['maison', 3], ['perdu', 3], ['adresse', null]].map(([id, niveau]) => ({ id, niveau }));
export const repond = (k, q) => q.niveau !== null && q.niveau <= PAGES.indexOf(k);
export const page = (k) => { const reponses = DIX.filter((q) => repond(k, q)).length; return { k, reponses, appels: DIX.length - reponses }; };
export const PN = { fr: { mot: 'Mot du transporteur', commun: 'Mot commun', passage: 'Avec le dernier passage', etape: 'Avec la prochaine étape' }, en: { mot: 'Carrier’s word', commun: 'Common word', passage: 'With the last scan', etape: 'With the next step' }, ar: { mot: 'كلمة شركة التوصيل', commun: 'الكلمة المشتركة', passage: 'مع آخر مسح', etape: 'مع الخطوة التالية' } };
const paSay = (l) => (k) => { const q = page(k);
  if (l === 'fr') return `${PN.fr[k]} : la page répond à ${q.reponses} ${s2(l, q.reponses, 'question', 'questions')} sur ${DIX.length}, et ${q.appels} ${s2(l, q.appels, 'appel arrive', 'appels arrivent')} à la boutique. ${EX.fr}`;
  if (l === 'en') return `${PN.en[k]}: the page answers ${q.reponses} ${s2(l, q.reponses, 'question', 'questions')} out of ${DIX.length}, and ${q.appels} ${s2(l, q.appels, 'call reaches', 'calls reach')} the shop. ${EX.en}`;
  return `${PN.ar[k]}. الأسئلة التي تجيب عنها الصفحة من أصل عشرة: ${sualAr(q.reponses)}. المكالمات التي تصل إلى المتجر: ${mukalamaAr(q.appels)}. ${EX.ar}`; };

// ── 2. twenty parcels, one limit of silence ───────────────────────────────
// h: longest silence in hours; for a stuck parcel, the hour at which the buyer calls
export const ETAPES = ['livraison', 'court', 'depot', 'long'];
export const PROPRE = { livraison: 12, court: 24, depot: 48, long: 72 };
export const VINGT = [
  ...[4, 6, 9, 11].map((h) => ['livraison', h, 0]), ['livraison', 30, 1], ['livraison', 54, 1],
  ...[14, 18, 20, 23].map((h) => ['court', h, 0]), ['court', 42, 1], ['court', 72, 1],
  ...[28, 34, 50].map((h) => ['depot', h, 0]), ['depot', 66, 1],
  ...[52, 62, 70].map((h) => ['long', h, 0]), ['long', 90, 1],
].map(([etape, h, b], i) => ({ i, etape, h, bloque: !!b }));
export const SI = { min: 12, max: 96, step: 12, def: 48 };
export const BLOQUES = VINGT.filter((c) => c.bloque).length;
const bilan = (lim) => { const B = VINGT.filter((c) => c.bloque); return { trouves: B.filter((c) => c.h > lim(c)).length, rien: VINGT.filter((c) => !c.bloque && c.h > lim(c)).length, perdues: sum(B.map((c) => Math.min(c.h, lim(c)))) / B.length }; };
export const silence = (v) => ({ v, ...bilan(() => v) });
export const parEtape = bilan((c) => PROPRE[c.etape]);
const siSay = (l) => (v) => { const q = silence(v);
  if (l === 'fr') return `Alerte après ${v} h sans passage : ${q.trouves || 'aucun'} ${s2(l, q.trouves, 'colis bloqué trouvé', 'colis bloqués trouvés')} sur ${BLOQUES} avant l’appel de l’acheteur, ${q.rien || 'aucun'} ${s2(l, q.rien, 'colis normal signalé', 'colis normaux signalés')} pour rien, ${q.perdues} h perdues en moyenne avant que quelqu’un agisse. ${EX.fr}`;
  if (l === 'en') return `Alert after ${v} h without a scan: ${q.trouves || 'no'} stuck ${s2(l, q.trouves, 'parcel', 'parcels')} out of ${BLOQUES} found before the buyer calls, ${q.rien || 'no'} normal ${s2(l, q.rien, 'parcel', 'parcels')} flagged for nothing, ${q.perdues} h lost on average before someone acts. ${EX.en}`;
  return `التنبيه بعد ${saaAr(v)} بلا مسح. الطرود العالقة التي وُجدت قبل اتصال المشتري، من أصل ستة: ${tardAr(q.trouves)}. الطرود العادية التي نُبّه إليها بلا داعٍ: ${tardAr(q.rien)}. الوقت الضائع في المتوسط قبل أن يتحرك أحد: ${saaAr(q.perdues)}. ${EX.ar}`; };

// ── 3. 300 parcels, five ways to ask ──────────────────────────────────────
export const LOTS = [['prepare', 60], ['depot', 90], ['route', 110], ['livraison', 40]];
export const TOTAL = sum(LOTS.map((x) => x[1]));
export const VI = ['quart', 'heure', 'six', 'mixte', 'appel']; export const VI_DEF = 'heure';
// minutes between two requests for one parcel
export const pas = (k, lot) => ({ quart: 15, heure: 60, six: 360, mixte: lot === 'livraison' ? 15 : 360, appel: 720 })[k];
export const visites = (k) => ({ k, jour: sum(LOTS.map(([id, n]) => n * (1440 / pas(k, id)))), livraison: pas(k, 'livraison'), autres: pas(k, 'depot') });
export const duree = (l, m) => (l === 'ar' ? (m < 60 ? '15 دقيقة' : saaAr(m / 60)) : m < 60 ? `${m}${N}min` : `${m / 60}${N}h`);
export const VN = { fr: { quart: 'Toutes les 15 min', heure: 'Toutes les heures', six: 'Toutes les 6 h', mixte: 'Selon l’étape', appel: 'Le transporteur prévient' }, en: { quart: 'Every 15 min', heure: 'Every hour', six: 'Every 6 h', mixte: 'By step', appel: 'The carrier tells us' }, ar: { quart: 'كل ربع ساعة', heure: 'كل ساعة', six: 'كل ست ساعات', mixte: 'حسب المرحلة', appel: 'شركة التوصيل تخبرنا' } };
const viSay = (l) => (k) => { const q = visites(k); const a = duree(l, q.livraison); const b = duree(l, q.autres); const same = q.livraison === q.autres; const w = k === 'appel';
  if (l === 'fr') return `${VN.fr[k]} : ${q.jour} demandes par jour pour ${TOTAL} colis${w ? ', le tour de contrôle compris' : ''}. ${w ? `Si un message se perd, la nouvelle attend ${a} au plus` : `Une nouvelle attend au plus ${same ? `${a}, pour tous les colis` : `${a} pour un colis en livraison, ${b} pour les autres`}`}. ${EX.fr}`;
  if (l === 'en') return `${VN.en[k]}: ${q.jour} requests a day for ${TOTAL} parcels${w ? ', control round included' : ''}. ${w ? `If a message is lost, the news waits ${a} at most` : `News waits at most ${same ? `${a}, for every parcel` : `${a} for a parcel out for delivery, ${b} for the others`}`}. ${EX.en}`;
  return `${VN.ar[k]}. الطلبات في اليوم لأجل ${TOTAL} طرد: ${talabAr(q.jour)}${w ? '، مع جولة المراقبة' : ''}. ${w ? `وإذا ضاعت رسالة، فأقصى تأخّر للخبر: ${a}` : `أقصى تأخّر للخبر: ${same ? `${a}، لكل الطرود` : `${a} لطرد خرج للتوصيل، و${b} للطرود الأخرى`}`}. ${EX.ar}`; };

// ── 4. a postal number and its check digit (UPU standard S10) ─────────────
export const POIDS = [8, 6, 4, 2, 3, 5, 9, 7];
export const somme = (s) => sum([...s].map((d, i) => +d * POIDS[i]));
export const controle = (s) => { const k = 11 - (somme(s) % 11); return k === 10 ? 0 : k === 11 ? 5 : k; };
// what is typed (eight characters and the check digit) and the number on the label
export const SAISIES = { juste: ['473124829', '473124829'], inverse: ['743124829', '473124829'], faux: ['473124329', '473124829'], lettre: ['4731O4824', '473104824'], manque: ['47312489', '473124829'], passe: ['483124885', '473124885'] };
export const NU = Object.keys(SAISIES); export const NU_DEF = 'inverse';
export const numero = (k) => { const [tape, vrai] = SAISIES[k]; const lettre = tape.indexOf('O'); const lu = tape.replace('O', '0'); const complet = tape.length === 9; const serie = complet ? lu.slice(0, 8) : null; const S = complet ? somme(serie) : null;
  const voisins = complet ? span(0, 6).map((i) => serie.slice(0, i) + serie[i + 1] + serie[i] + serie.slice(i + 2)).filter((x) => x !== serie && controle(x) === +lu[8]) : [];
  return { k, tape, vrai, lettre, lu, complet, serie, somme: S, reste: complet ? S % 11 : null, attendu: complet ? controle(serie) : null, tapee: complet ? +lu[8] : null, tient: complet && controle(serie) === +lu[8], voisins }; };
export const NN = { fr: { juste: 'Bien tapé', inverse: 'Deux chiffres inversés', faux: 'Un chiffre faux', lettre: 'La lettre O pour zéro', manque: 'Un chiffre manque', passe: 'L’erreur qui passe' }, en: { juste: 'Typed correctly', inverse: 'Two digits swapped', faux: 'One wrong digit', lettre: 'Letter O for zero', manque: 'One digit missing', passe: 'The error that passes' }, ar: { juste: 'مكتوب كما يجب', inverse: 'رقمان متبادلان', faux: 'رقم خاطئ', lettre: 'حرف O بدل الصفر', manque: 'رقم ناقص', passe: 'الخطأ الذي يمرّ' } };
// what the application answers, in two short lines
export const REP = {
  fr: { juste: ['Ce numéro est possible.', 'Je le demande au transporteur.'], inverse: ['Deux chiffres sont peut-être inversés.', '47312482 9 : est-ce celui-là ?'], faux: ['Ce numéro n’est pas cohérent.', 'Relisez l’étiquette, chiffre par chiffre.'], lettre: ['Un O à la place d’un zéro ?', 'Avec 0, il devient cohérent.'], manque: ['Il manque un chiffre :', 'huit tapés, neuf attendus.'], passe: ['Ce numéro est possible.', 'Je le demande au transporteur.'] },
  en: { juste: ['This number is possible.', 'I am asking the carrier.'], inverse: ['Two digits may be swapped.', '47312482 9: is it this one?'], faux: ['This number does not add up.', 'Check the label, digit by digit.'], lettre: ['An O in place of a zero?', 'With 0, the number adds up.'], manque: ['One digit is missing:', 'eight typed, nine expected.'], passe: ['This number is possible.', 'I am asking the carrier.'] },
  ar: { juste: ['هذا الرقم ممكن.', 'أسأل شركة التوصيل عنه.'], inverse: ['ربما تبادل رقمان مكانيهما.', 'هل يبدأ الرقم بأربعة ثم سبعة؟'], faux: ['هذا الرقم لا يستقيم.', 'راجع الملصق رقماً رقماً.'], lettre: ['هل كتبت حرف O بدل الصفر؟', 'مع الصفر يستقيم الرقم.'], manque: ['ينقص رقم واحد:', 'ثمانية مكتوبة، والمنتظر تسعة.'], passe: ['هذا الرقم ممكن.', 'أسأل شركة التوصيل عنه.'] },
};
const CAL = { fr: 'Calcul réel, règle de l’UPU.', en: 'Real arithmetic, UPU rule.', ar: 'حساب حقيقي وفق قاعدة الاتحاد البريدي العالمي.' };
const nuSay = (l) => (k) => { const q = numero(k); const R = REP[l][k].join(' ');
  if (l === 'fr') return `${NN.fr[k]} : ${q.complet ? `somme ${q.somme}, reste ${q.reste}, chiffre attendu ${q.attendu}, chiffre tapé ${q.tapee}` : `${q.tape.length} chiffres au lieu de 9, aucun calcul possible`}. L’application répond : « ${R} »${k === 'passe' ? ' Pourtant, le premier 7 est devenu un 8.' : ''} ${CAL.fr}`;
  if (l === 'en') return `${NN.en[k]}: ${q.complet ? `sum ${q.somme}, remainder ${q.reste}, expected digit ${q.attendu}, typed digit ${q.tapee}` : `${q.tape.length} digits instead of 9, nothing to calculate`}. The app answers: “${R}”${k === 'passe' ? ' Yet the first 7 has become an 8.' : ''} ${CAL.en}`;
  return `${NN.ar[k]}. ${q.complet ? `المجموع: ${q.somme}، والباقي: ${q.reste}، ورقم التحقق المنتظر: ${q.attendu}، والمكتوب: ${q.tapee}` : 'ثمانية أرقام بدل تسعة، ولا حساب ممكن'}. يجيب التطبيق: «${R}»${k === 'passe' ? ' ومع ذلك صارت السبعة الأولى ثمانية.' : ''} ${CAL.ar}`; };
// every single-digit error on every serial number of eight digits, counted by remainder (100 million serial numbers x 72 errors)
export const nonVues = () => { const conv = (L) => L.reduce((v, w) => { const n = Array(11).fill(0); v.forEach((a, r) => span(0, 9).forEach((d) => { n[(r + w * d) % 11] += a; })); return n; }, [1, ...Array(10).fill(0)]); let rate = 0; let all = 0; POIDS.forEach((w, i) => { const R = conv(POIDS.filter((_, j) => j !== i)); span(0, 9).forEach((a) => span(0, 9).forEach((b) => { if (a !== b) R.forEach((n, r) => { all += n; const x = (r + w * a) % 11; const y = (r + w * b) % 11; if (x + y === 6 && x * y === 0) rate += n; }); })); }); return { rate, all, sur100: Math.round((rate / all) * 1000) / 10 }; };

// ── 5. six parcels whose scans arrive late ────────────────────────────────
// scans: [hour written by the scanner, hour of arrival, state]; vrai: [hour, what is true from then on]
export const SIX = [
  { id: 1, scans: [[10, 18, 'sorti'], [12, 12.1, 'livre']], vrai: [[10, 'sorti'], [12, 'livre']] },
  { id: 2, scans: [[10, 19, 'essai'], [15, 15.1, 'livre']], vrai: [[10, 'essai'], [15, 'livre']] },
  { id: 3, scans: [[8, 12, 'depot'], [10, 13, 'sorti'], [15, 18, 'livre']], vrai: [[8, 'depot'], [10, 'sorti'], [15, 'livre']] },
  { id: 4, scans: [[8, 17, 'route'], [14, 14.2, 'depot']], vrai: [[8, 'route'], [14, 'depot']] },
  { id: 5, scans: [[9, 9.1, 'sorti'], [10, 20, 'livre'], [17, 17.2, 'depot']], vrai: [[9, 'sorti'], [17, 'depot']] }, // "delivered" by mistake
  { id: 6, scans: [[12, 12.1, 'livre'], [13, 19, 'sorti']], vrai: [[9, 'sorti'], [12, 'livre']] }, // a scanner whose clock is four hours fast
];
export const OR = ['arrivee', 'passage', 'personne']; export const OR_DEF = 'arrivee';
export const PARLE = ['sorti', 'essai', 'livre']; // the states that send a message to the buyer
const trueAt = (c, h) => c.vrai.filter((x) => x[0] <= h).pop()?.[1];
export const suivre = (k, c) => { const A = [...c.scans].sort((a, b) => a[1] - b[1]); const seen = []; let etat = null; let faux = 0; let cas = false;
  A.forEach((s) => { seen.push(s); const L = [...seen].sort((a, b) => a[0] - b[0]); const last = k === 'arrivee' ? s : L[L.length - 1];
    if (k === 'personne' && L.some((x, i) => x[2] === 'livre' && i < L.length - 1)) { cas = true; if (etat !== 'livre') etat = 'verifier'; return; }
    if (k !== 'arrivee' && last !== s) return; etat = s[2]; if (PARLE.includes(s[2]) && trueAt(c, s[1]) !== s[2]) faux += 1; });
  const fin = c.vrai[c.vrai.length - 1][1]; const ordre = k === 'arrivee' ? A : [...c.scans].sort((a, b) => a[0] - b[0]);
  return { etat, vrai: fin, juste: etat === fin || etat === 'verifier', faux, cas, ordre }; };
export const ordre = (k) => { const R = SIX.map((c) => suivre(k, c)); return { k, etats: R.filter((r) => !r.juste).length, messages: sum(R.map((r) => r.faux)), cas: R.filter((r) => r.cas).length }; };
export const ON = { fr: { arrivee: 'Ordre d’arrivée', passage: 'Heure du passage', personne: 'Heure du passage + une personne' }, en: { arrivee: 'Order of arrival', passage: 'Time of the scan', personne: 'Time of the scan + a person' }, ar: { arrivee: 'ترتيب الوصول', passage: 'ساعة المسح', personne: 'ساعة المسح مع شخص يتحقق' } };
const orSay = (l) => (k) => { const q = ordre(k);
  if (l === 'fr') return `${ON.fr[k]} : ${q.etats || 'aucun'} colis sur ${SIX.length} avec un état faux, ${q.messages || 'aucun'} ${s2(l, q.messages, 'message envoyé', 'messages envoyés')} à tort, ${q.cas || 'aucun'} colis ${s2(l, q.cas, 'présenté', 'présentés')} à une personne. ${EX.fr}`;
  if (l === 'en') return `${ON.en[k]}: ${q.etats || 'no'} ${s2(l, q.etats, 'parcel', 'parcels')} out of ${SIX.length} showing a wrong status, ${q.messages || 'no'} ${s2(l, q.messages, 'message', 'messages')} sent wrongly, ${q.cas || 'no'} ${s2(l, q.cas, 'parcel', 'parcels')} put before a person. ${EX.en}`;
  return `${ON.ar[k]}. الطرود التي تُعرض بحالة خاطئة، من أصل ستة: ${tardAr(q.etats)}. الرسائل المرسلة خطأً: ${risalaAr(q.messages)}. الطرود المعروضة على شخص: ${tardAr(q.cas)}. ${EX.ar}`; };

// short lists for the captions
export const listPage = (l) => PAGES.map((k) => { const q = page(k); return `${PN[l][k]}${co(l)} ${q.reponses}/${q.appels}`; }).join(' · ');
export const listSilence = (l) => span(SI.min, SI.max, SI.step).map((v) => { const q = silence(v); return `${v}${l === 'ar' ? '' : `${N}h`}${co(l)} ${q.trouves}/${q.rien}/${q.perdues}`; }).join(' · ');
export const listVisites = (l) => VI.map((k) => `${VN[l][k]}${co(l)} ${visites(k).jour}`).join(' · ');
export const listNumero = (l) => ['juste', 'inverse', 'faux', 'lettre', 'passe'].map((k) => { const q = numero(k); return `${NN[l][k]}${co(l)} ${q.somme}/${q.reste}/${q.attendu}`; }).join(' · ');
export const listOrdre = (l) => OR.map((k) => { const q = ordre(k); return `${ON[l][k]}${co(l)} ${q.etats}/${q.messages}/${q.cas}`; }).join(' · ');

// ── words above the figures ───────────────────────────────────────────────
const C = {
  fr: { page: { label: 'La page affiche', options: PN.fr, say: paSay('fr') }, silence: { label: 'Alerte après', format: (v) => `${v} h`, say: siSay('fr') }, visites: { label: 'On demande', options: VN.fr, say: viSay('fr') }, numero: { label: 'Numéro tapé', options: NN.fr, say: nuSay('fr') }, ordre: { label: 'On range par', options: ON.fr, say: orSay('fr') } },
  en: { page: { label: 'The page shows', options: PN.en, say: paSay('en') }, silence: { label: 'Alert after', format: (v) => `${v} h`, say: siSay('en') }, visites: { label: 'We ask', options: VN.en, say: viSay('en') }, numero: { label: 'Number typed', options: NN.en, say: nuSay('en') }, ordre: { label: 'Sorted by', options: ON.en, say: orSay('en') } },
  ar: { page: { label: 'تعرض الصفحة', options: PN.ar, say: paSay('ar') }, silence: { label: 'التنبيه بعد', format: (v) => `${v} ساعة`, say: siSay('ar') }, visites: { label: 'نسأل', options: VN.ar, say: viSay('ar') }, numero: { label: 'الرقم المكتوب', options: NN.ar, say: nuSay('ar') }, ordre: { label: 'الترتيب حسب', options: ON.ar, say: orSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const V = visites; const Q = silence; const E = parEtape; const O = ordre;
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application de', 'suivi de colis'], titleSize: 78, subtitle: ['Trois jours de neige lisse.', 'Et après ?'] },
    page: { l: 'fr', title: 'Quatre pages pour le même colis', header: 'Un manteau, de Sétif à Tlemcen, lundi à 9 h · exemple construit',
      alt: `Exemple construit. En haut, la page de suivi : le mot du transporteur, puis le mot commun, puis le dernier passage, puis la prochaine étape avec sa date. Au milieu, une piste d’empreintes dans la neige va de Sétif au poteau d’Oran ; après lui, la neige est intacte jusqu’au poteau de Tlemcen, et la dernière page y ajoute des empreintes en pointillé. En bas, dix étiquettes, une par question d’acheteur : elle se retourne quand la page répond, sinon elle devient un appel à la boutique. Mot du transporteur : 1 réponse et 9 appels. Mot commun : 3 et 7. Avec le dernier passage : 6 et 4. Avec la prochaine étape : 9 et 1. Le changement d’adresse demande toujours une personne.`,
      lignes: ['Mot du transporteur : « En cours de livraison »', 'En clair : en route entre deux dépôts', 'Dernier passage : dimanche, 17 h, dépôt d’Oran', 'Prochaine étape : dépôt de Tlemcen, lundi avant 17 h'], lieux: ['Sétif', 'Oran', 'Tlemcen'], inconnu: '…', appel: 'appel à la boutique',
      q: { parti: ['Est-il parti ?', 'Oui, il voyage'], mot: ['Que veut dire ce mot ?', 'Il roule entre deux dépôts'], main: ['Qui l’a en main ?', 'Le transporteur'], ou: ['Où est-il ?', 'Il a quitté Oran'], quand: ['Depuis quand ?', 'Dimanche, 17 h'], jour: ['La page est-elle à jour ?', 'Oui, lue lundi à 9 h'], arrive: ['Quand arrive-t-il ?', 'Mardi ou mercredi'], maison: ['Rester chez moi lundi ?', 'Non, pas lundi'], perdu: ['Est-il perdu ?', 'Non, attendu avant 17 h'], adresse: ['Changer l’adresse ?', ''] },
      box: ['Questions répondues', 'Appels à la boutique'], key: ['un passage', 'une étape attendue', 'un dépôt'], foot: 'Une question sans réponse compte pour un appel' },
    silence: { l: 'fr', title: 'Combien de neige lisse avant d’agir ?', header: 'Vingt colis, dont six bloqués · exemple construit',
      alt: `Exemple construit. Vingt pistes, une par colis, rangées par étape. La longueur de neige lisse est le plus long silence entre deux passages, de 4 à 90 heures. Pour un colis normal, les empreintes reprennent ; pour un colis bloqué, la piste finit devant une petite porte : l’acheteur appelle. Une lanterne s’allume là où le silence dépasse la limite. À 12 heures : 6 colis bloqués trouvés, ${Q(12).rien} alertes pour rien. À 24 heures : 6 et ${Q(24).rien}. À 48 heures : ${Q(48).trouves} et ${Q(48).rien}, 44 heures perdues en moyenne. À 96 heures : aucun trouvé, aucune alerte pour rien. Avec une limite par étape, 12, 24, 48 et 72 heures : ${E.trouves} trouvés, ${E.rien} alerte pour rien, ${E.perdues} heures perdues en moyenne.`,
      noms: { livraison: 'En livraison', court: 'Route courte', depot: 'Au dépôt', long: 'Longue route' }, h: (n) => `${n} h`, propre: (n) => `limite : ${n} h`, box: ['Trouvés à temps', 'Pour rien', 'Heures perdues'], second: ['Une limite par étape : 12, 24, 48 ou 72 h', `${E.trouves} trouvés · ${E.rien} pour rien · ${E.perdues} h perdues en moyenne`], key: ['la suite arrive', 'l’acheteur appelle', 'une alerte'], foot: 'Heures perdues : moyenne des six colis bloqués' },
    visites: { l: 'fr', title: 'Combien de visites aux poteaux ?', header: `${TOTAL} colis en cours, une journée de 24 h · exemple construit`,
      alt: `Exemple construit. Quatre poteaux, un par étape : 60 colis préparés, 90 au dépôt, 110 en route, 40 en livraison. Un oiseau laisse une empreinte dans la neige à chaque visite ; une visite est une demande pour chaque colis du poteau. Toutes les 15 minutes : ${V('quart').jour} demandes par jour. Toutes les heures : ${V('heure').jour}. Toutes les 6 heures : ${V('six').jour}. Selon l’étape, 15 minutes pour les colis en livraison et 6 heures pour les autres : ${V('mixte').jour}. Quand le transporteur prévient lui-même, une cloche sonne au poteau, et l’oiseau passe encore deux fois par jour : ${V('appel').jour} demandes ; si un message se perd, la nouvelle attend 12 heures au plus.`,
      noms: { prepare: 'Préparés', depot: 'Au dépôt', route: 'En route', livraison: 'En livraison' }, axe: 'Heure', box: ['Demandes par jour', 'Attente, en livraison', 'Attente, les autres'], key: ['une visite', 'le transporteur prévient'], foot: 'Attente : le plus long retard d’une nouvelle', perdu: 'Avec la cloche : 12 h si un message se perd' },
    numero: { l: 'fr', title: 'Huit chiffres, un chiffre pour vérifier', header: 'Règle S10 de l’Union postale universelle · calcul réel',
      alt: `Calcul réel de la norme S10 de l’Union postale universelle. Huit cases de neige portent les huit chiffres tapés, chacun multiplié par son poids, 8, 6, 4, 2, 3, 5, 9 et 7. La somme est divisée par 11 ; le reste donne le chiffre attendu. Une neuvième empreinte, celle du chiffre tapé, entre dans son contour ou reste à côté. 47312482 : somme 200, reste 2, chiffre 9. Deux chiffres inversés, 74312482 : somme 206, reste 8, chiffre attendu 3. Un chiffre faux, 47312432 : 155, reste 1, attendu 0. La lettre O pour zéro : 194, reste 7, attendu 4, et le numéro devient cohérent. Un chiffre manquant : aucun calcul. L’erreur qui passe, 48312488 au lieu de 47312488 : 248, reste 6, attendu 5, le même chiffre.`,
      poids: 'poids', cases: ['chiffre tapé', 'poids', 'produit'], neuf: 'Chiffre de contrôle', box: ['Somme', 'Reste', 'Chiffre attendu'], dit: 'L’application répond', etiquette: 'Sur l’étiquette', tient: 'l’empreinte entre', non: 'l’empreinte n’entre pas', vide: 'rien à comparer', foot: 'Sur l’étiquette : deux lettres avant, deux après' },
    ordre: { l: 'fr', title: 'Neige fraîche sur d’anciennes traces', header: 'Six colis, des passages reçus en retard · exemple construit',
      alt: `Exemple construit. Six colis, un par ligne ; chaque empreinte est un passage, avec son heure. La neige fraîche couvre à moitié les passages reçus des heures plus tard. À droite, ce que dit la page et ce qui est vrai. Par ordre d’arrivée : ${O('arrivee').etats} états faux et ${O('arrivee').messages} messages envoyés à tort. Par heure du passage : ${O('passage').etats} état faux et ${O('passage').messages} message envoyé à tort, à cause d’un appareil dont l’heure avance. Par heure du passage, avec une personne quand un colis livré semble repartir : aucun état faux, aucun message à tort, ${O('personne').cas} colis présentés à une personne, avec une lanterne. Le colis 5 avait été marqué livré par erreur.`,
      cols: ['Colis', 'Les passages, dans l’ordre retenu', 'La page', 'En vrai'], etat: { sorti: 'sorti', livre: 'livré', essai: 'manqué', depot: 'dépôt', route: 'en route', verifier: 'à vérifier' }, h: (n) => `${n} h`, box: ['États faux', 'Messages à tort', 'Vus par quelqu’un'], key: ['reçu tout de suite', 'reçu en retard', 'message à tort', 'une personne vérifie'], foot: 'Étiquette penchée : la page dit autre chose que la réalité' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Parcel', 'tracking app'], titleSize: 86, subtitle: ['Three days of smooth snow.', 'Then what?'] },
    page: { l: 'en', title: 'Four pages for the same parcel', header: 'A coat, from Sétif to Tlemcen, Monday at 9:00 · constructed example',
      alt: `Constructed example. At the top, the tracking page: the carrier’s word, then the common word, then the last scan, then the next step with its date. In the middle, a line of footprints in the snow runs from Sétif to the Oran post; beyond it, the snow is untouched as far as the Tlemcen post, and the last page adds dotted prints there. At the bottom, ten tags, one per question from a buyer: a tag turns over when the page answers, otherwise it becomes a call to the shop. Carrier’s word: 1 answer and 9 calls. Common word: 3 and 7. With the last scan: 6 and 4. With the next step: 9 and 1. Changing the address always needs a person.`,
      lignes: ['Carrier’s word: “Delivery in progress”', 'In plain words: in transit between two depots', 'Last scan: Sunday, 17:00, Oran depot', 'Next step: Tlemcen depot, Monday before 17:00'], lieux: ['Sétif', 'Oran', 'Tlemcen'], inconnu: '…', appel: 'call to the shop',
      q: { parti: ['Has it left?', 'Yes, it is travelling'], mot: ['What does this word mean?', 'It is between two depots'], main: ['Who has it?', 'The carrier'], ou: ['Where is it?', 'It has left Oran'], quand: ['Since when?', 'Sunday, 17:00'], jour: ['Is the page up to date?', 'Yes, read Monday, 9:00'], arrive: ['When will it arrive?', 'Tuesday or Wednesday'], maison: ['Stay at home on Monday?', 'No, not on Monday'], perdu: ['Is it lost?', 'No, due before 17:00'], adresse: ['Change the address?', ''] },
      box: ['Questions answered', 'Calls to the shop'], key: ['a scan', 'an expected step', 'a depot'], foot: 'A question with no answer counts as one call' },
    silence: { l: 'en', title: 'How much smooth snow before acting?', header: 'Twenty parcels, six of them stuck · constructed example',
      alt: `Constructed example. Twenty tracks, one per parcel, grouped by step. The stretch of smooth snow is the longest silence between two scans, from 4 to 90 hours. For a normal parcel, the prints start again; for a stuck parcel, the track ends at a small door: the buyer calls. A lantern lights up where the silence goes past the limit. At 12 hours: 6 stuck parcels found, ${Q(12).rien} flagged for nothing. At 24 hours: 6 and ${Q(24).rien}. At 48 hours: ${Q(48).trouves} and ${Q(48).rien}, 44 hours lost on average. At 96 hours: none found, none flagged for nothing. With one limit per step, 12, 24, 48 and 72 hours: ${E.trouves} found, ${E.rien} flagged for nothing, ${E.perdues} hours lost on average.`,
      noms: { livraison: 'Out for delivery', court: 'Short road', depot: 'At the depot', long: 'Long road' }, h: (n) => `${n} h`, propre: (n) => `limit: ${n} h`, box: ['Found in time', 'For nothing', 'Hours lost'], second: ['One limit per step: 12, 24, 48 or 72 h', `${E.trouves} found · ${E.rien} for nothing · ${E.perdues} h lost on average`], key: ['the next scan arrives', 'the buyer calls', 'an alert'], foot: 'Hours lost: average of the six stuck parcels' },
    visites: { l: 'en', title: 'How many visits to the posts?', header: `${TOTAL} parcels in progress, one 24-hour day · constructed example`,
      alt: `Constructed example. Four posts, one per step: 60 parcels prepared, 90 at the depot, 110 in transit, 40 out for delivery. A bird leaves a print in the snow at each visit; one visit is one request for every parcel of the post. Every 15 minutes: ${V('quart').jour} requests a day. Every hour: ${V('heure').jour}. Every 6 hours: ${V('six').jour}. By step, 15 minutes for parcels out for delivery and 6 hours for the others: ${V('mixte').jour}. When the carrier itself tells us, a bell rings at the post, and the bird still comes twice a day: ${V('appel').jour} requests; if a message is lost, the news waits 12 hours at most.`,
      noms: { prepare: 'Prepared', depot: 'At the depot', route: 'In transit', livraison: 'Out for delivery' }, axe: 'Hour', box: ['Requests a day', 'Wait, delivery day', 'Wait, the others'], key: ['one visit', 'the carrier tells us'], foot: 'Wait: the longest delay of a piece of news', perdu: 'With the bell: 12 h if a message is lost' },
    numero: { l: 'en', title: 'Eight digits, and one to check them', header: 'S10 rule of the Universal Postal Union · real arithmetic',
      alt: `Real arithmetic from the S10 standard of the Universal Postal Union. Eight squares of snow carry the eight digits typed, each multiplied by its weight, 8, 6, 4, 2, 3, 5, 9 and 7. The sum is divided by 11; the remainder gives the expected digit. A ninth print, the typed check digit, fits its outline or stays beside it. 47312482: sum 200, remainder 2, digit 9. Two digits swapped, 74312482: sum 206, remainder 8, expected digit 3. One wrong digit, 47312432: 155, remainder 1, expected 0. The letter O for zero: 194, remainder 7, expected 4, and the number adds up. One digit missing: nothing to calculate. The error that passes, 48312488 instead of 47312488: 248, remainder 6, expected 5, the same digit.`,
      poids: 'weight', cases: ['digit typed', 'weight', 'product'], neuf: 'Check digit', box: ['Sum', 'Remainder', 'Expected digit'], dit: 'The app answers', etiquette: 'On the label', tient: 'the print fits', non: 'the print does not fit', vide: 'nothing to compare', foot: 'On the label: two letters before, two after' },
    ordre: { l: 'en', title: 'Fresh snow falls on older tracks', header: 'Six parcels, scans received late · constructed example',
      alt: `Constructed example. Six parcels, one per row; each print is a scan, with its time. Fresh snow half covers the scans that were received hours later. On the right, what the page says and what is true. By order of arrival: ${O('arrivee').etats} wrong statuses and ${O('arrivee').messages} messages sent wrongly. By time of the scan: ${O('passage').etats} wrong status and ${O('passage').messages} message sent wrongly, because of a scanner whose clock is fast. By time of the scan, with a person when a delivered parcel seems to leave again: no wrong status, no message sent wrongly, ${O('personne').cas} parcels put before a person, with a lantern. Parcel 5 had been marked delivered by mistake.`,
      cols: ['No.', 'The scans, in the order chosen', 'The page', 'In fact'], etat: { sorti: 'out', livre: 'delivered', essai: 'missed', depot: 'depot', route: 'in transit', verifier: 'to check' }, h: (n) => `${n}:00`, box: ['Wrong statuses', 'Wrong messages', 'Seen by a person'], key: ['received at once', 'received late', 'wrong message', 'a person checks'], foot: 'Tilted tag: the page does not match reality' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق تتبع', 'الشحنات'], titleSize: 96, subtitle: ['ثلاثة أيام من الثلج الأملس.', 'وماذا بعد؟'] },
    page: { l: 'ar', title: 'أربع صفحات للطرد نفسه', header: 'معطف من سطيف إلى تلمسان، يوم الاثنين في التاسعة صباحاً · مثال مركّب',
      alt: `مثال مركّب. في الأعلى صفحة التتبع: كلمة شركة التوصيل، ثم الكلمة المشتركة، ثم آخر مسح، ثم الخطوة التالية مع موعدها. وفي الوسط آثار أقدام على الثلج من سطيف إلى عمود وهران، وبعده ثلج لم يمسّه شيء حتى عمود تلمسان، وتضيف إليه الصفحة الأخيرة آثاراً منقّطة. وفي الأسفل عشر بطاقات، بطاقة لكل سؤال من أسئلة المشتري: تنقلب البطاقة حين تجيب الصفحة، وإلا صارت مكالمة إلى المتجر. كلمة شركة التوصيل: جواب واحد وتسع مكالمات. الكلمة المشتركة: ثلاثة أجوبة وسبع مكالمات. مع آخر مسح: ستة أجوبة وأربع مكالمات. مع الخطوة التالية: تسعة أجوبة ومكالمة واحدة. أما تغيير العنوان فيحتاج دائماً إلى شخص.`,
      lignes: ['كلمة شركة التوصيل: «قيد التوصيل»', 'بعبارة واضحة: في الطريق بين مستودعين', 'آخر مسح: الأحد، الخامسة مساءً، مستودع وهران', 'الخطوة التالية: مستودع تلمسان، الاثنين قبل الخامسة مساءً'], lieux: ['سطيف', 'وهران', 'تلمسان'], inconnu: '…', appel: 'مكالمة إلى المتجر',
      q: { parti: ['هل غادر الطرد؟', 'نعم، إنه في الطريق'], mot: ['ماذا تعني هذه الكلمة؟', 'يسير بين مستودعين'], main: ['من يحمله الآن؟', 'شركة التوصيل'], ou: ['أين هو؟', 'غادر وهران'], quand: ['منذ متى؟', 'الأحد، الخامسة مساءً'], jour: ['هل الصفحة محدّثة؟', 'نعم، قُرئت صباح الاثنين'], arrive: ['متى يصل؟', 'الثلاثاء أو الأربعاء'], maison: ['هل أبقى في البيت الاثنين؟', 'لا، ليس يوم الاثنين'], perdu: ['هل ضاع؟', 'لا، منتظر قبل الخامسة'], adresse: ['هل أغيّر العنوان؟', ''] },
      box: ['أسئلة وجدت جواباً', 'مكالمات إلى المتجر'], key: ['مسح', 'خطوة منتظرة', 'مستودع'], foot: 'كل سؤال بلا جواب يُحسب مكالمة واحدة' },
    silence: { l: 'ar', title: 'كم من الثلج الأملس قبل أن نتحرك؟', header: 'عشرون طرداً، منها ستة عالقة · مثال مركّب',
      alt: `مثال مركّب. عشرون أثراً، أثر لكل طرد، مرتبة حسب المرحلة. وطول الثلج الأملس هو أطول صمت بين مسحين، من أربع ساعات إلى 90 ساعة. في الطرد العادي تعود الآثار، وفي الطرد العالق ينتهي الأثر أمام باب صغير: المشتري يتصل. ويضيء فانوس حيث يتجاوز الصمت الحد. عند 12 ساعة: وُجدت الطرود العالقة الستة، و${tardAr(Q(12).rien)} نُبّه إليها بلا داعٍ. وعند 24 ساعة: ستة، و${tardAr(Q(24).rien)} بلا داعٍ. وعند 48 ساعة: ${tardAr(Q(48).trouves)}، و${tardAr(Q(48).rien)} بلا داعٍ، و44 ساعة ضائعة في المتوسط. وعند 96 ساعة: لا شيء وُجد، ولا شيء بلا داعٍ. ومع حد لكل مرحلة، 12 و24 و48 و72 ساعة: ${tardAr(E.trouves)}، و${tardAr(E.rien)} بلا داعٍ، و${E.perdues} ساعة ضائعة في المتوسط.`,
      noms: { livraison: 'خرج للتوصيل', court: 'طريق قصير', depot: 'في المستودع', long: 'طريق طويل' }, h: (n) => (n === 0 ? '0' : `${n} ساعة`), propre: (n) => `الحد: ${n} ساعة`, box: ['وُجدت في الوقت', 'بلا داعٍ', 'ساعات ضائعة'], second: ['حد لكل مرحلة: 12 أو 24 أو 48 أو 72 ساعة', `وُجدت ${tardAr(E.trouves)} · بلا داعٍ: ${tardAr(E.rien)} · الضائع: ${E.perdues} ساعة`], key: ['يصل المسح التالي', 'المشتري يتصل', 'تنبيه'], foot: 'الساعات الضائعة: متوسط الطرود العالقة الستة' },
    visites: { l: 'ar', title: 'كم زيارة إلى الأعمدة؟', header: `${TOTAL} طرد قيد المتابعة، في يوم من 24 ساعة · مثال مركّب`,
      alt: `مثال مركّب. أربعة أعمدة، عمود لكل مرحلة: 60 طرداً جاهزاً، و90 في المستودع، و110 في الطريق، و40 خرجت للتوصيل. يترك طائر أثراً على الثلج في كل زيارة، والزيارة طلب واحد لكل طرد عند ذلك العمود. كل ربع ساعة: ${talabAr(V('quart').jour)} في اليوم. كل ساعة: ${talabAr(V('heure').jour)}. كل ست ساعات: ${talabAr(V('six').jour)}. حسب المرحلة، ربع ساعة للطرود التي خرجت للتوصيل وست ساعات للأخرى: ${talabAr(V('mixte').jour)}. وحين تخبرنا شركة التوصيل بنفسها يرنّ جرس عند العمود، ويمرّ الطائر مع ذلك مرتين في اليوم: ${talabAr(V('appel').jour)}؛ وإذا ضاعت رسالة انتظر الخبر 12 ساعة على الأكثر.`,
      noms: { prepare: 'جاهزة', depot: 'في المستودع', route: 'في الطريق', livraison: 'خرجت للتوصيل' }, axe: 'الساعة', box: ['الطلبات في اليوم', 'انتظار ما خرج', 'انتظار الباقي'], key: ['زيارة', 'شركة التوصيل تخبرنا'], foot: 'الانتظار: أطول تأخّر لخبر واحد', perdu: 'مع الجرس: 12 ساعة إذا ضاعت رسالة' },
    numero: { l: 'ar', title: 'ثمانية أرقام، ورقم للتحقق', header: 'قاعدة S10 من الاتحاد البريدي العالمي · حساب حقيقي',
      alt: `حساب حقيقي من معيار S10 للاتحاد البريدي العالمي. ثماني خانات من الثلج تحمل الأرقام الثمانية المكتوبة، وكل رقم يُضرب في وزنه: 8 ثم 6 ثم 4 ثم 2 ثم 3 ثم 5 ثم 9 ثم 7. ويُقسم المجموع على 11، والباقي يعطي الرقم المنتظر. وأثر تاسع، هو رقم التحقق المكتوب، يدخل في حدوده أو يبقى بجانبها. 47312482: المجموع 200، والباقي 2، والرقم 9. رقمان متبادلان 74312482: المجموع 206، والباقي 8، والمنتظر 3. رقم خاطئ 47312432: المجموع 155، والباقي 1، والمنتظر 0. حرف O بدل الصفر: المجموع 194، والباقي 7، والمنتظر 4، والرقم يستقيم. رقم ناقص: لا حساب. الخطأ الذي يمرّ 48312488 بدل 47312488: المجموع 248، والباقي 6، والمنتظر 5، وهو الرقم نفسه.`,
      poids: 'الوزن', cases: ['الرقم المكتوب', 'الوزن', 'الناتج'], neuf: 'رقم التحقق', box: ['المجموع', 'الباقي', 'الرقم المنتظر'], dit: 'يجيب التطبيق', etiquette: 'على الملصق', tient: 'الأثر يدخل', non: 'الأثر لا يدخل', vide: 'لا شيء نقارنه', foot: 'على الملصق: حرفان قبل الأرقام وحرفان بعدها' },
    ordre: { l: 'ar', title: 'ثلج جديد فوق آثار قديمة', header: 'ستة طرود، وعمليات مسح وصلت متأخرة · مثال مركّب',
      alt: `مثال مركّب. ستة طرود، طرد في كل سطر، وكل أثر عملية مسح مع ساعتها. يغطي الثلج الجديد نصف الآثار التي وصل خبرها بعد ساعات. وفي اليسار ما تقوله الصفحة وما هو صحيح. حسب ترتيب الوصول: ${halaAr(O('arrivee').etats)} خاطئة و${risalaAr(O('arrivee').messages)} أُرسلت خطأً. حسب ساعة المسح: ${halaAr(O('passage').etats)} خاطئة و${risalaAr(O('passage').messages)} أُرسلت خطأً، بسبب جهاز ساعته متقدمة. حسب ساعة المسح مع شخص يتحقق حين يبدو أن طرداً سُلّم قد غادر من جديد: لا حالة خاطئة، ولا رسالة خاطئة، و${tardAr(O('personne').cas)} يُعرضان على شخص، مع فانوس. وكان الطرد الخامس قد سُجّل خطأً على أنه سُلّم.`,
      cols: ['رقم', 'عمليات المسح بالترتيب المختار', 'الصفحة', 'الحقيقة'], etat: { sorti: 'خرج', livre: 'سُلّم', essai: 'لم تنجح', depot: 'مستودع', route: 'في الطريق', verifier: 'للتحقق' }, h: (n) => ({ 8: 'الثامنة', 9: 'التاسعة', 10: 'العاشرة', 12: 'الظهر', 13: 'الواحدة', 14: 'الثانية', 15: 'الثالثة', 17: 'الخامسة' })[n], box: ['حالات خاطئة', 'رسائل خاطئة', 'عُرضت على شخص'], key: ['وصل فوراً', 'وصل متأخراً', 'رسالة خاطئة', 'شخص يتحقق'], foot: 'البطاقة المائلة: الصفحة تقول غير الحقيقة' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };
