// Data, arithmetic and words of the figures of serrurier.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The needs, the four forms, the shop, the twenty-four PCs, the readings of the scale, the seconds and
// all counts are constructed examples. The figures, the sentences under them, the captions and the check script all use the
// functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
export const nf = (l, v) => { const [a, b] = String(v).split('.'); const g = a.replace(/\B(?=(\d{3})+(?!\d))/g, l === 'fr' ? '\u00a0' : ','); return b ? `${g}${l === 'fr' ? ',' : '.'}${b}` : g; };
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; const f = nf('ar', n); return !Number.isInteger(n) || n === 0 ? `${f} ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${f} ${few}` : r >= 11 ? `${f} ${many}` : `${f} ${sg}`; };
const N = '\u00a0'; const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':'); const sep = (l) => (l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. seven needs, four forms ────────────────────────────────────────────
export const NE = ['pa', 'cb', 'hl', 'ti', 'ba', 'do', 'nu']; export const FORMS = [0, 1, 2, 3];
// the lightest form that covers each need: 0 browser, 1 installed web app, 2 page and small helper, 3 full program with a service
export const LEVEL = { pa: 0, cb: 0, hl: 1, ti: 2, ba: 2, do: 2, nu: 3 };
export const NE_DEF = { pa: true, cb: true, hl: false, ti: true, ba: false, do: false, nu: false };
export const besoin = (s) => { const on = NE.filter((k) => !!s[k]); const form = on.reduce((m, k) => Math.max(m, LEVEL[k]), 0); return { on, n: on.length, form, by: form ? on.filter((k) => LEVEL[k] === form) : [], plain: on.filter((k) => LEVEL[k] === 0).length, more: on.filter((k) => LEVEL[k] > 0).length }; };
export const NN = {
  fr: { pa: 'page ordinaire', cb: 'lecteur code-barres', hl: 'internet coupé', ti: 'ticket sans fenêtre', ba: 'balance par câble', do: 'dossier surveillé', nu: 'tâche à 3 h' },
  en: { pa: 'ordinary page', cb: 'barcode reader', hl: 'internet cut', ti: 'ticket with no window', ba: 'scale by cable', do: 'watched folder', nu: '3 a.m. task' },
  ar: { pa: 'صفحة عادية', cb: 'قارئ الباركود', hl: 'انقطاع الإنترنت', ti: 'تذكرة بلا نافذة', ba: 'ميزان بكابل', do: 'مجلد مراقَب', nu: 'مهمة الثالثة ليلاً' },
};
export const FN = {
  fr: ['un simple navigateur', 'une application web installée sur le PC', 'une page web et un petit programme d’aide à côté', 'un programme complet avec un service en arrière-plan'],
  en: ['a plain browser', 'a web app installed on the PC', 'a web page and a small helper program beside it', 'a full program with a background service'],
  ar: ['متصفح وحده', 'تطبيق ويب مثبّت على الحاسوب', 'صفحة ويب وبجانبها برنامج مساعد صغير', 'برنامج كامل مع خدمة تعمل في الخلفية'],
};
const beSay = (l) => (s) => { const q = besoin(s); const L = (a) => a.map((k) => NN[l][k]).join(sep(l));
  if (l === 'fr') return `${q.n} ${s2(l, q.n, 'besoin coché', 'besoins cochés')}${q.n ? ` : ${L(q.on)}` : ''}. Forme la plus légère : ${FN.fr[q.form]}. ${q.by.length ? `Ce qui décide : ${L(q.by)}.` : 'Rien ne dépasse le navigateur.'} Un navigateur seul en couvre ${q.plain} sur ${q.n}. ${EX.fr}`;
  if (l === 'en') return `${q.n} ${s2(l, q.n, 'need', 'needs')} ticked${q.n ? `: ${L(q.on)}` : ''}. Lightest form: ${FN.en[q.form]}. ${q.by.length ? `What decides: ${L(q.by)}.` : 'Nothing goes beyond the browser.'} A browser alone covers ${q.plain} out of ${q.n}. ${EX.en}`;
  return `الحاجات المختارة: ${q.n}${q.n ? ` (${L(q.on)})` : ''}. أخف شكل يكفي: ${FN.ar[q.form]}. ${q.by.length ? `ما يحسم الأمر: ${L(q.by)}.` : 'لا شيء يتجاوز المتصفح.'} ما يغطيه المتصفح وحده: ${q.plain} من ${q.n}. ${EX.ar}`; };

// ── 2. four places for the data, six events, one at a time ────────────────
// ok = the work goes on; stop = it stops; lose = sales are lost; twice = the same last box can be sold twice
export const DO_OPT = ['un', 'lo', 'we', 'sy']; export const DO_DEF = 'lo'; export const EV = ['net', 'res', 'pc', 'deux', 'loin', 'cour']; export const NEV = EV.length;
export const CELLS = {
  un: { net: 'ok', res: 'ok', pc: 'lose', deux: 'stop', loin: 'stop', cour: 'stop' },
  lo: { net: 'ok', res: 'stop', pc: 'lose', deux: 'ok', loin: 'stop', cour: 'stop' },
  we: { net: 'stop', res: 'stop', pc: 'ok', deux: 'ok', loin: 'ok', cour: 'stop' },
  sy: { net: 'ok', res: 'ok', pc: 'ok', deux: 'twice', loin: 'ok', cour: 'stop' },
};
export const donnees = (k) => ({ ok: EV.filter((e) => CELLS[k][e] === 'ok'), no: EV.filter((e) => CELLS[k][e] !== 'ok') });
export const DN = {
  fr: { un: 'Sur un seul PC', lo: 'Un PC sert les autres', we: 'Serveur sur internet', sy: 'Chaque PC, puis synchro' },
  en: { un: 'On one PC only', lo: 'One PC serves the others', we: 'Server on the internet', sy: 'Each PC, then sync' },
  ar: { un: 'على حاسوب واحد', lo: 'حاسوب يخدم الآخرين', we: 'خادم على الإنترنت', sy: 'كل حاسوب ثم مزامنة' },
};
export const EN = {
  fr: { net: 'internet coupé', res: 'réseau du magasin coupé', pc: 'un PC du comptoir meurt', deux: 'le dernier carton vendu par deux comptoirs', loin: 'regarder depuis une autre ville', cour: 'courant coupé en pleine vente' },
  en: { net: 'internet cut', res: 'shop network cut', pc: 'a counter PC dies', deux: 'the last box sold by two counters', loin: 'looking from another town', cour: 'power cut in the middle of a sale' },
  ar: { net: 'انقطاع الإنترنت', res: 'انقطاع شبكة المحل', pc: 'تعطّل حاسوب البيع', deux: 'آخر كرتون تبيعه منضدتان', loin: 'المتابعة من مدينة أخرى', cour: 'انقطاع الكهرباء وسط بيعة' },
};
export const CW = {
  fr: { ok: 'continue', stop: 's’arrête', lose: 'perd des ventes', twice: 'peut vendre deux fois' },
  en: { ok: 'goes on', stop: 'stops', lose: 'loses sales', twice: 'may sell it twice' },
  ar: { ok: 'يستمر العمل', stop: 'يتوقف العمل', lose: 'تضيع مبيعات', twice: 'قد يُباع مرتين' },
};
const doSay = (l) => (k) => { const q = donnees(k); const n = q.ok.length; const L = q.no.map((e) => `${EN[l][e]} (${CW[l][CELLS[k][e]]})`).join(sep(l));
  if (l === 'fr') return `${DN.fr[k]} : le travail continue dans ${n} ${s2(l, n, 'cas', 'cas')} sur ${NEV}. Ce qui ne passe pas : ${L}. ${EX.fr}`;
  if (l === 'en') return `${DN.en[k]}: the work goes on in ${n} ${s2(l, n, 'case', 'cases')} out of ${NEV}. What does not pass: ${L}. ${EX.en}`;
  return `${DN.ar[k]}: عدد الحالات التي يستمر فيها العمل ${n} من ${NEV}. وما لا يمر: ${L}. ${EX.ar}`; };

// ── 3. a scale that has not finished moving ───────────────────────────────
// readings in hundredths of a kilogram, five per second; the first one (zero) is the start of the clock
export const READ = [0, 420, 985, 1310, 1306, 1190, 1280, 1238, 1240, 1241, 1255, 1253, 1251, 1250, 1248, 1248, 1248, 1248]; export const PERS = 5; export const TRUEW = 1248; export const TOL = 5; export const BA = { min: 1, max: 5, step: 1, def: 2 };
const h2 = (v) => (v / 100).toFixed(2); export const kg = (l, v) => h2(v).replace('.', l === 'fr' ? ',' : '.');
export const balance = (k) => { const at = READ.findIndex((v, i) => { if (k === 1) return v > 0; if (i < k - 1) return false; const w = READ.slice(i - k + 1, i + 1); return w[0] > 0 && Math.max(...w) - Math.min(...w) <= TOL; }); const w = READ[at]; return { at, from: at - k + 1, w, err: (w - TRUEW) * 10, t: at / PERS }; };
export const sg = (l, v) => (v > 0 ? '+' : v < 0 ? '−' : '') + nf(l, Math.abs(v));
export const sec1 = (l, v) => nf(l, v.toFixed(1));
const baSay = (l) => (k) => { const q = balance(k); const e = nf(l, Math.abs(q.err)); const w = kg(l, q.w); const t = sec1(l, q.t); const T = kg(l, TOL);
  if (l === 'fr') return `${k === 1 ? '1 lecture suffit : le programme prend la première au-dessus de zéro.' : `${k} lectures de suite, à ${T} kg près.`} Poids accepté : ${w} kg, pour un vrai poids de ${kg(l, TRUEW)} kg. ${q.err ? `Erreur : ${e} g de ${q.err > 0 ? 'trop' : 'moins'}.` : 'Erreur : 0 g.'} Attente : ${t} s. ${EX.fr}`;
  if (l === 'en') return `${k === 1 ? '1 reading is enough: the program takes the first one above zero.' : `${k} readings in a row, within ${T} kg.`} Weight accepted: ${w} kg, for a true weight of ${kg(l, TRUEW)} kg. ${q.err ? `Error: ${e} g too ${q.err > 0 ? 'much' : 'little'}.` : 'Error: 0 g.'} Wait: ${t} s. ${EX.en}`;
  return `${k === 1 ? 'تكفي قراءة واحدة (1): يأخذ البرنامج أول قراءة فوق الصفر.' : `عدد القراءات المتتالية المتقاربة في حدود ${T} كغ: ${k}.`} الوزن المقبول: ${w} كغ، والوزن الحقيقي: ${kg(l, TRUEW)} كغ. ${q.err ? `الخطأ: ${e} غ ${q.err > 0 ? 'بالزيادة' : 'بالنقصان'}.` : 'الخطأ: 0 غ.'} مدة الانتظار: ${t} ث. ${EX.ar}`; };

// ── 4. the window that asks "print?" ──────────────────────────────────────
export const GESTE = 5; export const DAYS = 26; export const GE = { min: 20, max: 300, step: 20, def: 120 };
export const gestes = (n) => ({ day: n * GESTE, month: Math.round((n * GESTE * DAYS) / 60) });
const hAr = (n) => arN(n, 'ساعة', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة'); const mAr = (n) => arN(n, 'دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة'); const sAr = (n) => arN(n, 'ثانية', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية');
export const ms = (l, s) => { const m = Math.floor(s / 60); const r = s % 60; if (l === 'ar') return r ? `${mAr(m)} و${sAr(r)}` : mAr(m); return r ? `${m} min ${r} s` : `${m} min`; };
export const hm = (l, min) => { const h = Math.floor(min / 60); const m = min % 60; if (l === 'ar') return h && m ? `${hAr(h)} و${mAr(m)}` : h ? hAr(h) : mAr(m); if (!h) return `${m} min`; return m ? (l === 'fr' ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h ${m} min`) : `${h} h`; };
const geSay = (l) => (n) => { const q = gestes(n);
  if (l === 'fr') return `${n} tickets par jour, ${GESTE} s de fenêtre par ticket : ${ms(l, q.day)} par jour, soit ${hm(l, q.month)} sur ${DAYS} jours de travail, à la minute près. Les ${GESTE} s sont notre hypothèse : chronométrez les vôtres. ${EX.fr}`;
  if (l === 'en') return `${n} tickets a day, ${GESTE} s of window per ticket: ${ms(l, q.day)} a day, that is ${hm(l, q.month)} over ${DAYS} working days, to the nearest minute. The ${GESTE} s are our assumption: time your own. ${EX.en}`;
  return `عدد التذاكر في اليوم ${n}، و${sAr(GESTE)} للنافذة مع كل تذكرة: المجموع ${ms(l, q.day)} في اليوم، أي ${hm(l, q.month)} في ${DAYS} يوم عمل، بالتقريب إلى الدقيقة. و${sAr(GESTE)} افتراض منا: قِس الوقت عندك. ${EX.ar}`; };

// ── 5. twenty-four PCs, wave after wave ───────────────────────────────────
export const PCS = 24; export const VA = { min: 1, max: 12, step: 1, def: 4 };
export const vagues = (v) => { const w = []; let left = PCS; let n = v; while (left > 0) { const k = Math.min(n, left); w.push(k); left -= k; n *= 2; } return { waves: w, day: w.length, stop: v, dayOf: w.flatMap((k, i) => Array(k).fill(i + 1)) }; };
const pcAr = (n) => arN(n, 'حاسوب', 'حاسوب واحد', 'حاسوبان', 'حواسيب', 'حاسوباً');
const vaSay = (l) => (v) => { const q = vagues(v); const W = q.waves.join(' + ');
  if (l === 'fr') return `Première vague : ${v} ${s2(l, v, 'poste', 'postes')}. ${q.day} vagues (${W}), et les ${PCS} postes sont à jour le jour ${q.day}. Si cette version empêche de vendre, on le voit sur ${v} ${s2(l, v, 'poste arrêté', 'postes arrêtés')}, pas sur ${PCS}. ${EX.fr}`;
  if (l === 'en') return `First wave: ${v} ${s2(l, v, 'PC', 'PCs')}. ${q.day} waves (${W}), and all ${PCS} PCs are up to date on day ${q.day}. If this version prevents selling, it shows on ${v} stopped ${s2(l, v, 'PC', 'PCs')}, not on ${PCS}. ${EX.en}`;
  return `الدفعة الأولى: ${v}. عدد الدفعات ${q.day} (${W})، وتُحدَّث الحواسيب كلها، وعددها ${PCS}، في اليوم ${q.day}. وإن كانت هذه النسخة تمنع البيع، فالحواسيب المتوقفة ${v} لا ${PCS}. ${EX.ar}`; };

const NL = {
  fr: { pa: 'imprimer une page', cb: 'lecteur code-barres', hl: 'internet coupé', ti: 'ticket sans fenêtre', ba: 'balance par câble', do: 'dossier de machine', nu: 'tâche à 3 h' },
  en: { pa: 'print a page', cb: 'barcode reader', hl: 'internet cut', ti: 'ticket, no window', ba: 'scale by cable', do: 'machine’s folder', nu: '3 a.m. task' },
  ar: { pa: 'طباعة صفحة', cb: 'قارئ الباركود', hl: 'انقطاع الإنترنت', ti: 'تذكرة بلا نافذة', ba: 'ميزان بكابل', do: 'مجلد آلة', nu: 'مهمة الثالثة ليلاً' },
};
const CONTROLS0 = {
  fr: {
    besoin: { label: 'Les besoins du poste', options: NL.fr, say: beSay('fr') },
    donnees: { label: 'Où vivent les données', options: DN.fr, say: doSay('fr') },
    balance: { label: 'Lectures d’accord, de suite', format: (v) => String(v), say: baSay('fr') },
    gestes: { label: 'Tickets par jour', format: (v) => String(v), say: geSay('fr') },
    vagues: { label: 'Postes dans la première vague', format: (v) => String(v), say: vaSay('fr') },
  },
  en: {
    besoin: { label: 'The needs of the workplace', options: NL.en, say: beSay('en') },
    donnees: { label: 'Where the data live', options: DN.en, say: doSay('en') },
    balance: { label: 'Readings in a row that agree', format: (v) => String(v), say: baSay('en') },
    gestes: { label: 'Tickets per day', format: (v) => String(v), say: geSay('en') },
    vagues: { label: 'PCs in the first wave', format: (v) => String(v), say: vaSay('en') },
  },
  ar: {
    besoin: { label: 'حاجات مكان العمل', options: NL.ar, say: beSay('ar') },
    donnees: { label: 'أين توجد البيانات', options: DN.ar, say: doSay('ar') },
    balance: { label: 'قراءات متتالية متفقة', format: (v) => String(v), say: baSay('ar') },
    gestes: { label: 'عدد التذاكر في اليوم', format: (v) => String(v), say: geSay('ar') },
    vagues: { label: 'حواسيب الدفعة الأولى', format: (v) => String(v), say: vaSay('ar') },
  },
};
export const CONTROLS = { ...CONTROLS0, fr: typo(CONTROLS0.fr) };

// ── lists used by the captions and the descriptions ───────────────────────
export const listBesoin = (l) => NE.map((k) => `${NN[l][k]}${col(l)} ${LEVEL[k] + 1}`).join(semi(l));
export const listDonnees = (l) => DO_OPT.map((k) => `${DN[l][k].charAt(0).toLowerCase()}${DN[l][k].slice(1)}${col(l)} ${donnees(k).ok.length}`).join(semi(l));
export const listBalance = (l) => span(BA.min, BA.max).map((k) => { const q = balance(k); return `${k}${col(l)} ${kg(l, q.w)} / ${sg(l, q.err)} / ${sec1(l, q.t)}`; }).join(semi(l));
export const listGestes = (l) => [GE.min, GE.def, GE.max].map((n) => `${n}${col(l)} ${ms(l, gestes(n).day)} / ${hm(l, gestes(n).month)}`).join(semi(l));
export const listVagues = (l) => [VA.min, VA.def, VA.max].map((v) => { const q = vagues(v); return `${v}${col(l)} ${q.waves.join(' + ')} / ${l === 'fr' ? 'jour' : l === 'en' ? 'day' : 'اليوم'} ${q.day}`; }).join(semi(l));

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Comptoirs, ateliers, bureaux · 2027', title: ['Créer', 'une application', 'Windows'], titleSize: 88, subtitle: ['Elle s’installe chez quelqu’un.', 'On l’essaie dans sa porte.'] },
    besoin: { l: 'fr', title: 'La clé la plus légère qui ouvre', header: 'Une dent par besoin, et une seule décide du poids', alt: `Une grande clé posée sur l’établi. Chaque besoin coché y taille une dent, numérotée de 1 à 4 selon la forme qu’il demande. Au-dessus, quatre ébauches : 1 navigateur seul, 2 application web installée, 3 page et programme d’aide, 4 programme complet. L’ébauche nécessaire est décrochée. Forme la plus légère pour chaque besoin, ${listBesoin('fr')}. Exemple construit.`, forms: [['Navigateur', 'seul'], ['Appli web', 'installée'], ['Programme', 'd’aide'], ['Programme', 'complet']], need: { pa: 'Une page ordinaire', cb: 'Lecteur en mode clavier', hl: 'Continuer sans internet', ti: 'Ticket sans fenêtre', ba: 'Lire une balance par câble', do: 'Surveiller un dossier', nu: 'Travailler seul à 3 h' }, by: 'décide', plain: 'pour le navigateur', more: 'au-delà', foot: 'Tableau construit, défendu case par case.' },
    donnees: { l: 'fr', title: 'Six serrures, quatre clés', header: 'La clé entre et tourne, ou elle bute', alt: `Une plaque de porte coupée, avec six serrures, une par événement. La clé choisie entre jusqu’au bout, ou bute contre une goupille. Nombre d’événements où le travail continue sur ${NEV}, ${listDonnees('fr')}. Exemple construit.`, ev: { net: 'Internet est coupé', res: 'Réseau du magasin coupé', pc: 'Un PC du comptoir meurt', deux: 'Deux comptoirs, dernier carton', loin: 'Regarder d’une autre ville', cour: 'Courant coupé en pleine vente' }, of: `sur ${NEV}`, foot: 'Un événement à la fois, copie chaque soir.' },
    balance: { l: 'fr', title: 'Quand le poids est-il stable ?', header: `${PERS} lectures par seconde, une dent pour chacune`, alt: `Une longue clé dont les dents sont les ${READ.length} lectures d’une balance. Une flèche marque la lecture acceptée, un trait pointillé le vrai poids de ${kg('fr', TRUEW)} kg. Lectures d’accord, puis poids accepté en kg / erreur en g / attente en s, ${listBalance('fr')}. Exemple construit.`, true: 'vrai poids', zoom: `Les mêmes dents, de près`, kg: 'kg', g: 'g', s: 's', got: 'Poids accepté', err: 'Erreur', wait: 'Attente', foot: `Accord à ${kg('fr', TOL)} kg près. Lectures inventées.` },
    gestes: { l: 'fr', title: 'La fenêtre « imprimer ? »', header: `Une étiquette sur la pique = ${GE.step} tickets`, alt: `Des étiquettes crème empilées sur une pique, à côté d’une règle de laiton graduée en minutes. Tickets par jour, puis temps par jour / temps sur ${DAYS} jours, ${listGestes('fr')}. Hypothèse de ${GESTE} s par ticket. Exemple construit.`, tick: 'tickets par jour', day: 'chaque jour', month: `en ${DAYS} jours`, rule: 'min', one: `${GESTE} s par ticket`, hyp: 'notre hypothèse', hrs: 'heures', foot: `${GESTE} s : à chronométrer chez vous.` },
    vagues: { l: 'fr', title: `${PCS} crochets, vague après vague`, header: 'Sur l’étiquette : le jour où le poste est mis à jour', alt: `Un tableau de ${PCS} crochets. Chaque poste y accroche sa clé le jour de sa mise à jour ; la vague suivante est deux fois plus grande. Première vague, puis vagues / jour où tout le monde est à jour, ${listVagues('fr')}. Exemple construit.`, day: 'jour', all: 'Tous à jour', stop: 'Arrêtés si défaut', of: `sur ${PCS}`, key: ['première vague', 'vagues suivantes'], foot: 'Un jour ouvré d’observation après chaque vague.' },
  },
  en: {
    cover: { eyebrow: 'Counters, workshops, offices · 2027', title: ['Create', 'a Windows', 'app'], titleSize: 108, subtitle: ['It moves in at somebody’s place.', 'Try it in their door.'] },
    besoin: { l: 'en', title: 'The lightest key that opens', header: 'One tooth per need, and a single one sets the weight', alt: `A large key on the bench. Each ticked need cuts a tooth in it, numbered from 1 to 4 after the form it asks for. Above, four blanks: 1 browser alone, 2 installed web app, 3 page and helper program, 4 full program. The blank that is needed is taken off its hook. Lightest form for each need, ${listBesoin('en')}. Constructed example.`, forms: [['Browser', 'alone'], ['Web app', 'installed'], ['Helper', 'program'], ['Full', 'program']], need: { pa: 'Print an ordinary page', cb: 'Barcode reader that types', hl: 'Go on without internet', ti: 'Ticket with no window', ba: 'Read a scale by cable', do: 'Watch a folder', nu: 'Work alone at 3 a.m.' }, by: 'decides', plain: 'for the browser', more: 'beyond it', foot: 'Constructed table, defended cell by cell.' },
    donnees: { l: 'en', title: 'Six locks, four keys', header: 'The key goes in and turns, or it hits a pin', alt: `A door plate cut open, with six locks, one per event. The chosen key goes all the way in, or hits a pin. Number of events in which the work goes on out of ${NEV}, ${listDonnees('en')}. Constructed example.`, ev: { net: 'The internet is cut', res: 'The shop’s own network is cut', pc: 'A counter PC dies', deux: 'Two counters, one last box', loin: 'Looking from another town', cour: 'Power cut in mid-sale' }, of: `out of ${NEV}`, foot: 'One event at a time, a copy every evening.' },
    balance: { l: 'en', title: 'When is the weight stable?', header: `${PERS} readings a second, one tooth for each`, alt: `A long key whose teeth are the ${READ.length} readings of a scale. An arrow marks the reading accepted, a dashed line the true weight of ${kg('en', TRUEW)} kg. Readings that agree, then weight accepted in kg / error in g / wait in s, ${listBalance('en')}. Constructed example.`, true: 'true weight', zoom: 'The same teeth, up close', kg: 'kg', g: 'g', s: 's', got: 'Weight accepted', err: 'Error', wait: 'Wait', foot: `Agreement within ${kg('en', TOL)} kg. Invented readings.` },
    gestes: { l: 'en', title: 'The window that asks “print?”', header: `One tag on the spike = ${GE.step} tickets`, alt: `Cream tags piled on a bill spike, beside a brass ruler marked in minutes. Tickets per day, then time per day / time over ${DAYS} days, ${listGestes('en')}. Assumption of ${GESTE} s per ticket. Constructed example.`, tick: 'tickets a day', day: 'every day', month: `in ${DAYS} days`, rule: 'min', one: `${GESTE} s per ticket`, hyp: 'our assumption', hrs: 'hours', foot: `${GESTE} s: to be timed at your place.` },
    vagues: { l: 'en', title: `${PCS} hooks, wave after wave`, header: 'On the tag: the day on which the PC is updated', alt: `A board of ${PCS} hooks. Each PC hangs its key there on the day of its update; the next wave is twice as large. First wave, then waves / day on which everyone is up to date, ${listVagues('en')}. Constructed example.`, day: 'day', all: 'All up to date', stop: 'Stopped if faulty', of: `out of ${PCS}`, key: ['first wave', 'next waves'], foot: 'One working day of watching after each wave.' },
  },
  ar: {
    cover: { eyebrow: 'محلات وورشات ومكاتب · 2027', title: ['إنشاء برنامج', 'للكمبيوتر'], titleSize: 118, subtitle: ['البرنامج يُثبَّت عند الناس.', 'فنجرّبه في بابهم.'] },
    besoin: { l: 'ar', title: 'أخف مفتاح يفتح الباب', header: 'سنّ لكل حاجة، وواحدة تكفي لتحديد الوزن', alt: `مفتاح كبير على طاولة العمل. كل حاجة نختارها تنحت فيه سنّاً عليها رقم من 1 إلى 4 حسب الشكل الذي تطلبه. وفوقه أربعة مفاتيح خام: 1 متصفح وحده، 2 تطبيق ويب مثبّت، 3 صفحة وبرنامج مساعد، 4 برنامج كامل. والمفتاح اللازم يُنزَع من خطّافه. أخف شكل لكل حاجة، ${listBesoin('ar')}. مثال مركّب.`, forms: [['متصفح', 'وحده'], ['تطبيق ويب', 'مثبّت'], ['برنامج', 'مساعد'], ['برنامج', 'كامل']], need: { pa: 'طباعة صفحة عادية', cb: 'قارئ يكتب كلوحة المفاتيح', hl: 'المواصلة دون إنترنت', ti: 'تذكرة بلا نافذة تأكيد', ba: 'قراءة ميزان بكابل', do: 'مراقبة مجلد', nu: 'العمل وحده في الثالثة ليلاً' }, by: 'تحسم', plain: 'يكفيها المتصفح', more: 'تتجاوزه', foot: 'جدول مركّب، نشرحه خانة خانة.' },
    donnees: { l: 'ar', title: 'ستة أقفال وأربعة مفاتيح', header: 'يدخل المفتاح ويدور، أو يصطدم', alt: `صفيحة باب مقطوعة فيها ستة أقفال، قفل لكل حدث. المفتاح المختار يدخل حتى النهاية أو يصطدم بمسمار. عدد الأحداث التي يستمر فيها العمل من ${NEV}، ${listDonnees('ar')}. مثال مركّب.`, ev: { net: 'انقطع الإنترنت', res: 'انقطعت شبكة المحل', pc: 'تعطّل أحد حواسيب البيع', deux: 'منضدتان وكرتون أخير', loin: 'المتابعة من مدينة أخرى', cour: 'انقطعت الكهرباء وسط بيعة' }, of: `من ${NEV}`, foot: 'حدث واحد في كل مرة، ونسخة كل مساء.' },
    balance: { l: 'ar', title: 'متى يستقر الوزن؟', header: `${PERS} قراءات في الثانية، وسنّ لكل قراءة`, alt: `مفتاح طويل أسنانه هي قراءات ميزان، وعددها ${READ.length}. سهم يدل على القراءة المقبولة، وخط متقطع على الوزن الحقيقي ${kg('ar', TRUEW)} كغ. عدد القراءات المتفقة، ثم الوزن المقبول بالكيلوغرام / الخطأ بالغرام / الانتظار بالثواني، ${listBalance('ar')}. مثال مركّب.`, true: 'الوزن الحقيقي', zoom: 'الأسنان نفسها عن قرب', kg: 'كغ', g: 'غ', s: 'ث', got: 'الوزن المقبول', err: 'الخطأ', wait: 'الانتظار', foot: `التقارب في حدود ${kg('ar', TOL)} كغ. قراءات مخترعة.` },
    gestes: { l: 'ar', title: 'نافذة «هل نطبع؟»', header: `كل بطاقة على السيخ = ${GE.step} تذكرة`, alt: `بطاقات ورقية مكدّسة على سيخ، بجانب مسطرة نحاسية مدرّجة بالدقائق. عدد التذاكر في اليوم، ثم الوقت في اليوم / الوقت في ${DAYS} يوماً، ${listGestes('ar')}. الافتراض ${GESTE} ثوانٍ لكل تذكرة. مثال مركّب.`, tick: 'تذكرة في اليوم', day: 'كل يوم', month: `في ${DAYS} يوماً`, rule: 'دقيقة', one: `${GESTE} ثوانٍ للتذكرة`, hyp: 'افتراض منا', hrs: 'ساعات', foot: `${GESTE} ثوانٍ: قِسها عندك بالساعة.` },
    vagues: { l: 'ar', title: `${PCS} خطّافاً، دفعة بعد دفعة`, header: 'على البطاقة: يوم تحديث الحاسوب', alt: `لوحة فيها ${PCS} خطّافاً. يعلّق كل حاسوب مفتاحه يوم تحديثه؛ والدفعة التالية ضعف السابقة. الدفعة الأولى، ثم الدفعات / اليوم الذي يكتمل فيه التحديث، ${listVagues('ar')}. مثال مركّب.`, day: 'اليوم', all: 'اكتمل التحديث', stop: 'تتوقف إن كان عيب', of: `من ${PCS}`, key: ['الدفعة الأولى', 'الدفعات التالية'], foot: 'يوم عمل واحد من المراقبة بعد كل دفعة.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
export const words = { hAr, mAr, sAr, pcAr };
