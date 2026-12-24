// Data and words of the figures of dechets-papier.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: the collection yard, its day, its lots, its bales, its shops
// and the moisture reference of 10 % are invented to explain what a waste management software keeps. No amount of money, no
// building time, no real company, no statistic.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
// thousands: 6 600 in French, 6,600 in English, 6600 in Arabic
export const nb = (l, n) => (l === 'ar' ? String(n) : String(n).replace(/\B(?=(\d{3})+$)/g, l === 'en' ? ',' : '\u00a0'));

// ── 1. the balance of one day, in kilos ───────────────────────────────────
export const BI_OPT = ['rien', 'refus', 'tare', 'double', 'camion', 'trois'];
export const BI_DEF = 'trois';
export const MORNING = 1200; export const LOSS = 30; export const BALE = 400; export const TRIPS = 2; export const GROSS = 4130; export const TARE_OLD = 2800; export const TARE_NEW = 2950;
const TRUE = { in: 5400, out: 2800, yard: 3500, refuse: 270 };
export const DAY = {
  rien: { ...TRUE },
  refus: { ...TRUE, refuse: 0 },
  tare: { ...TRUE, in: TRUE.in + TRIPS * (TARE_NEW - TARE_OLD) },
  double: { ...TRUE, yard: TRUE.yard + BALE },
  camion: { ...TRUE, out: 0 },
  trois: { in: TRUE.in + TRIPS * (TARE_NEW - TARE_OLD), out: TRUE.out, yard: TRUE.yard + BALE, refuse: 0 },
};
export const toFind = (k) => MORNING + DAY[k].in;
export const found = (k) => DAY[k].out + DAY[k].yard + DAY[k].refuse + LOSS;
export const gap = (k) => toFind(k) - found(k); // above zero: kilos are missing; below zero: there are too many

// ── 2. moisture: the dry matter does not change ───────────────────────────
export const HU = { min: 5, max: 30, step: 1, def: 19 };
export const LOT = 900; export const REF = 10;
export const dry = (h) => (LOT * (100 - h)) / 100;
export const kept = (h) => (LOT * (100 - h)) / (100 - REF);

// ── 3. four bales, eight incoming lots ────────────────────────────────────
export const BA_OPT = ['b118', 'b121', 'b124', 'b126'];
export const BA_DEF = 'b118';
export const LOTS = [31, 32, 33, 34, 35, 36, 37, 38];
export const FROM = { b118: { 31: 180, 33: 140, 36: 80 }, b121: { 32: 90, 34: 60, 37: 90 }, b124: { 32: 50, 35: 100 }, b126: { 31: 120, 38: 280 } };
export const baleKg = (b) => Object.values(FROM[b]).reduce((a, x) => a + x, 0);

// ── 4. what works today, and the six steps of a kilo ──────────────────────
export const PR_OPT = ['tel', 'qr', 'balance', 'photo', 'etiquette', 'usine'];
export const PR_DEF = { tel: true, qr: false, balance: false, photo: true, etiquette: false, usine: false };
export const STEP = [(s) => s.tel && s.qr, (s) => s.tel, (s) => s.balance || s.photo, (s) => s.etiquette, (s) => s.etiquette && s.tel, (s) => s.usine];
export const proven = (s) => STEP.map((f) => !!f(s));
export const provenCount = (s) => proven(s).filter(Boolean).length;

// ── 5. who opens the application: ten pieces of information ───────────────
export const RO_OPT = ['commerce', 'chauffeur', 'cour', 'gerant'];
export const RO_DEF = 'commerce';
export const SEES = { commerce: [0, 3, 4, 5], chauffeur: [0, 1, 2, 3], cour: [3, 4, 5, 6, 8], gerant: span(0, 9) };
export const INFOS = 10;

