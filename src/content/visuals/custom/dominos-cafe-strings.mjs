// Data, arithmetic and words of the figures of dominos-cafe.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French, English and
// Arabic. Everything here is constructed. One kind of arithmetic is real: five waves that each bring k new customers per customer of the wave before.
// The figures, the sentences under them, the captions, the page and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const sum = (L) => L.reduce((a, b) => a + b, 0);

// ── 1. the scene: 412 registrations in three weeks, in four groups that do not overlap ──
export const GROUPES = { rien: 281, passee: 34, une: 39, deux: 58 }; export const GR = Object.keys(GROUPES); // no order; ordered, never delivered; one delivery; two deliveries
export const MOMENTS = ['inscription', 'commande', 'livree', 'deuxieme']; export const MOM_DEF = 'inscription';
const PAYES = { inscription: GR, commande: ['passee', 'une', 'deux'], livree: ['une', 'deux'], deuxieme: ['deux'] }; const ATTENTE = { inscription: 0, commande: 2, livree: 4, deuxieme: 26 };
export const SCENE = { semaines: 3, inscrits: sum(Object.values(GROUPES)), clients: GROUPES.une + GROUPES.deux, sans: GROUPES.rien + GROUPES.passee, faux: 41 };
export const paye = (k, g) => PAYES[k].includes(g);
export const depart = (k) => ({ donnees: sum(PAYES[k].map((g) => GROUPES[g])), sans: sum(PAYES[k].filter((g) => g === 'rien' || g === 'passee').map((g) => GROUPES[g])), attente: ATTENTE[k] });

// ── 2. five waves ─────────────────────────────────────────────────────────
export const DEPART = 100; export const VAGUES = 5; export const UN_SUR = 5; export const INV = { min: 1, max: 5, step: 1, def: 3 };
export const vagues = (n) => { const k = n / UN_SUR; const L = span(0, VAGUES).map((i) => DEPART * k ** i); return { k, L: L.map((x) => Math.round(x)), total: Math.round(sum(L)), derniere: Math.round(L[VAGUES]) }; };

// ── 3. five ways of keeping the referrer's name ───────────────────────────
export const VOIES = ['lien', 'play', 'iphone', 'oral', 'retard']; export const VOIE_N = { lien: 18, play: 44, iphone: 20, oral: 10, retard: 8 }; export const VOIE_DEF = { lien: true }; export const INVITES = sum(Object.values(VOIE_N));
export const ETATS3 = span(0, 31).map((z) => Object.fromEntries(VOIES.map((f, i) => [f, !!((z >> i) & 1)])));
export const chemins = (st) => { const L = VOIES.filter((f) => st[f]); const gardes = sum(L.map((f) => VOIE_N[f])); return { L, n: L.length, gardes, perdus: INVITES - gardes }; };

// ── 4. a cap per referrer and per month ───────────────────────────────────
export const PARRAINS = [[1, 40], [2, 14], [3, 5], [7, 2]]; export const CAPS = [1, 2, 3, 5, 10]; export const PL = { min: 1, max: 5, step: 1, def: 3 }; export const N_PARRAINS = sum(PARRAINS.map(([, n]) => n));
export const plafond = (v) => { const cap = CAPS[v - 1]; return { cap, donnees: sum(PARRAINS.map(([c, n]) => Math.min(c, cap) * n)), arretes: sum(PARRAINS.filter(([c]) => c > cap).map(([, n]) => n)), faux: cap }; };

// ── 5. sorting: 41 false accounts, 97 real customers ──────────────────────
export const TRI = ['adresse', 'telephone', 'numero', 'humain']; export const TRI_DEF = 'adresse';
// real customers: 81 with nothing in common with the referrer, 10 at the same address, 6 at the same address and on a telephone the family already uses
export const VRAIS = { seul: 81, adresse: 10, telephone: 6 }; export const N_VRAIS = sum(Object.values(VRAIS)); export const MEME_ADRESSE = VRAIS.adresse + VRAIS.telephone;
const FAUX_ARRETES = { adresse: 38, telephone: 41, numero: 32, humain: 41 };
export const tri = (k) => { const refus = { adresse: { adresse: VRAIS.adresse, telephone: VRAIS.telephone }, telephone: { telephone: VRAIS.telephone }, numero: {}, humain: {} }[k]; const lire = k === 'humain' ? { adresse: 1, telephone: VRAIS.telephone } : {}; const r = sum(Object.values(refus)); const l = sum(Object.values(lire)); return { arretes: FAUX_ARRETES[k], passe: SCENE.faux - FAUX_ARRETES[k], refus, refuses: r, lire, aLire: l, vrais: N_VRAIS - r - l }; };