// ── the sentences under the controls ──────────────────────────────────────
const HINT = {
  fr: {
    rien: 'Tout est retrouvé, vous pouvez fermer la journée.',
    refus: 'Regardez d’abord la benne à refus : sa ligne est à zéro, un jour où l’on a trié.',
    tare: 'Divisez l’écart par les 2 passages du même camion : 300 ÷ 2 = 150. Pesez ce camion à vide.',
    double: 'L’écart vaut exactement une balle : cherchez un numéro lu deux fois.',
    camion: 'L’écart a la taille d’un chargement, 7 balles de 400 kg : demandez qui a quitté la cour.',
    trois: 'Un petit écart en cache trois : 270 + 300 − 400 = 170. Lisez ligne par ligne.',
  },
  en: {
    rien: 'Everything is found, you can close the day.',
    refus: 'Look at the refuse skip first: its line says zero on a day when people sorted.',
    tare: 'Divide the gap by the 2 trips of the same lorry: 300 ÷ 2 = 150. Weigh that lorry empty.',
    double: 'The gap is exactly one bale: look for a number read twice.',
    camion: 'The gap is the size of a load, 7 bales of 400 kg: ask who left the yard.',
    trois: 'A small gap hides three: 270 + 300 − 400 = 170. Read line by line.',
  },
  ar: {
    rien: 'وُجد كل شيء، ويمكنكم إغلاق اليوم.',
    refus: 'انظروا أولاً إلى حاوية المرفوضات: سطرها صفر في يوم جرى فيه الفرز.',
    tare: 'اقسموا الفارق على مرورَي الشاحنة نفسها: 300 ÷ 2 = 150. زِنوا هذه الشاحنة فارغة.',
    double: 'الفارق يساوي بالة واحدة تماماً: ابحثوا عن رقم قُرئ مرتين.',
    camion: 'الفارق بحجم حمولة كاملة، 7 بالات من 400 كغ: اسألوا من غادر الساحة.',
    trois: 'فارق صغير يخفي ثلاثة: 270 + 300 − 400 = 170. اقرؤوا سطراً بعد سطر.',
  },
};
const BI_SAY = {
  fr: (k) => { const a = toFind(k); const b = found(k); const g = gap(k); const f = (n) => nb('fr', n); return `À retrouver : ${f(MORNING)} + ${f(DAY[k].in)} = ${f(a)} kg. Retrouvé : ${f(DAY[k].out)} + ${f(DAY[k].yard)} + ${f(DAY[k].refuse)} + ${LOSS} = ${f(b)} kg. ${g === 0 ? 'Écart : 0 kg.' : g > 0 ? `Il manque ${f(a)} − ${f(b)} = ${f(g)} kg.` : `Il y a ${f(b)} − ${f(a)} = ${f(-g)} kg de trop.`} ${HINT.fr[k]} ${EX.fr}`; },
  en: (k) => { const a = toFind(k); const b = found(k); const g = gap(k); const f = (n) => nb('en', n); return `To find: ${f(MORNING)} + ${f(DAY[k].in)} = ${f(a)} kg. Found: ${f(DAY[k].out)} + ${f(DAY[k].yard)} + ${f(DAY[k].refuse)} + ${LOSS} = ${f(b)} kg. ${g === 0 ? 'Gap: 0 kg.' : g > 0 ? `Missing: ${f(a)} − ${f(b)} = ${f(g)} kg.` : `Too many: ${f(b)} − ${f(a)} = ${f(-g)} kg.`} ${HINT.en[k]} ${EX.en}`; },
  ar: (k) => { const a = toFind(k); const b = found(k); const g = gap(k); return `ما يجب أن نجده: ${MORNING} + ${DAY[k].in} = ${a} كغ. ما وجدناه: ${DAY[k].out} + ${DAY[k].yard} + ${DAY[k].refuse} + ${LOSS} = ${b} كغ. ${g === 0 ? 'الفارق: 0 كغ.' : g > 0 ? `الناقص: ${a} − ${b} = ${g} كغ.` : `الزائد: ${b} − ${a} = ${-g} كغ.`} ${HINT.ar[k]} ${EX.ar}`; },
};
const HU_SAY = {
  fr: (h) => { const k = kept(h); const d = k - LOT; return `À ${h} % d’humidité, les ${LOT} kg contiennent ${dry(h)} kg de carton sec. Avec une référence de ${REF} %, le poids retenu est ${LOT} × (100 − ${h}) ÷ (100 − ${REF}) = ${k} kg. ${d < 0 ? `Différence : ${LOT} − ${k} = ${-d} kg d’eau en trop.` : d > 0 ? `Différence : ${k} − ${LOT} = ${d} kg en faveur du vendeur, si l’accord joue dans les deux sens.` : 'Différence : 0 kg, le lot est exactement à la référence.'} ${EX.fr}`; },
  en: (h) => { const k = kept(h); const d = k - LOT; return `At ${h}% moisture, the ${LOT} kg hold ${dry(h)} kg of dry cardboard. With a reference of ${REF}%, the weight kept is ${LOT} × (100 − ${h}) ÷ (100 − ${REF}) = ${k} kg. ${d < 0 ? `Difference: ${LOT} − ${k} = ${-d} kg of extra water.` : d > 0 ? `Difference: ${k} − ${LOT} = ${d} kg in the seller’s favour, if the agreement works both ways.` : 'Difference: 0 kg, the lot is exactly at the reference.'} ${EX.en}`; },
  ar: (h) => { const k = kept(h); const d = k - LOT; return `عند رطوبة ${h}%، تحتوي ${LOT} كغ على ${dry(h)} كغ من الكرتون الجاف. ومع مرجع قدره ${REF}%، الوزن المحتسب هو ${LOT} × (100 − ${h}) ÷ (100 − ${REF}) = ${k} كغ. ${d < 0 ? `الفرق: ${LOT} − ${k} = ${-d} كغ من الماء الزائد.` : d > 0 ? `الفرق: ${k} − ${LOT} = ${d} كغ لصالح البائع، إذا كان الاتفاق يعمل في الاتجاهين.` : 'الفرق: 0 كغ، الدفعة عند المرجع تماماً.'} ${EX.ar}`; },
};
const SHOP = {
  fr: ['Supérette', 'Cafétéria', 'Magasin de meubles', 'Salle de sport', 'Fast-food', 'Imprimerie', 'Quartier pilote', 'Électroménager'],
  en: ['Mini-market', 'Canteen', 'Furniture shop', 'Gym', 'Fast food', 'Print shop', 'Pilot district', 'Appliance shop'],
  ar: ['سوبيرات', 'مقصف', 'محل أثاث', 'قاعة رياضة', 'مطعم سريع', 'مطبعة', 'الحي النموذجي', 'محل كهرومنزلي'],
};
const TURN = {
  fr: ['Tournée nord', 'Tournée nord', 'Tournée nord', 'Tournée est', 'Tournée est', 'À la demande', 'Application', 'À la demande'],
  en: ['North round', 'North round', 'North round', 'East round', 'East round', 'On demand', 'App', 'On demand'],
  ar: ['جولة الشمال', 'جولة الشمال', 'جولة الشمال', 'جولة الشرق', 'جولة الشرق', 'عند الطلب', 'التطبيق', 'عند الطلب'],
};
const MATTER = { fr: { b118: 'carton', b121: 'bouteilles PET', b124: 'canettes', b126: 'carton' }, en: { b118: 'cardboard', b121: 'PET bottles', b124: 'cans', b126: 'cardboard' }, ar: { b118: 'كرتون', b121: 'قارورات PET', b124: 'علب ألمنيوم', b126: 'كرتون' } };
export const baleNo = (b) => `B-${b.slice(1)}`;
const baSay = (l) => (b) => {
  const ks = Object.keys(FROM[b]); const n = ks.length; const sum = `${ks.map((k) => FROM[b][k]).join(' + ')} = ${baleKg(b)}`; const who = ks.map((k) => `L-${k} (${SHOP[l][k - 31]})`).join(l === 'ar' ? '، ' : ', ');
  if (l === 'fr') return `Balle ${baleNo(b)}, ${MATTER.fr[b]}, ${baleKg(b)} kg. Elle vient de ${n} lots sur 8 : ${who}. ${sum} kg. Si l’usine la conteste, vous relisez ${n} pesées, pas toute la semaine. ${EX.fr}`;
  if (l === 'en') return `Bale ${baleNo(b)}, ${MATTER.en[b]}, ${baleKg(b)} kg. It comes from ${n} lots out of 8: ${who}. ${sum} kg. If the factory questions it, you read ${n} weighings again, not the whole week. ${EX.en}`;
  return `البالة ${baleNo(b)}، ${MATTER.ar[b]}، ${baleKg(b)} كغ. عدد الدفعات التي جاءت منها: ${n} من 8، وهي ${who}. ${sum} كغ. إذا اعترض عليها المصنع، تراجعون هذه الوزنات فقط (${n})، لا الأسبوع كله. ${EX.ar}`;
};
const TOOLN = {
  fr: ['téléphone hors ligne', 'QR sur le conteneur', 'balance reliée', 'photo de l’afficheur', 'étiquette de balle', 'poids de l’usine noté'],
  en: ['offline phone', 'QR on the container', 'connected scale', 'photo of the display', 'bale label', 'factory weight written'],
  ar: ['هاتف دون اتصال', 'رمز QR على الحاوية', 'ميزان مربوط', 'صورة الشاشة', 'ملصق البالة', 'وزن المصنع مسجّل'],
};
const prSay = (l) => (s) => {
  const on = PR_OPT.map((k, i) => (s[k] ? TOOLN[l][i] : '')).filter(Boolean); const n = provenCount(s); const c = on.length;
  if (l === 'fr') return `${c ? `En place, ${c} sur 6 : ${on.join(', ')}.` : 'Rien en place, 0 sur 6.'} Étapes prouvées : ${n} sur 6. Étapes qui reposent sur la mémoire : 6 − ${n} = ${6 - n}. ${EX.fr}`;
  if (l === 'en') return `${c ? `In place, ${c} of 6: ${on.join(', ')}.` : 'Nothing in place, 0 of 6.'} Steps proven: ${n} of 6. Steps that rest on memory: 6 − ${n} = ${6 - n}. ${EX.en}`;
  return `${c ? `الموجود ${c} من 6: ${on.join('، ')}.` : 'لا شيء موجود، 0 من 6.'} المراحل المثبتة: ${n} من 6. المراحل التي تعتمد على الذاكرة: 6 − ${n} = ${6 - n}. ${EX.ar}`;
};
const RO_SAY = {
  fr: { commerce: 'Le commerce ou le foyer suit sa demande, son poids et la raison d’un refus. Il ne voit rien des autres.', chauffeur: 'Le chauffeur voit où aller, dans quel ordre, et la photo de ce qui l’attend. Il ne voit ni les prix, ni l’écart.', cour: 'La cour voit ce qui arrive, ce qui est refusé, où ranger la balle et pour qui elle part.', gerant: 'Le gérant voit tout, et il est le seul à voir l’écart du soir et le prix du jour.' },
  en: { commerce: 'The shop or household follows its request, its weight and the reason for a refusal. It sees nothing about the others.', chauffeur: 'The driver sees where to go, in which order, and the photo of what is waiting. No prices, no gap.', cour: 'The yard sees what arrives, what is refused, where to put the bale and who it leaves for.', gerant: 'The manager sees everything, and is the only one to see the evening gap and the price of the day.' },
  ar: { commerce: 'يتابع المحل أو البيت طلبه ووزنه وسبب الرفض. ولا يرى شيئاً عن غيره.', chauffeur: 'يرى السائق أين يذهب، وبأي ترتيب، وصورة ما ينتظره. ولا يرى الأسعار ولا الفارق.', cour: 'ترى الساحة ما يصل، وما يُرفض، وأين توضع البالة ولمن ستخرج.', gerant: 'يرى المسيّر كل شيء، وهو الوحيد الذي يرى فارق المساء وسعر اليوم.' },
};
const roSay = (l) => (k) => { const n = SEES[k].length; const t = { fr: `Il voit ${n} informations sur ${INFOS}, ${INFOS} − ${n} = ${INFOS - n} restent cachées.`, en: `Seen: ${n} pieces of information out of ${INFOS}; ${INFOS} − ${n} = ${INFOS - n} stay hidden.`, ar: `المعلومات الظاهرة: ${n} من ${INFOS}، والمخفية: ${INFOS} − ${n} = ${INFOS - n}.` }[l]; return `${RO_SAY[l][k]} ${l === 'fr' && k === 'cour' ? t.replace('Il voit', 'Elle voit') : t} ${EX[l]}`; };

export const CONTROLS = {
  fr: {
    bilan: { label: 'Ce qui est arrivé', options: ['Rien d’anormal', 'Refus non pesé', 'Ancienne tare', 'Balle comptée deux fois', 'Camion non écrit', 'Trois erreurs à la fois'], say: BI_SAY.fr },
    humidite: { label: 'Humidité du lot', format: (v) => `${v} %`, say: HU_SAY.fr },
    balle: { label: 'La balle', options: ['B-118 · carton', 'B-121 · PET', 'B-124 · canettes', 'B-126 · carton'], say: baSay('fr') },
    preuves: { label: 'En place', options: ['Téléphone hors ligne', 'QR sur le conteneur', 'Balance reliée', 'Photo de l’afficheur', 'Étiquette de balle', 'Poids de l’usine noté'], say: prSay('fr') },
    ecrans: { label: 'Qui ouvre ?', options: ['Commerce ou foyer', 'Chauffeur', 'Cour', 'Gérant'], say: roSay('fr') },
  },
  en: {
    bilan: { label: 'What happened', options: ['Nothing unusual', 'Refuse not weighed', 'Old tare', 'Bale counted twice', 'Lorry not written', 'Three errors at once'], say: BI_SAY.en },
    humidite: { label: 'Moisture of the lot', format: (v) => `${v}%`, say: HU_SAY.en },
    balle: { label: 'The bale', options: ['B-118 · cardboard', 'B-121 · PET', 'B-124 · cans', 'B-126 · cardboard'], say: baSay('en') },
    preuves: { label: 'In place', options: ['Offline phone', 'QR on the container', 'Connected scale', 'Photo of the display', 'Bale label', 'Factory weight written'], say: prSay('en') },
    ecrans: { label: 'Who opens it?', options: ['Shop or household', 'Driver', 'Yard', 'Manager'], say: roSay('en') },
  },
  ar: {
    bilan: { label: 'ما الذي حدث', options: ['لا شيء غير عادي', 'مرفوضات لم توزن', 'وزن فارغ قديم', 'بالة حُسبت مرتين', 'شاحنة لم تُسجّل', 'ثلاثة أخطاء معاً'], say: BI_SAY.ar },
    humidite: { label: 'رطوبة الدفعة', format: (v) => `${v}%`, say: HU_SAY.ar },
    balle: { label: 'البالة', options: ['B-118 · كرتون', 'B-121 · PET', 'B-124 · ألمنيوم', 'B-126 · كرتون'], say: baSay('ar') },
    preuves: { label: 'الموجود', options: ['هاتف دون اتصال', 'رمز QR على الحاوية', 'ميزان مربوط', 'صورة الشاشة', 'ملصق البالة', 'وزن المصنع مسجّل'], say: prSay('ar') },
    ecrans: { label: 'من يفتح التطبيق؟', options: ['محل أو بيت', 'السائق', 'الساحة', 'المسيّر'], say: roSay('ar') },
  },
};