// ── words: shared tools ───────────────────────────────────────────────────
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the form of the noun that follows the last two digits
const cnt = (n, none, one, two, few, many, hund, w) => { const r = n % 100; return n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${r >= 3 && r <= 10 ? few : r >= 11 ? many : hund}`; };
export const mukafaaAr = (n) => cnt(n, 'لا مكافأة', 'مكافأة واحدة', 'مكافأتان', 'مكافآت', 'مكافأة', 'مكافأة', arF);
export const shakhsAr = (n) => cnt(n, 'لا أحد', 'شخص واحد', 'شخصان', 'أشخاص', 'شخصاً', 'شخص', arM);
export const yawmAr = (n) => cnt(n, 'لا انتظار', 'يوم واحد', 'يومان', 'أيام', 'يوماً', 'يوم', arM);
export const zabunAr = (n) => cnt(n, 'لا زبون', 'زبون واحد', 'زبونان', 'زبائن', 'زبوناً', 'زبون', arM);
export const daawaAr = (n) => cnt(n, 'لا دعوة', 'دعوة واحدة', 'دعوتان', 'دعوات', 'دعوة', 'دعوة', arF);
export const tariqaAr = (n) => cnt(n, 'لا طريقة', 'طريقة واحدة', 'طريقتان', 'طرق', 'طريقة', 'طريقة', arF);
export const daaiAr = (n) => cnt(n, 'لا أحد', 'داعٍ واحد', 'داعيان', 'داعين', 'داعياً', 'داعٍ', arM);
export const hisabAr = (n) => cnt(n, 'لا حساب وهمياً', 'حساب وهمي واحد', 'حسابان وهميان', 'حسابات وهمية', 'حساباً وهمياً', 'حساب وهمي', arM);
export const halaAr = (n) => cnt(n, 'لا حالة', 'حالة واحدة', 'حالتان', 'حالات', 'حالة', 'حالة', arF);
const s = (n) => (Math.abs(n) > 1 ? 's' : ''); const es = (n) => (Math.abs(n) === 1 ? '' : 's');
export const dec = (g, x) => (g === 'fr' ? x.toFixed(1).replace('.', ',') : x.toFixed(1));
// French: a non-breaking space before : ; ? ! % and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([q, v]) => [q, typo(v)])) : o);

// ── words: reader controls ────────────────────────────────────────────────
export const MN = {
  fr: { inscription: 'À l’inscription', commande: 'À la première commande passée', livree: 'À la première commande livrée et payée', deuxieme: 'À la deuxième commande livrée' },
  en: { inscription: 'At registration', commande: 'When the first order is placed', livree: 'When the first order is delivered and paid', deuxieme: 'When the second order is delivered' },
  ar: { inscription: 'عند التسجيل', commande: 'عند تقديم الطلب الأول', livree: 'عند تسليم الطلب الأول ودفع ثمنه', deuxieme: 'عند تسليم الطلب الثاني' },
};
const MT = {
  fr: { inscription: 'La règle paie un compte ouvert, et c’est ce qu’elle obtient.', commande: 'Une commande passée peut encore être annulée ou refusée à la porte.', livree: 'C’est le moment défendu ici pour cette entreprise.', deuxieme: 'Plus sûr, mais l’attente décourage ; ce compte a été fait deux mois après la fin.' },
  en: { inscription: 'The rule pays for an open account, and that is what it gets.', commande: 'An order that is placed can still be cancelled, or refused at the door.', livree: 'This is the moment defended here for this company.', deuxieme: 'Safer, but the wait discourages; this count was made two months after the end.' },
  ar: { inscription: 'القاعدة تكافئ فتح حساب، وهذا ما تحصل عليه.', commande: 'الطلب المقدَّم قد يُلغى، أو يُرفض عند الباب.', livree: 'هذه هي اللحظة التي تدافع عنها الصفحة لهذه الشركة.', deuxieme: 'هذا أكثر أماناً، لكن الانتظار يثبّط؛ وقد جرى هذا العدّ بعد شهرين من النهاية.' },
};
const deSay = (g) => (k) => { const q = depart(k);
  if (g === 'fr') return `${MN.fr[k]}. Récompenses données : ${q.donnees}. Dont pour des personnes qui n’ont jamais reçu de commande : ${q.sans}. Attente moyenne du parrain : ${q.attente} jour${s(q.attente)}. ${MT.fr[k]} ${EX.fr}`;
  if (g === 'en') return `${MN.en[k]}. Rewards given: ${q.donnees}. Of which for people who have never received an order: ${q.sans}. Average wait for the referrer: ${q.attente} day${es(q.attente)}. ${MT.en[k]} ${EX.en}`;
  return `${MN.ar[k]}. المكافآت الممنوحة: ${mukafaaAr(q.donnees)}. منها عن مدعوين لم يتسلموا أي طلب: ${q.sans ? q.sans : 'لا مكافأة'}. متوسط انتظار الداعي: ${yawmAr(q.attente)}. ${MT.ar[k]} ${EX.ar}`; };
const VN = { fr: (n) => `${n} invitation${s(n)} envoyée${s(n)} par client`, en: (n) => `${n} invitation${es(n)} sent per customer`, ar: (n) => (n === 1 ? 'دعوة واحدة مرسلة من كل زبون' : n === 2 ? 'دعوتان مرسلتان من كل زبون' : `${daawaAr(n)} مرسلة من كل زبون`) };
const vaSay = (g) => (n) => { const q = vagues(n);
  if (g === 'fr') return `${VN.fr(n)}, dont une sur cinq devient client : k = ${dec('fr', q.k)}. Total après cinq vagues : ${q.total} clients, en partant de ${DEPART}. Personnes amenées par la cinquième vague : ${q.derniere}. ${q.k < 1 ? 'Chaque vague est plus petite que la précédente : le programme s’arrête de lui-même.' : 'À 1, et seulement à 1, chaque vague égale la précédente ; dans la réalité, les mêmes amis sont invités deux fois.'} Calcul réel, règles construites.`;
  if (g === 'en') return `${VN.en(n)}, one in five of which becomes a customer: k = ${dec('en', q.k)}. Total after five waves: ${q.total} customers, starting from ${DEPART}. People brought by the fifth wave: ${q.derniere}. ${q.k < 1 ? 'Each wave is smaller than the one before: the program stops by itself.' : 'At 1, and only at 1, each wave equals the one before; in real life, the same friends are invited twice.'} Real arithmetic, constructed rules.`;
  return `${VN.ar(n)}، وتصبح دعوة من كل خمس زبوناً جديداً. المعامل: ${dec('ar', q.k)}. المجموع بعد خمس موجات: ${zabunAr(q.total)}، انطلاقاً من ${DEPART} زبون. من جلبتهم الموجة الخامسة: ${shakhsAr(q.derniere)}. ${q.k < 1 ? 'كل موجة أصغر من التي قبلها: يتوقف البرنامج من تلقاء نفسه.' : 'عند واحد، وعنده فقط، تساوي كل موجة التي قبلها؛ وفي الواقع يُدعى الأصدقاء أنفسهم مرتين.'} الحساب حقيقي، والقواعد في مثال مركّب.`; };
export const CN = {
  fr: { lien: 'Lien direct, application déjà installée', play: 'Installation par Google Play', iphone: 'Page et code à copier, sur iPhone', oral: 'Code court, dit à voix haute', retard: 'Code ajouté avant la première commande' },
  en: { lien: 'Direct link, app already installed', play: 'Installation through Google Play', iphone: 'Page with a code to copy, on iPhone', oral: 'Short code, said aloud', retard: 'Code added before the first order' },
  ar: { lien: 'رابط مباشر والتطبيق مثبّت', play: 'عبر Google Play عند التثبيت', iphone: 'على iPhone، صفحة فيها كود يُنسخ', oral: 'كود قصير يُقال بصوت مسموع', retard: 'كود يُضاف قبل الطلب الأول' },
};
const chSay = (g) => (st) => { const q = chemins(st); const L = q.L.map((f) => `${CN[g][f]}${g === 'ar' ? '' : g === 'fr' ? ' :' : ':'} ${g === 'ar' ? `(${shakhsAr(VOIE_N[f])})` : VOIE_N[f]}`);
  if (g === 'fr') return `Moyens cochés : ${q.n} sur ${VOIES.length}${q.n ? ` (${L.join(' ; ')})` : ''}. Filleuls dont le parrain est connu : ${q.gardes} sur ${INVITES}. Noms perdus : ${q.perdus}. ${EX.fr}`;
  if (g === 'en') return `Ways ticked: ${q.n} out of ${VOIES.length}${q.n ? ` (${L.join('; ')})` : ''}. Friends whose referrer is known: ${q.gardes} out of ${INVITES}. Names lost: ${q.perdus}. ${EX.en}`;
  return `الطرق المختارة من أصل خمس: ${tariqaAr(q.n)}${q.n ? ` (${q.L.map((f) => CN.ar[f]).join('، ')})` : ''}. من عُرف داعيهم من أصل ${INVITES} مدعو: ${shakhsAr(q.gardes)}. الأسماء الضائعة: ${q.perdus === 0 ? 'لا اسم' : q.perdus <= 10 ? arM(q.perdus) + ' أسماء' : `${q.perdus} ${q.perdus === 100 ? 'اسم' : 'اسماً'}`}. ${EX.ar}`; };
const PN = { fr: (v) => { const n = CAPS[v - 1]; return `Plafond : ${n} récompense${s(n)} par mois`; }, en: (v) => { const n = CAPS[v - 1]; return `Cap: ${n} reward${es(n)} a month`; }, ar: (v) => `السقف: ${mukafaaAr(CAPS[v - 1])} في الشهر` };
const plSay = (g) => (v) => { const q = plafond(v);
  if (g === 'fr') return `${PN.fr(v)} et par parrain. Récompenses données : ${q.donnees} pour ${SCENE.clients} clients amenés. Parrains arrêtés par le plafond : ${q.arretes} sur ${N_PARRAINS}. Au plus, un faux parrain emporte ${q.faux} récompense${s(q.faux)} par mois. ${EX.fr}`;
  if (g === 'en') return `${PN.en(v)} and per referrer. Rewards given: ${q.donnees} for ${SCENE.clients} customers brought. Referrers stopped by the cap: ${q.arretes} out of ${N_PARRAINS}. At most, a false referrer takes ${q.faux} reward${es(q.faux)} a month. ${EX.en}`;
  return `${PN.ar(v)} لكل داعٍ. المكافآت الممنوحة عن ${SCENE.clients} زبوناً: ${mukafaaAr(q.donnees)}. من أوقفهم السقف من أصل ${N_PARRAINS} داعياً: ${daaiAr(q.arretes)}. أقصى ما يأخذه داعٍ وهمي في الشهر: ${mukafaaAr(q.faux)}. ${EX.ar}`; };
export const TN = {
  fr: { adresse: 'Refuser la même adresse', telephone: 'Refuser le même téléphone', numero: 'Un numéro vérifié par compte', humain: 'Livraison d’abord, puis une personne lit' },
  en: { adresse: 'Refuse the same address', telephone: 'Refuse the same telephone', numero: 'One verified number per account', humain: 'Delivery first, then a person reads' },
  ar: { adresse: 'رفض العنوان نفسه', telephone: 'رفض الهاتف نفسه', numero: 'رقم واحد مؤكَّد لكل حساب', humain: 'التسليم أولاً، ثم يقرأ شخص' },
};
const TT = {
  fr: { adresse: 'Frères, sœurs et parents d’un même foyer sont refusés aussi.', telephone: 'Tous les faux comptes s’arrêtent ; six clients d’une famille aussi.', numero: 'Aucun client refusé, mais neuf faux comptes avaient leur propre numéro.', humain: 'Sans commande livrée, rien ne part ; sept cas sont lus avant d’être décidés.' },
  en: { adresse: 'Brothers, sisters and parents in the same home are refused with the rest.', telephone: 'Every false account stops; so do six customers from the same families.', numero: 'No customer is refused, but nine false accounts had a number of their own.', humain: 'Without a delivered order nothing leaves; seven cases are read before a decision.' },
  ar: { adresse: 'يُرفض الإخوة والأهل في البيت نفسه مع غيرهم.', telephone: 'تتوقف كل الحسابات الوهمية، ويتوقف معها ستة زبائن من العائلات.', numero: 'لا يُرفض أي زبون، لكن تسعة حسابات وهمية كان لكل منها رقم خاص.', humain: 'دون طلب مُسلَّم لا تخرج أي مكافأة، وتُقرأ سبع حالات قبل القرار.' },
};
const trSay = (g) => (k) => { const q = tri(k);
  if (g === 'fr') return `${TN.fr[k]}. Faux comptes arrêtés : ${q.arretes} sur ${SCENE.faux}. Vrais clients refusés : ${q.refuses} sur ${N_VRAIS}. Cas à lire : ${q.aLire}. ${TT.fr[k]} ${EX.fr}`;
  if (g === 'en') return `${TN.en[k]}. False accounts stopped: ${q.arretes} out of ${SCENE.faux}. Real customers refused: ${q.refuses} out of ${N_VRAIS}. Cases to read: ${q.aLire}. ${TT.en[k]} ${EX.en}`;
  return `${TN.ar[k]}. ما توقف من أصل ${SCENE.faux} حساباً وهمياً: ${hisabAr(q.arretes)}. من رُفضوا من أصل ${N_VRAIS} زبوناً حقيقياً: ${zabunAr(q.refuses)}. الحالات المطلوب قراءتها: ${halaAr(q.aLire)}. ${TT.ar[k]} ${EX.ar}`; };
const fmt = (n) => `${n}`; const fmtCap = (v) => `${CAPS[v - 1]}`;
const C = {
  fr: { depart: { label: 'La récompense part', options: MN.fr, say: deSay('fr') }, vagues: { label: 'Invitations envoyées par client', format: fmt, say: vaSay('fr') }, chemins: { label: 'Garder le nom du parrain', options: CN.fr, say: chSay('fr') }, plafond: { label: 'Récompenses par parrain et par mois, au plus', format: fmtCap, say: plSay('fr') }, tri: { label: 'La règle', options: TN.fr, say: trSay('fr') } },
  en: { depart: { label: 'The reward leaves', options: MN.en, say: deSay('en') }, vagues: { label: 'Invitations sent per customer', format: fmt, say: vaSay('en') }, chemins: { label: 'Keep the referrer’s name', options: CN.en, say: chSay('en') }, plafond: { label: 'Rewards per referrer and per month, at most', format: fmtCap, say: plSay('en') }, tri: { label: 'The rule', options: TN.en, say: trSay('en') } },
  ar: { depart: { label: 'تُمنح المكافأة', options: MN.ar, say: deSay('ar') }, vagues: { label: 'الدعوات المرسلة من كل زبون', format: fmt, say: vaSay('ar') }, chemins: { label: 'حفظ اسم الداعي', options: CN.ar, say: chSay('ar') }, plafond: { label: 'أقصى عدد من المكافآت لكل داعٍ في الشهر', format: fmtCap, say: plSay('ar') }, tri: { label: 'القاعدة', options: TN.ar, say: trSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const D1 = depart; const V = vagues; const K = (...L) => chemins(Object.fromEntries(L.map((f) => [f, true]))); const P = plafond; const R = tri; const B = GROUPES;
const vrais = { fr: (n) => `${n} vrai${s(n)} client${s(n)}`, en: (n) => `${n} real customer${es(n)}` }; const faux = { fr: (n) => `${n} faux compte${s(n)}`, en: (n) => `${n} false account${es(n)}` };
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'de parrainage'], titleSize: 74, subtitle: ['412 inscrits, 97 clients,', 'récompense déjà partie.'] },
    depart: { title: 'Quand la récompense part-elle ?', header: '412 inscriptions avec un code, en trois semaines · exemple construit',
      alt: `Exemple construit, dessiné avec des dominos sur une table de café. Un plateau porte 412 petites tuiles, une par inscription. Une tuile sans point est une personne qui n’a rien commandé (${B.rien}) ; une tuile fendue, avec un point, une commande passée mais jamais livrée (${B.passee}) ; deux points, une commande livrée (${B.une}) ; quatre points, deux commandes livrées (${B.deux}). Une bague de laiton marque les tuiles pour lesquelles une récompense est partie. ${MOMENTS.map((k) => `${MN.fr[k]} : ${D1(k).donnees} récompenses, dont ${D1(k).sans} sans commande livrée, ${D1(k).attente} jour${s(D1(k).attente)} d’attente`).join('. ')}.`,
      nom: MN.fr, pas: [['Inscription', ''], ['Commande', 'passée'], ['Livrée', 'et payée'], ['Deuxième', 'livrée']], box: [['Récompenses', 'données'], ['Sans commande', 'livrée'], ['Jours d’attente', 'du parrain']],
      key: [['aucune commande', 'passée, jamais livrée'], ['une livraison', 'deux livraisons', 'récompensée']], foot: 'Une tuile est une inscription.' },
    vagues: { title: 'Un programme grandit-il tout seul ?', header: '100 clients, 5 vagues, 1 invitation sur 5 réussit · exemple construit',
      alt: `Calcul réel sur des règles construites. Un point est un client ; une tuile pleine en porte dix. La première rangée montre les 100 clients du départ, puis viennent cinq vagues. Chaque client invite une seule fois, et une invitation sur cinq amène un client. ${span(1, 5).map((n) => `${VN.fr(n)} : ${V(n).total} clients après cinq vagues, dont ${V(n).derniere} par la cinquième`).join('. ')}. En dessous de cinq invitations, chaque rangée est plus courte que la précédente.`,
      virgule: 'fr', nom: VN.fr, rang: (i) => (i ? `Vague ${i}` : 'Départ'), box: [['Clients après', 'cinq vagues'], ['Amenés par', 'la cinquième'], ['Nouveaux clients', 'par client (k)']], key: [['10 clients', '1 client', 'personne (k = 0,2)']], foot: 'Nombres arrondis : une somme peut différer de 1.' },
    chemins: { title: 'Qui a invité qui ?', header: '100 personnes invitées, 5 façons d’arriver · exemple construit',
      alt: `Exemple construit. Cinq chaînes de dominos, une par façon d’arriver dans l’application. À gauche le parrain, à droite le filleul ; quand le moyen est coché, une tuile se glisse entre les deux, et les moitiés qui se touchent portent le même nombre de points. Sinon, un vide reste : le nom du parrain est perdu. En dessous, cent petites tuiles, une par personne invitée. Application déjà installée : ${VOIE_N.lien}. Installation par Google Play : ${VOIE_N.play}. iPhone : ${VOIE_N.iphone}. Code entendu : ${VOIE_N.oral}. Inscription trop rapide : ${VOIE_N.retard}. Le lien direct seul garde ${K('lien').gardes} noms sur 100 ; les cinq moyens, ${K(...VOIES).gardes}.`,
      nom: (n) => `${n} moyen${s(n)} sur 5`, voie: { lien: ['Application déjà là', 'un lien l’ouvre'], play: ['Google Play', 'le lien est transmis'], iphone: ['iPhone', 'page et code à copier'], oral: ['Code entendu', 'court, sans O ni 0'], retard: ['Inscrit trop vite', 'code ajouté ensuite'] }, cent: '100 personnes invitées',
      box: [['Parrains', 'connus'], ['Noms', 'perdus'], ['Moyens', 'cochés']], key: [['nom gardé', 'nom perdu']], foot: 'Deux tuiles se touchent par le même nombre de points.' },
    plafond: { title: 'Combien de récompenses par parrain ?', header: '61 parrains, 97 clients amenés · exemple construit',
      alt: `Exemple construit. Soixante et un parrains ont chacun une pile de dominos, une tuile par client amené : ${PARRAINS.map(([c, n]) => `${n} parrains en ont amené ${c}`).join(', ')}. Une barre de laiton marque le plafond ; au-dessus, les tuiles sont hachurées et en pointillé : pas de récompense. ${span(1, 5).map((v) => `Plafond de ${P(v).cap} : ${P(v).donnees} récompenses, ${P(v).arretes} parrain${s(P(v).arretes)} arrêté${s(P(v).arretes)}`).join('. ')}. Un faux parrain emporte au plus le plafond.`,
      nom: PN.fr, r1: '40 parrains ont amené 1 client', r2: '14 en ont amené 2, 5 en ont amené 3, 2 en ont amené 7', box: [['Récompenses', 'données'], ['Parrains', 'arrêtés'], ['Au plus, pour', 'un faux parrain']], key: [['récompensé', 'au-dessus', 'plafond']], foot: 'Une pile est un parrain, une tuile un client livré.' },
    tri: { title: 'Trier sans refuser la famille', header: '41 faux comptes, 97 vrais clients · exemple construit',
      alt: `Exemple construit. Les faux comptes sont des dominos sans point, fendus ; les vrais clients portent des points. Deux tuiles serrées dans un support de bois : le filleul habite chez son parrain (${MEME_ADRESSE} clients). Avec un petit téléphone : il utilise aussi un téléphone déjà connu de la famille (${VRAIS.telephone} de ces ${MEME_ADRESSE}). Un plateau reçoit les comptes arrêtés, l’autre ceux qui passent, et une ardoise les cas à lire. ${TRI.map((k) => `${TN.fr[k]} : ${R(k).arretes} faux comptes arrêtés sur ${SCENE.faux}, ${vrais.fr(R(k).refuses)} refusé${s(R(k).refuses)} sur ${N_VRAIS}, ${R(k).aLire} cas à lire`).join('. ')}.`,
      nom: TN.fr, non: (k) => `Arrêtés : ${faux.fr(R(k).arretes)}, ${vrais.fr(R(k).refuses)}`, oui: (k) => `Passent : ${faux.fr(R(k).passe)}, ${vrais.fr(R(k).vrais)}`, lire: (k) => (R(k).aLire ? `À lire : ${R(k).aLire} cas` : 'Rien à lire'),
      box: [['Faux comptes', 'arrêtés'], ['Vrais clients', 'refusés'], ['Cas', 'à lire']], key: [['faux compte', 'vrai client'], ['même adresse', 'et même téléphone']], foot: 'Un support : un client, et son parrain à côté.' },
  },
  en: {
    cover: { eyebrow: '2027 guide · Algeria', title: ['Referral', 'program'], titleSize: 98, subtitle: ['412 registered, 97 customers,', 'the reward already gone.'] },
    depart: { title: 'When does the reward leave?', header: '412 registrations with a code, in three weeks · constructed example',
      alt: `Constructed example, drawn with dominoes on a café table. A tray holds 412 small tiles, one per registration. A tile with no pips is a person who ordered nothing (${B.rien}); a cracked tile with one pip, an order placed but never delivered (${B.passee}); two pips, one delivered order (${B.une}); four pips, two delivered orders (${B.deux}). A brass band marks the tiles for which a reward has left. ${MOMENTS.map((k) => `${MN.en[k]}: ${D1(k).donnees} rewards, ${D1(k).sans} of them without a delivered order, ${D1(k).attente} days of waiting`).join('. ')}.`,
      nom: MN.en, pas: [['Registration', ''], ['Order', 'placed'], ['Delivered', 'and paid'], ['Second', 'delivered']], box: [['Rewards', 'given'], ['Without a', 'delivered order'], ['Days of waiting', 'for the referrer']],
      key: [['no order', 'placed, never delivered'], ['one delivery', 'two deliveries', 'rewarded']], foot: 'One tile is one registration.' },
    vagues: { title: 'Does a program grow by itself?', header: '100 customers, 5 waves, 1 invitation in 5 works · constructed example',
      alt: `Real arithmetic on constructed rules. One pip is one customer; a full tile holds ten. The first row shows the 100 customers at the start, then come five waves. Each customer invites only once, and one invitation in five brings a customer. ${span(1, 5).map((n) => `${VN.en(n)}: ${V(n).total} customers after five waves, ${V(n).derniere} of them from the fifth`).join('. ')}. Below five invitations, each row is shorter than the one before.`,
      virgule: 'en', nom: VN.en, rang: (i) => (i ? `Wave ${i}` : 'Start'), box: [['Customers after', 'five waves'], ['Brought by', 'the fifth'], ['New customers', 'per customer (k)']], key: [['10 customers', '1 customer', 'nobody (k = 0.2)']], foot: 'Rounded numbers: a sum can differ by 1.' },
    chemins: { title: 'Who invited whom?', header: '100 people invited, 5 ways of arriving · constructed example',
      alt: `Constructed example. Five chains of dominoes, one per way of arriving in the application. The referrer is on the left, the friend on the right; when the way is ticked, a tile slides in between, and the halves that touch have the same number of pips. Otherwise a gap remains: the referrer’s name is lost. Below, a hundred small tiles, one per person invited. App already installed: ${VOIE_N.lien}. Installation through Google Play: ${VOIE_N.play}. iPhone: ${VOIE_N.iphone}. Code heard: ${VOIE_N.oral}. Registered too fast: ${VOIE_N.retard}. The direct link alone keeps ${K('lien').gardes} names out of 100; the five ways together, ${K(...VOIES).gardes}.`,
      nom: (n) => `${n} way${es(n)} out of 5`, voie: { lien: ['App already there', 'a link opens it'], play: ['Google Play', 'the link is passed on'], iphone: ['iPhone', 'page, code to copy'], oral: ['Code heard', 'short, no O and no 0'], retard: ['Registered too fast', 'code added later'] }, cent: '100 people invited',
      box: [['Referrers', 'known'], ['Names', 'lost'], ['Ways', 'ticked']], key: [['name kept', 'name lost']], foot: 'Two tiles touch by the same number of pips.' },
    plafond: { title: 'How many rewards per referrer?', header: '61 referrers, 97 customers brought · constructed example',
      alt: `Constructed example. Each of the sixty-one referrers has a stack of dominoes, one tile per customer brought: ${PARRAINS.map(([c, n]) => `${n} referrers brought ${c}`).join(', ')}. A brass bar marks the cap; above it, the tiles are hatched with a dashed edge: no reward. ${span(1, 5).map((v) => `Cap of ${P(v).cap}: ${P(v).donnees} rewards, ${P(v).arretes} referrers stopped`).join('. ')}. A false referrer takes at most the cap.`,
      nom: PN.en, r1: '40 referrers brought 1 customer', r2: '14 brought 2, 5 brought 3, 2 brought 7', box: [['Rewards', 'given'], ['Referrers', 'stopped'], ['At most, for a', 'false referrer']], key: [['rewarded', 'above the cap', 'cap']], foot: 'A stack is a referrer, a tile a delivery to one customer.' },
    tri: { title: 'Sorting without refusing the family', header: '41 false accounts, 97 real customers · constructed example',
      alt: `Constructed example. False accounts are dominoes with no pips, and cracked; real customers have pips. Two tiles held in one wooden stand: the friend lives with the referrer (${MEME_ADRESSE} customers). With a small telephone: the friend also uses a telephone the family already used (${VRAIS.telephone} of these ${MEME_ADRESSE}). One tray receives the accounts that are stopped, the other those that pass, and a slate the cases to read. ${TRI.map((k) => `${TN.en[k]}: ${R(k).arretes} false accounts stopped out of ${SCENE.faux}, ${R(k).refuses} real customers refused out of ${N_VRAIS}, ${R(k).aLire} cases to read`).join('. ')}.`,
      nom: TN.en, non: (k) => `Stopped: ${faux.en(R(k).arretes)}, ${vrais.en(R(k).refuses)}`, oui: (k) => `Pass: ${faux.en(R(k).passe)}, ${vrais.en(R(k).vrais)}`, lire: (k) => (R(k).aLire ? `To read: ${R(k).aLire} cases` : 'Nothing to read'),
      box: [['False accounts', 'stopped'], ['Real customers', 'refused'], ['Cases', 'to read']], key: [['false account', 'real customer'], ['same address', 'and same telephone']], foot: 'One stand: one customer, next to the referrer.' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['برنامج', 'الإحالة'], titleSize: 112, subtitle: ['412 مسجلاً، و97 زبوناً،', 'والمكافأة خرجت قبل ذلك.'] },
    depart: { title: 'متى تُمنح المكافأة؟', header: '412 تسجيلاً بكود، في ثلاثة أسابيع · مثال مركّب',
      alt: `مثال مركّب مرسوم بقطع الدومينو على طاولة مقهى. على الصينية 412 قطعة صغيرة، قطعة لكل تسجيل. القطعة بلا نقاط شخص لم يطلب شيئاً (${B.rien})، والقطعة المشقوقة ذات النقطة الواحدة طلب قُدّم ولم يُسلَّم قط (${B.passee})، وذات النقطتين طلب مُسلَّم واحد (${B.une})، وذات النقاط الأربع طلبان مُسلَّمان (${B.deux}). والطوق النحاسي علامة على القطع التي مُنحت عنها مكافأة. ${MOMENTS.map((k) => `${MN.ar[k]}: ${mukafaaAr(D1(k).donnees)}، منها دون طلب مُسلَّم: ${D1(k).sans || 'لا مكافأة'}، والانتظار: ${yawmAr(D1(k).attente)}`).join('. ')}.`,
      nom: MN.ar, pas: [['التسجيل', ''], ['تقديم', 'الطلب الأول'], ['التسليم', 'والدفع'], ['تسليم', 'الطلب الثاني']], box: [['المكافآت', 'الممنوحة'], ['منها دون', 'طلب مُسلَّم'], ['أيام انتظار', 'الداعي']],
      key: [['لا طلب', 'طلب لم يُسلَّم قط'], ['طلب مُسلَّم', 'طلبان مُسلَّمان', 'مُنحت مكافأة']], foot: 'كل قطعة تسجيل واحد.' },
    vagues: { title: 'هل يكبر البرنامج وحده؟', header: '100 زبون، وخمس موجات، وتنجح دعوة من كل خمس · مثال مركّب',
      alt: `حساب حقيقي على قواعد مركّبة. كل نقطة زبون، والقطعة الممتلئة فيها عشر نقاط. يبيّن الصف الأول زبائن البداية المئة، ثم تأتي خمس موجات. يدعو كل زبون مرة واحدة فقط، وتجلب دعوة من كل خمس زبوناً. ${span(1, 5).map((n) => `${VN.ar(n)}: ${zabunAr(V(n).total)} بعد خمس موجات، ومن الموجة الخامسة ${shakhsAr(V(n).derniere)}`).join('. ')}. ومع أقل من خمس دعوات يكون كل صف أقصر من الذي قبله.`,
      virgule: 'ar', nom: VN.ar, rang: (i) => (i ? `الموجة ${i}` : 'البداية'), box: [['الزبائن بعد', 'خمس موجات'], ['من جلبتهم', 'الموجة الخامسة'], ['زبائن جدد', 'لكل زبون']], key: [['10 زبائن', 'زبون واحد', 'لا أحد (دعوة واحدة)']], foot: 'الأعداد مقرّبة: قد يختلف المجموع بواحد.' },
    chemins: { title: 'من دعا من؟', header: '100 شخص مدعو، وخمس طرق للوصول · مثال مركّب',
      alt: `مثال مركّب. خمس سلاسل دومينو، سلسلة لكل طريقة وصول إلى التطبيق. الداعي على اليمين والمدعو على اليسار؛ وحين تُختار الطريقة تنزلق قطعة بينهما، ويحمل النصفان المتلامسان عدد النقاط نفسه. وإلا بقي فراغ: ضاع اسم الداعي. وتحتها مئة قطعة صغيرة، قطعة لكل شخص مدعو. التطبيق مثبّت من قبل: ${VOIE_N.lien}. عبر Google Play عند التثبيت: ${VOIE_N.play}. على iPhone بصفحة وكود: ${VOIE_N.iphone}. كود مسموع: ${arM(VOIE_N.oral)}. تسجيل سريع: ${arM(VOIE_N.retard)}. الرابط المباشر وحده يحفظ ${K('lien').gardes} اسماً من 100، والطرق الخمس معاً تحفظ ${K(...VOIES).gardes} اسم.`,
      nom: (n) => `${tariqaAr(n)} من أصل خمس`, voie: { lien: ['التطبيق مثبّت من قبل', 'رابط يفتحه'], play: ['Google Play', 'الرابط ينتقل مع التثبيت'], iphone: ['iPhone', 'صفحة وكود يُنسخ'], oral: ['كود مسموع', 'قصير ويُقال جهراً'], retard: ['تسجيل سريع', 'يُضاف الكود بعده'] }, cent: '100 شخص مدعو',
      box: [['من عُرف', 'داعيهم'], ['الأسماء', 'الضائعة'], ['الطرق', 'المختارة']], key: [['اسم محفوظ', 'اسم ضائع']], foot: 'تتلامس القطعتان بعدد النقاط نفسه.' },
    plafond: { title: 'كم مكافأة لكل داعٍ؟', header: '61 داعياً جلبوا 97 زبوناً · مثال مركّب',
      alt: `مثال مركّب. لكل داعٍ من الـ61 كومة من قطع الدومينو، قطعة لكل زبون جلبه: جلب 40 داعياً زبوناً واحداً لكل منهم، وجلب 14 داعياً زبونين، وجلب خمسة داعين ثلاثة زبائن، وجلب داعيان سبعة زبائن. قضيب نحاسي يبيّن السقف، وفوقه قطع مخططة بحافة متقطعة: لا مكافأة. ${span(1, 5).map((v) => `السقف ${mukafaaAr(P(v).cap)}: تُمنح ${mukafaaAr(P(v).donnees)}، ومن أوقفهم السقف: ${daaiAr(P(v).arretes)}`).join('. ')}. ولا يأخذ الداعي الوهمي أكثر من السقف.`,
      nom: PN.ar, r1: '40 داعياً جلب كل منهم زبوناً واحداً', r2: 'جلب 14 داعياً زبونين، وخمسة ثلاثة، واثنان سبعة', box: [['المكافآت', 'الممنوحة'], ['من أوقفهم', 'السقف'], ['أقصى ما يأخذه', 'داعٍ وهمي']], key: [['مُنحت مكافأة', 'فوق السقف', 'السقف']], foot: 'كل كومة داعٍ، وكل قطعة زبون تسلّم طلبه.' },
    tri: { title: 'الفرز دون رفض العائلة', header: '41 حساباً وهمياً، و97 زبوناً حقيقياً · مثال مركّب',
      alt: `مثال مركّب. الحسابات الوهمية قطع دومينو مشقوقة بلا نقاط، والزبائن الحقيقيون قطع عليها نقاط. قطعتان في حامل خشبي واحد: يسكن المدعو مع الداعي (${MEME_ADRESSE} زبوناً). ومع هاتف صغير: يستعمل أيضاً هاتفاً سبق أن استعملته العائلة (ستة من هؤلاء الـ${MEME_ADRESSE}). صينية للحسابات الموقوفة، وأخرى لمن يمرّ، ولوح للحالات المطلوب قراءتها. ${TRI.map((k) => `${TN.ar[k]}: توقف ${hisabAr(R(k).arretes)} من ${SCENE.faux}، ومن رُفضوا من ${N_VRAIS} زبوناً حقيقياً: ${zabunAr(R(k).refuses)}، والحالات المطلوب قراءتها: ${halaAr(R(k).aLire)}`).join('. ')}.`,
      nom: TN.ar, non: (k) => `توقّف: ${hisabAr(R(k).arretes)}، و${zabunAr(R(k).refuses)}`, oui: (k) => `يمرّ: ${R(k).passe ? `${hisabAr(R(k).passe)}، و${zabunAr(R(k).vrais)}` : zabunAr(R(k).vrais)}`, lire: (k) => (R(k).aLire ? `للقراءة: ${halaAr(R(k).aLire)}` : 'لا شيء للقراءة'),
      box: [['حسابات وهمية', 'موقوفة'], ['زبائن حقيقيون', 'مرفوضون'], ['حالات', 'للقراءة']], key: [['حساب وهمي', 'زبون حقيقي'], ['العنوان نفسه', 'والهاتف نفسه']], foot: 'كل حامل زبون واحد، وبجانبه داعيه.' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };

// ── numbers listed in the captions ────────────────────────────────────────
const join = (L) => L.join(' · '); const col = (g) => (g === 'fr' ? ' :' : ':');
export const listDepart = (g) => join(MOMENTS.map((k) => `${MN[g][k]}${col(g)} ${depart(k).donnees}/${depart(k).sans}/${depart(k).attente}`));
export const listVagues = (g) => join(span(1, 5).map((n) => `${g === 'ar' ? daawaAr(n) : n}${col(g)} ${vagues(n).total}/${vagues(n).derniere}`));
export const listChemins = (g) => join(VOIES.map((k) => `${CN[g][k]}${col(g)} ${VOIE_N[k]}`));
export const listPlafond = (g) => join(span(1, 5).map((v) => `${g === 'ar' ? mukafaaAr(CAPS[v - 1]) : CAPS[v - 1]}${col(g)} ${plafond(v).donnees}/${plafond(v).arretes}`));
export const listTri = (g) => join(TRI.map((k) => `${TN[g][k]}${col(g)} ${tri(k).arretes}/${tri(k).refuses}/${tri(k).aLire}`));