// ── the words drawn inside the figures ────────────────────────────────────
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'LOGICIEL · ALGÉRIE · 2027', title: ['Gestion', 'des déchets'], titleSize: 118, subtitle: ['Chaque kilo a un nom,', 'du camion à la balle.'], kilo: '1 kg' },
    bilan: {
      l: 'fr', title: 'Le bilan du soir, en kilos', header: 'Choisissez ce qui est arrivé · exemple construit',
      alt: 'Une balance en papier. À gauche, ce qu’il faut retrouver : la cour du matin, 1 200 kg, et les entrées, 5 400 kg, soit 6 600. À droite, ce qui est retrouvé : sorties 2 800, cour du soir 3 500, refus 270, perte expliquée 30, soit 6 600. Refus non pesé : il manque 270 kg. Ancienne tare : il manque 300 kg. Balle comptée deux fois : 400 kg de trop. Camion non écrit : il manque 2 800 kg. Trois erreurs à la fois, refus, tare et balle : il manque 170 kg. Exemple construit.',
      left: 'À retrouver', right: 'Retrouvé', miss: 'Il manque', over: 'En trop', none: 'Écart', kg: 'kg', rowsL: ['Cour, le matin', 'Entrées'], rowsR: ['Sorties', 'Cour, le soir', 'Refus', 'Perte expliquée'], total: 'Total',
      line1: 'Un petit écart peut en cacher trois grands.', foot: 'Exemple construit : une journée inventée.',
    },
    humidite: {
      l: 'fr', title: 'L’eau pèse aussi', header: 'Changez l’humidité du lot · exemple construit',
      alt: 'Un lot de 900 kg de carton, dessiné en cent carreaux de 9 kg. Les carreaux bleus sont l’eau. La référence de 10 % est un réglage écrit. À 19 % d’humidité : 729 kg secs, poids retenu 810 kg, différence 90 kg. À 10 % : 900 kg, aucune différence. À 5 % : 950 kg. À 30 % : 700 kg. Exemple construit.',
      tile: 'un carreau = 9 kg', ref: 'référence 10 %', gate: 'Au portail', dry: 'Carton sec', kept: 'Poids retenu', diff: 'Différence', water: 'eau', fibre: 'carton',
      line1: 'La règle est un réglage, pas une humeur.', foot: 'Exemple construit : référence inventée.',
    },
    balle: {
      l: 'fr', title: 'D’où vient cette balle ?', header: 'Choisissez une balle · exemple construit',
      alt: 'Quatre balles et huit lots entrants. B-118, carton, 400 kg : L-31 supérette 180, L-33 magasin de meubles 140, L-36 imprimerie 80. B-121, PET, 240 kg : L-32 cafétéria 90, L-34 salle de sport 60, L-37 quartier pilote 90. B-124, canettes, 150 kg : L-32 cafétéria 50, L-35 fast-food 100. B-126, carton, 400 kg : L-31 supérette 120, L-38 électroménager 280. Exemple construit.',
      mat: ['carton', 'PET', 'canettes', 'carton'], shop: SHOP.fr, turn: TURN.fr, kg: 'kg',
      line1: 'Le numéro de la balle ramène aux pesées.', foot: 'Exemple construit : lots et clients inventés.',
    },
    preuves: {
      l: 'fr', title: 'Le voyage d’un kilo : preuve ou mémoire', header: 'Cochez ce qui marche chez vous · exemple construit',
      alt: 'Une chaîne de papier de six maillons : enlevé chez ce commerce, chargé dans ce camion, pesé à l’arrivée, pressé dans cette balle, chargé pour ce client, reçu par l’usine. Un maillon plein est prouvé, un maillon vide repose sur la mémoire. Avec le téléphone hors ligne et la photo de l’afficheur : 2 maillons prouvés sur 6. Avec tout : 6 sur 6. Exemple construit.',
      tool: ['Téléphone', 'QR', 'Balance', 'Photo', 'Étiquette', 'Poids usine'], step: ['Enlevé chez ce commerce', 'Chargé dans ce camion', 'Pesé à l’arrivée', 'Pressé dans cette balle', 'Chargé pour ce client', 'Reçu par l’usine'], need: ['téléphone et QR', 'téléphone', 'balance ou photo', 'étiquette', 'étiquette et téléphone', 'poids de l’usine noté'], yes: 'prouvé', no: 'de mémoire', count: 'étapes prouvées sur 6',
      line1: 'Un maillon vide, et le kilo perd son nom.', foot: 'Exemple construit : six étapes, six moyens.',
    },
    ecrans: {
      l: 'fr', title: 'Une seule application, quatre écrans', header: 'Choisissez qui l’ouvre · exemple construit',
      alt: 'Dix informations et quatre personnes. Le commerce ou le foyer en voit 4 : sa demande, la photo du bac, le poids net, la raison du refus. Le chauffeur en voit 4 : la demande, les adresses du jour, l’ordre des arrêts, la photo du bac. La cour en voit 5 : la photo du bac, le poids net, la raison du refus, la place des balles, le client de la balle. Le gérant voit les 10, dont le prix du jour et l’écart du soir. Exemple construit.',
      who: { commerce: 'Commerce, foyer', chauffeur: 'Chauffeur', cour: 'Cour', gerant: 'Gérant' },
      screen: { commerce: ['Votre bac', 'sera vidé', 'jeudi matin'], chauffeur: ['Arrêt 4 :', 'imprimerie,', '2 bacs'], cour: ['Lot L-36', 'net 80 kg,', 'carton sec'], gerant: ['Écart du soir', '170 kg,', '3 lignes à voir'] },
      act: { commerce: 'Demander', chauffeur: 'C’est chargé', cour: 'Peser', gerant: 'Ouvrir' },
      info: ['La demande d’enlèvement', 'Les adresses du jour', 'L’ordre des arrêts', 'La photo du bac', 'Le poids net', 'La raison du refus', 'La place des balles', 'Le prix du jour', 'Le client de la balle', 'L’écart du soir'], seen: 'visibles', hidden: 'cachées',
      line1: 'Chacun voit ce qu’il lui faut, rien de plus.', foot: 'Exemple construit : écrans inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'SOFTWARE · ALGERIA · 2027', title: ['Waste', 'management'], titleSize: 118, subtitle: ['Every kilo has a name,', 'from lorry to bale.'], kilo: '1 kg' },
    bilan: {
      l: 'en', title: 'The evening balance, in kilos', header: 'Choose what happened · constructed example',
      alt: 'A paper balance. On the left, what must be found: the yard in the morning, 1,200 kg, and the arrivals, 5,400 kg, that is 6,600. On the right, what is found: departures 2,800, yard in the evening 3,500, refuse 270, explained loss 30, that is 6,600. Refuse not weighed: 270 kg missing. Old tare: 300 kg missing. Bale counted twice: 400 kg too many. Lorry not written: 2,800 kg missing. Three errors at once, refuse, tare and bale: 170 kg missing. Constructed example.',
      left: 'To find', right: 'Found', miss: 'Missing', over: 'Too many', none: 'Gap', kg: 'kg', rowsL: ['Yard, morning', 'Arrivals'], rowsR: ['Departures', 'Yard, evening', 'Refuse', 'Explained loss'], total: 'Total',
      line1: 'A small gap can hide three large ones.', foot: 'Constructed example: an invented day.',
    },
    humidite: {
      l: 'en', title: 'Water has a weight too', header: 'Change the moisture of the lot · constructed example',
      alt: 'A lot of 900 kg of cardboard, drawn as one hundred tiles of 9 kg. The blue tiles are water. The reference of 10% is a written setting. At 19% moisture: 729 kg dry, weight kept 810 kg, difference 90 kg. At 10%: 900 kg, no difference. At 5%: 950 kg. At 30%: 700 kg. Constructed example.',
      tile: 'one tile = 9 kg', ref: 'reference 10%', gate: 'At the gate', dry: 'Dry cardboard', kept: 'Weight kept', diff: 'Difference', water: 'water', fibre: 'cardboard',
      line1: 'The rule is a setting, not a mood.', foot: 'Constructed example: invented reference.',
    },
    balle: {
      l: 'en', title: 'Where does this bale come from?', header: 'Choose a bale · constructed example',
      alt: 'Four bales and eight incoming lots. B-118, cardboard, 400 kg: L-31 mini-market 180, L-33 furniture shop 140, L-36 print shop 80. B-121, PET, 240 kg: L-32 canteen 90, L-34 gym 60, L-37 pilot district 90. B-124, cans, 150 kg: L-32 canteen 50, L-35 fast food 100. B-126, cardboard, 400 kg: L-31 mini-market 120, L-38 appliance shop 280. Constructed example.',
      mat: ['cardboard', 'PET', 'cans', 'cardboard'], shop: SHOP.en, turn: TURN.en, kg: 'kg',
      line1: 'The bale number leads back to the weighings.', foot: 'Constructed example: invented lots and customers.',
    },
    preuves: {
      l: 'en', title: 'The journey of a kilo: proof or memory', header: 'Tick what works in your yard · constructed example',
      alt: 'A paper chain of six links: collected from this shop, loaded in this lorry, weighed on arrival, pressed in this bale, loaded for this customer, received by the factory. A solid link is proven, an empty link rests on memory. With the offline phone and the photo of the display: 2 links proven out of 6. With everything: 6 out of 6. Constructed example.',
      tool: ['Phone', 'QR', 'Scale', 'Photo', 'Label', 'Factory weight'], step: ['Collected from this shop', 'Loaded in this lorry', 'Weighed on arrival', 'Pressed in this bale', 'Loaded for this customer', 'Received by the factory'], need: ['phone and QR', 'phone', 'scale or photo', 'label', 'label and phone', 'factory weight written'], yes: 'proven', no: 'from memory', count: 'steps proven out of 6',
      line1: 'One empty link, and the kilo loses its name.', foot: 'Constructed example: six steps, six means.',
    },
    ecrans: {
      l: 'en', title: 'One application, four screens', header: 'Choose who opens it · constructed example',
      alt: 'Ten pieces of information and four people. The shop or household sees 4: its request, the photo of the bin, the net weight, the reason for a refusal. The driver sees 4: the request, the addresses of the day, the order of stops, the photo of the bin. The yard sees 5: the photo of the bin, the net weight, the reason for a refusal, the place of the bales, the customer of the bale. The manager sees all 10, including the price of the day and the evening gap. Constructed example.',
      who: { commerce: 'Shop, household', chauffeur: 'Driver', cour: 'Yard', gerant: 'Manager' },
      screen: { commerce: ['Your bin', 'is collected', 'on Thursday'], chauffeur: ['Stop 4:', 'print shop,', '2 bins'], cour: ['Lot L-36', 'net 80 kg,', 'dry cardboard'], gerant: ['Evening gap', '170 kg,', '3 lines to see'] },
      act: { commerce: 'Request', chauffeur: 'It is loaded', cour: 'Weigh', gerant: 'Open' },
      info: ['The collection request', 'The addresses of the day', 'The order of stops', 'The photo of the bin', 'The net weight', 'The reason for refusal', 'The place of the bales', 'The price of the day', 'The bale’s customer', 'The evening gap'], seen: 'visible', hidden: 'hidden',
      line1: 'Each person sees what they need, no more.', foot: 'Constructed example: invented screens.',
    },
  },
  ar: {
    cover: { eyebrow: 'برنامج · الجزائر · 2027', title: ['إدارة', 'النفايات'], titleSize: 118, subtitle: ['لكل كيلوغرام اسم،', 'من الشاحنة إلى البالة.'], kilo: '1 كغ' },
    bilan: {
      l: 'ar', title: 'ميزان المساء بالكيلوغرام', header: 'اختاروا ما حدث · مثال مركّب',
      alt: 'ميزان من ورق. في جهة ما يجب أن نجده: الساحة صباحاً 1200 كغ، والداخل 5400 كغ، أي 6600. وفي الجهة الأخرى ما وجدناه: الخارج 2800، والساحة مساءً 3500، والمرفوضات 270، والنقص المفسَّر 30، أي 6600. مرفوضات لم توزن: ينقص 270 كغ. وزن فارغ قديم: ينقص 300 كغ. بالة حُسبت مرتين: 400 كغ زائدة. شاحنة لم تُسجّل: ينقص 2800 كغ. ثلاثة أخطاء معاً، المرفوضات والوزن الفارغ والبالة: ينقص 170 كغ. مثال مركّب.',
      left: 'ما يجب أن نجده', right: 'ما وجدناه', miss: 'ينقص', over: 'زائد', none: 'الفارق', kg: 'كغ', rowsL: ['الساحة صباحاً', 'الداخل'], rowsR: ['الخارج', 'الساحة مساءً', 'المرفوضات', 'نقص مفسَّر'], total: 'المجموع',
      line1: 'فارق صغير قد يخفي ثلاثة فوارق كبيرة.', foot: 'مثال مركّب: يوم من الخيال.',
    },
    humidite: {
      l: 'ar', title: 'الماء له وزن أيضاً', header: 'غيّروا رطوبة الدفعة · مثال مركّب',
      alt: 'دفعة من 900 كغ من الكرتون، مرسومة في مئة مربّع من 9 كغ. المربّعات الزرقاء هي الماء. المرجع 10% إعداد مكتوب. عند رطوبة 19%: 729 كغ جافة، والوزن المحتسب 810 كغ، والفرق 90 كغ. عند 10%: 900 كغ دون فرق. عند 5%: 950 كغ. عند 30%: 700 كغ. مثال مركّب.',
      tile: 'كل مربّع = 9 كغ', ref: 'المرجع 10%', gate: 'عند البوابة', dry: 'كرتون جاف', kept: 'الوزن المحتسب', diff: 'الفرق', water: 'ماء', fibre: 'كرتون',
      line1: 'القاعدة إعداد مكتوب، لا مزاج.', foot: 'مثال مركّب: مرجع من الخيال.',
    },
    balle: {
      l: 'ar', title: 'من أين جاءت هذه البالة؟', header: 'اختاروا بالة · مثال مركّب',
      alt: 'أربع بالات وثماني دفعات داخلة. B-118، كرتون، 400 كغ: L-31 سوبيرات 180، وL-33 محل أثاث 140، وL-36 مطبعة 80. B-121، قارورات PET، 240 كغ: L-32 مقصف 90، وL-34 قاعة رياضة 60، وL-37 الحي النموذجي 90. B-124، علب ألمنيوم، 150 كغ: L-32 مقصف 50، وL-35 مطعم سريع 100. B-126، كرتون، 400 كغ: L-31 سوبيرات 120، وL-38 محل كهرومنزلي 280. مثال مركّب.',
      mat: ['كرتون', 'PET', 'ألمنيوم', 'كرتون'], shop: SHOP.ar, turn: TURN.ar, kg: 'كغ',
      line1: 'رقم البالة يعيدكم إلى الوزنات.', foot: 'مثال مركّب: دفعات وزبائن من الخيال.',
    },
    preuves: {
      l: 'ar', title: 'رحلة كيلوغرام: إثبات أم ذاكرة', header: 'اختاروا ما يعمل عندكم · مثال مركّب',
      alt: 'سلسلة من ورق فيها ست حلقات: أُخذ من هذا المحل، حُمّل في هذه الشاحنة، وُزن عند الوصول، ضُغط في هذه البالة، حُمّل لهذا الزبون، استلمه المصنع. الحلقة الممتلئة مثبتة، والحلقة الفارغة تعتمد على الذاكرة. مع الهاتف دون اتصال وصورة الشاشة: حلقتان من 6 (2). ومع كل الوسائل: 6 من 6. مثال مركّب.',
      tool: ['هاتف', 'رمز QR', 'ميزان', 'صورة', 'ملصق', 'وزن المصنع'], step: ['أُخذ من هذا المحل', 'حُمّل في هذه الشاحنة', 'وُزن عند الوصول', 'ضُغط في هذه البالة', 'حُمّل لهذا الزبون', 'استلمه المصنع'], need: ['الهاتف ورمز QR', 'الهاتف', 'الميزان أو الصورة', 'الملصق', 'الملصق والهاتف', 'وزن المصنع مسجّل'], yes: 'مثبت', no: 'من الذاكرة', count: 'مراحل مثبتة من 6',
      line1: 'حلقة واحدة فارغة، ويفقد الكيلوغرام اسمه.', foot: 'مثال مركّب: ست مراحل وست وسائل.',
    },
    ecrans: {
      l: 'ar', title: 'تطبيق واحد وأربع شاشات', header: 'اختاروا من يفتحه · مثال مركّب',
      alt: 'عشر معلومات وأربعة أشخاص. يرى المحل أو البيت 4: طلبه، وصورة الحاوية، والوزن الصافي، وسبب الرفض. ويرى السائق 4: الطلب، وعناوين اليوم، وترتيب المحطات، وصورة الحاوية. وترى الساحة 5: صورة الحاوية، والوزن الصافي، وسبب الرفض، ومكان البالات، وزبون البالة. ويرى المسيّر المعلومات العشر (10)، ومنها سعر اليوم وفارق المساء. مثال مركّب.',
      who: { commerce: 'محل أو بيت', chauffeur: 'السائق', cour: 'الساحة', gerant: 'المسيّر' },
      screen: { commerce: ['حاويتكم', 'تُفرَّغ', 'صباح الخميس'], chauffeur: ['المحطة 4:', 'المطبعة،', 'حاويتان'], cour: ['الدفعة L-36', 'صافي 80 كغ،', 'كرتون جاف'], gerant: ['فارق المساء', '170 كغ،', '3 أسطر للمراجعة'] },
      act: { commerce: 'اطلب', chauffeur: 'تم التحميل', cour: 'زِن', gerant: 'افتح' },
      info: ['طلب الجمع', 'عناوين اليوم', 'ترتيب المحطات', 'صورة الحاوية', 'الوزن الصافي', 'سبب الرفض', 'مكان البالات', 'سعر اليوم', 'زبون البالة', 'فارق المساء'], seen: 'ظاهرة', hidden: 'مخفية',
      line1: 'كل شخص يرى ما يحتاج إليه، لا أكثر.', foot: 'مثال مركّب: شاشات من الخيال.',
    },
  },
};
